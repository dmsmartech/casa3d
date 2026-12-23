// Oggetti che si muovono sulla mappa seguendo il dispositivo vero (motore.vivi in casa.config.js, OGGETTI_VIVI nel modello)
// e alone di presenza nelle stanze (motore.presenze). Qui non c'è nessuna forma: robot, cestelli e cancelli sono quelli
// modellati in Blender. Senza "vivi" e senza "presenze" questo file non fa niente.
const FERMO = /^(off|idle|standby|ready|finished|end|stop|stopped|paused|closed|docked|unavailable|unknown|none|ferm[oa]|spent[oa]|pront[oa]|finito|in pausa|)$/i;
const MANCA = /^(unavailable|unknown|)$/;

// ---------- dagli stati di Home Assistant a "cosa sta facendo" (usata dalla scheda, anche per la macchina del tempo) ----------
const leggi = (o, via) => String(via).split(".").reduce((x, k) => (x == null ? x : x[k]), o);
const apertura = (s) => { if (!s || MANCA.test(s.state)) return 0; const p = s.attributes && s.attributes.current_position; return p != null ? p / 100 : FERMO.test(s.state) || /^(closing|locked)$/.test(s.state) ? 0 : 1; };
// posizione vera: dai punti noti (robot -> mappa) ricavo la trasformazione, anche se la mappa del robot è ruotata o specchiata
const TARATURE = new Map();
function taratura(P) {
  if (TARATURE.has(P)) return TARATURE.get(P);
  // minimi quadrati: X = a·x + b·y + c (e lo stesso per Z). Servono almeno tre punti non allineati
  let T = null; const N = (P.punti || []).filter((q) => q.length === 4 && q.every(isFinite));
  if (N.length >= 3) {
    const m = [[0, 0, 0], [0, 0, 0], [0, 0, 0]], vX = [0, 0, 0], vZ = [0, 0, 0];
    const mx = N.reduce((s, q) => s + q[0], 0) / N.length, my = N.reduce((s, q) => s + q[1], 0) / N.length;
    for (const [x, y, X, Z] of N) { const r = [x - mx, y - my, 1]; for (let i = 0; i < 3; i++) { vX[i] += r[i] * X; vZ[i] += r[i] * Z; for (let j = 0; j < 3; j++) m[i][j] += r[i] * r[j]; } }
    const det = (k) => k[0][0] * (k[1][1] * k[2][2] - k[1][2] * k[2][1]) - k[0][1] * (k[1][0] * k[2][2] - k[1][2] * k[2][0]) + k[0][2] * (k[1][0] * k[2][1] - k[1][1] * k[2][0]);
    const D = det(m), con = (v, c) => det(m.map((r, i) => r.map((x, j) => (j === c ? v[i] : x)))) / D;
    if (Math.abs(D) > 1e-6 * Math.max(1, m[0][0] * m[1][1] * m[2][2])) { const a = [0, 1, 2].map((c) => con(vX, c)), b = [0, 1, 2].map((c) => con(vZ, c));
      T = { a, b, mx, my }; } }
  if (!T) console.warn("casa3d vivi: per la posizione vera servono almeno tre punti non allineati", P.entita);
  TARATURE.set(P, T); return T;
}
function posizione(P, S, ora) {
  const s = P && S[P.entita]; if (!s || MANCA.test(s.state)) return null;
  const T = taratura(P); if (!T) return null;
  // dato fermo da troppo tempo: meglio il percorso simulato che un robot bloccato nel posto sbagliato
  const quando = Date.parse(s.last_updated || ""); if (quando && ora - quando > (P.scade_s ?? 120) * 1000) return null;
  const x = Number(leggi(s.attributes, P.x || "x")), y = Number(leggi(s.attributes, P.y || "y")); if (!isFinite(x) || !isFinite(y) || leggi(s.attributes, P.x || "x") == null) return null;
  const { a, b, mx, my } = T, pos = [a[0] * (x - mx) + a[1] * (y - my) + a[2], b[0] * (x - mx) + b[1] * (y - my) + b[2], null];
  const g = P.angolo ? Number(leggi(s.attributes, P.angolo)) : NaN;
  if (isFinite(g)) { const c = Math.cos(g * Math.PI / 180), d = Math.sin(g * Math.PI / 180); pos[2] = Math.atan2(a[0] * c + a[1] * d, b[0] * c + b[1] * d); }
  return pos;
}
export function entitaVivi(M) {
  const out = [];
  for (const v of Object.values(M.vivi || {})) out.push(v.entita, v.stanza_sensore, ...Object.keys(v.stanze_scelte || {}));
  for (const l of Object.values(M.presenze || {})) out.push(...[].concat(l));
  return out.filter(Boolean);
}
export function statiVivi(M, S, { tempo = false, ora = Date.now() } = {}) {
  const vivi = {}, presenze = {}; let firma = "";
  for (const [k, v] of Object.entries(M.vivi || {})) {
    const s = S[v.entita], st = s ? s.state : "unavailable", d = { stato: st, manca: MANCA.test(st), a: apertura(s), lavora: !!s && !FERMO.test(st) };
    if (v.inverti) { d.a = d.manca ? 0 : 1 - d.a; }
    if (/^(vacuum|lawn_mower)\./.test(v.entita)) {
      d.pulisce = /^(cleaning|mowing|on)$/.test(st); d.rientra = /^(returning|docked|charging)$/.test(st); d.inizio = s && s.last_changed ? Date.parse(s.last_changed) : 0; d.stanze = [];
      if (v.stanza_sensore) { const r = S[v.stanza_sensore], q = r && (v.stanze || {})[r.state]; if (q) { d.stanze.push(q); d.inizio = Math.max(d.inizio, Date.parse(r.last_changed) || 0); } }
      if (!d.stanze.length) for (const [e, q] of Object.entries(v.stanze_scelte || {})) if (S[e] && S[e].state === "on" && !d.stanze.includes(q)) d.stanze.push(q);
      // la posizione vera vale solo adesso: Home Assistant di solito non la registra nello storico
      d.pos = !tempo && !d.rientra || (!tempo && st === "returning") ? posizione(v.posizione, S, ora) : null;
    }
    vivi[k] = d; firma += "|v" + st + d.a.toFixed(2) + (d.stanze || []).join(",") + (d.pos ? d.pos.map((x) => (x == null ? "" : x.toFixed(2))).join(",") : "");
  }
  // presenza: resta accesa un po' dopo l'ultimo rilevamento, così non lampeggia
  const tieni = (M.presenze_tieni_s ?? 90) * 1000; let tra = 0; // tra: tra quanto va ricontrollato (in una casa tranquilla non arriverebbero altri aggiornamenti)
  for (const [k, l] of Object.entries(M.presenze || {})) presenze[k] = [].concat(l).some((e) => { const s = S[e]; if (!s) return false; if (s.state === "on") return true; const r = s.state === "off" && s.last_changed ? tieni - (ora - Date.parse(s.last_changed)) : 0; if (r > 0) tra = Math.max(tra, r); return r > 0; });
  return { vivi, presenze, tempo, tra, firma: firma + "|h" + Object.keys(presenze).filter((k) => presenze[k]).join(",") };
}

// ---------- nel motore ----------
export function creaVivi({ THREE, C, sporca, siVede, sposta }) {
  const conf = C.vivi || {}, tutti = {}, aloni = {}; let presenze = {}, nelPassato = false;
  const calmo = matchMedia("(prefers-reduced-motion: reduce)");
  const _a = new THREE.Matrix4(), _b = new THREE.Matrix4(), _p = new THREE.Vector3(), ASSI = { x: new THREE.Vector3(1, 0, 0), y: new THREE.Vector3(0, 1, 0), z: new THREE.Vector3(0, 0, 1) };
  const giro = (x) => ((x + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI;

  // materiale di chi cambia stanza: la sua luce cotta (da solo, all'aperto) più quella delle lampade accese dove si trova adesso
  function materialeRobot(u) {
    const uni = { tG: u.tG, tS: u.tS, sG: u.sG, sS: u.sS, giorno: u.giorno, opac: u.opac, dit: u.dit, luce: { value: 1 }, lamp: { value: 0 } };
    const mat = new THREE.ShaderMaterial({ uniforms: uni, transparent: true,
      vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
      fragmentShader: `varying vec2 vUv; uniform sampler2D tG, tS; uniform float sG, sS, giorno, opac, dit, luce, lamp;
        void main(){ vec3 d = texture2D(tG, vUv).rgb * sG, s = texture2D(tS, vUv).rgb * sS;
          vec3 c = mix(s, d * 0.82, giorno) + d * vec3(1.0, 0.84, 0.66) * lamp;
          float l = dot(c, vec3(0.2126, 0.7152, 0.0722)); c = mix(vec3(l), c, 0.3 + 0.7 * luce) * (0.22 + 0.78 * luce);
          if (dit > 0.5) { if (fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) >= opac) discard; gl_FragColor = vec4(c, 1.0); }
          else gl_FragColor = vec4(c, opac);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }` });
    return { mat, uni };
  }
  // pavimento libero calcolato in Blender: dove passa il robot (celle di 10 cm)
  function griglia(m) {
    const g = m.pavimento_libero; if (!g) return null; if (g.lib) return g;
    const b = atob(g.celle); g.lib = new Uint8Array(g.nx * g.nz); for (let i = 0; i < g.lib.length; i++) g.lib[i] = b.charCodeAt(i >> 3) >> (7 - (i & 7)) & 1;
    g.c = (x, z) => [Math.floor((x - g.x0) / g.passo), Math.floor((z - g.z0) / g.passo)];
    g.p = (i, j) => [g.x0 + (i + 0.5) * g.passo, g.z0 + (j + 0.5) * g.passo];
    g.ok = (i, j) => i >= 0 && j >= 0 && i < g.nx && j < g.nz && g.lib[j * g.nx + i] === 1;
    g.vicina = (x, z) => { let [ci, cj] = g.c(x, z); if (g.ok(ci, cj)) return [ci, cj]; let d0 = 1e9, b0 = null;
      for (let j = 0; j < g.nz; j++) for (let i = 0; i < g.nx; i++) if (g.lib[j * g.nx + i]) { const d = (i - ci) ** 2 + (j - cj) ** 2; if (d < d0) { d0 = d; b0 = [i, j]; } } return b0; };
    // in linea d'aria è tutto libero?
    g.dritto = (a, b) => { const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * 2) || 1; for (let t = 0; t <= n; t++) if (!g.ok(Math.round(a[0] + (b[0] - a[0]) * t / n), Math.round(a[1] + (b[1] - a[1]) * t / n))) return false; return true; };
    // strada più corta tra due punti aggirando mobili e muri, poi raddrizzata
    g.strada = (x0, z0, x1, z1) => {
      const A = g.vicina(x0, z0), B = g.vicina(x1, z1); if (!A || !B) return null; if (g.dritto(A, B)) return [g.p(...B)];
      const N = g.nx * g.nz, da = new Int32Array(N).fill(-1), s = A[1] * g.nx + A[0], t = B[1] * g.nx + B[0], coda = new Int32Array(N); let q = 0, f = 0; coda[f++] = s; da[s] = s;
      while (q < f && da[t] < 0) { const n = coda[q++], i = n % g.nx, j = (n - i) / g.nx; for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (g.ok(i + a, j + b)) { const m = (j + b) * g.nx + i + a; if (da[m] < 0) { da[m] = n; coda[f++] = m; } } }
      if (da[t] < 0) return null;
      const v = []; for (let n = t; ; n = da[n]) { v.push([n % g.nx, Math.floor(n / g.nx)]); if (n === s) break; } v.reverse();
      const out = []; let i = 0; while (i < v.length - 1) { let j = v.length - 1; while (j > i + 1 && !g.dritto(v[i], v[j])) j = i + Math.max(1, (j - i) >> 1); out.push(g.p(...v[j])); i = j; } return out; };
    return g;
  }
  // giro di pulizia di una stanza: righe parallele al lato lungo, ogni 30 cm, interrotte dai mobili
  function righe(v, k) {
    const st = v.F.meta.stanze[k], g = v.g; if (!st || !g) return [];
    const b = st.box, [i0, j0] = g.c(b[0] + 0.01, b[2] + 0.01), [i1, j1] = g.c(b[3] - 0.01, b[5] - 0.01), X = i1 - i0 >= j1 - j0, out = []; let verso = 0;
    for (let r = X ? j0 : i0; r <= (X ? j1 : i1); r += 3) { const tratti = []; let da = null;
      for (let c = X ? i0 : j0; c <= (X ? i1 : j1) + 1; c++) { const lib = c <= (X ? i1 : j1) && (X ? g.ok(c, r) : g.ok(r, c)); if (lib && da == null) da = c; if (!lib && da != null) { tratti.push([da, c - 1]); da = null; } }
      if (!tratti.length) continue; if (verso) { tratti.reverse(); tratti.forEach((t) => t.reverse()); } verso ^= 1;
      for (const [a, c] of tratti) { out.push(X ? g.p(a, r) : g.p(r, a)); if (c !== a) out.push(X ? g.p(c, r) : g.p(r, c)); } }
    return out;
  }
  const stanzaA = (v, x, z) => { let b0 = null, a0 = 1e9; for (const [k, s] of Object.entries(v.F.meta.stanze)) { const b = s.box; if (x < b[0] || x > b[3] || z < b[2] || z > b[5]) continue; const a = (b[3] - b[0]) * (b[5] - b[2]); if (a < a0) { a0 = a; b0 = k; } } return b0; };

  // scia: il pavimento appena pulito resta un po' più chiaro per qualche minuto
  function faiScia(v) {
    const g = v.g, K = Math.min(4, 512 / Math.max(g.nx, g.nz)), cv = document.createElement("canvas"); cv.width = Math.round(g.nx * K); cv.height = Math.round(g.nz * K);
    const tx = new THREE.CanvasTexture(cv); tx.colorSpace = THREE.SRGBColorSpace; tx.generateMipmaps = false; tx.minFilter = THREE.LinearFilter;
    const W = g.nx * g.passo, D = g.nz * g.passo, mesh = new THREE.Mesh(new THREE.PlaneGeometry(W, D), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }));
    mesh.rotation.x = -Math.PI / 2; mesh.position.set(g.x0 + W / 2, v.F.meta.stanze[v.m.stanza].box[1] + 0.014, g.z0 + D / 2); mesh.raycast = () => {}; mesh.renderOrder = 1; mesh.visible = false; v.F.scena.add(mesh);
    v.scia = { cv, tx, mesh, K: K / g.passo, punti: [], t: 0, op: 0 };
  }
  function animaScia(v, now, dt, pulisce, buio) {
    const S = v.scia; if (!S) return;
    const quota = v.F.meta.stanze[v.m.stanza].box[1], st = v.stanza && v.F.meta.stanze[v.stanza], piana = st && Math.abs(st.box[1] - quota) < 0.02;
    if (pulisce && piana) { const u = S.punti[S.punti.length - 1]; if (!u || !u[2] || Math.hypot(u[0] - v.x, u[1] - v.z) > 0.05) S.punti.push([v.x, v.z, now]); }
    const op = pulisce ? 1 : Math.max(0, S.op - dt / 1.5); if (op === 0 && S.op === 0) { if (S.punti.length) S.punti = []; return; }
    S.op = op; S.mesh.visible = op > 0; S.mesh.material.opacity = op * buio; if (!pulisce) sporca();
    if (now - S.t < 500) return; S.t = now; while (S.punti.length && now - S.punti[0][2] > 240000) S.punti.shift();
    const c = S.cv.getContext("2d"); c.clearRect(0, 0, S.cv.width, S.cv.height); c.lineCap = c.lineJoin = "round"; c.lineWidth = 0.3 * S.K;
    for (const [vecchio, nuovo, alfa] of [[240000, 120000, 0.10], [120000, 45000, 0.17], [45000, 0, 0.24]]) { c.strokeStyle = `rgba(255,255,255,${alfa})`; c.beginPath(); let prima = null;
      for (const p of S.punti) { const e = now - p[2]; if (e > vecchio || e < nuovo) { prima = null; continue; } const x = (p[0] - v.g.x0) * S.K, y = (p[1] - v.g.z0) * S.K; if (prima && Math.hypot(p[0] - prima[0], p[1] - prima[1]) < 0.6) c.lineTo(x, y); else c.moveTo(x, y); prima = p; } c.stroke(); }
    S.tx.needsUpdate = true;
  }

  // un piano è pronto: collego i suoi oggetti vivi e preparo tutto quello che servirà (così i programmi grafici non cambiano dopo)
  function registra(F) {
    F.scena.updateMatrixWorld(true);
    for (const [k, m] of Object.entries(F.meta.vivi || {})) {
      const mesh = F.scena.getObjectByName("G_vivo_" + k); if (!mesh) continue;
      mesh.updateMatrix(); mesh.matrixAutoUpdate = false; mesh.frustumCulled = false;
      const v = tutti[k] = { k, m, F, mesh, base: mesh.matrix.clone(), c: conf[k] || null, stanza: m.stanza, a: 0, on: 0, ang: 0, inf: (tutti[k] || {}).inf || null, dis: 0 };
      if (m.movimento === "percorso") { Object.assign(v, { x: m.casa[0], z: m.casa[2], dir: m.angolo, vel: 0, coda: [], modo: "base", g: griglia(F.meta), uni: mesh.userData.uni, nuovo: true });
        if (v.c && v.g && v.c.scia !== false) faiScia(v); }
      if (v.c && !["percorso", "gira", "scorre", "ribalta"].includes(m.movimento)) console.warn("casa3d vivi: movimento sconosciuto", k);
    }
    for (const k of Object.keys(C.presenze || {})) { const st = F.meta.stanze[k]; if (!st || aloni[k]) continue; const b = st.box;
      // più intenso verso i bordi, sfumato in fuori. Il colore è uguale ovunque e cambia solo la trasparenza: così niente puntini
      const px = new Uint8Array(128 * 128 * 4), liscio = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
      for (let y = 0; y < 128; y++) for (let x = 0; x < 128; x++) { const r = Math.hypot(x - 63.5, y - 63.5) / 64, i = (y * 128 + x) * 4; px[i] = 60; px[i + 1] = 150; px[i + 2] = 255; px[i + 3] = 255 * (0.35 + 0.65 * liscio(0.3, 0.8, r)) * (1 - liscio(0.78, 1, r)); }
      const tx = new THREE.DataTexture(px, 128, 128); tx.colorSpace = THREE.SRGBColorSpace; tx.minFilter = tx.magFilter = THREE.LinearFilter; tx.needsUpdate = true;
      const mesh = new THREE.Mesh(new THREE.PlaneGeometry((b[3] - b[0]) * 0.92, (b[5] - b[2]) * 0.92), new THREE.MeshBasicMaterial({ map: tx, transparent: true, depthWrite: false, opacity: 0, toneMapped: false, polygonOffset: true, polygonOffsetFactor: -2 }));
      mesh.rotation.x = -Math.PI / 2; mesh.position.set((b[0] + b[3]) / 2, b[1] + 0.013, (b[2] + b[5]) / 2); mesh.raycast = () => {}; mesh.renderOrder = 1; mesh.visible = false; F.scena.add(mesh); aloni[k] = { mesh, a: 0 }; }
  }
  function stato(s) { for (const [k, d] of Object.entries(s.vivi || {})) { if (tutti[k]) tutti[k].inf = d; else tutti[k] = { inf: d }; } presenze = s.presenze || {};
    // entrando o uscendo dalla macchina del tempo i robot compaiono subito al loro posto, senza rifare la strada
    if (nelPassato !== !!s.tempo) { nelPassato = !!s.tempo; for (const v of Object.values(tutti)) if (v.mesh) { v.nuovo = true; if (v.scia) v.scia.punti = []; } } }

  function cammina(v, dt) { // avanza lungo la coda di punti; gira sul posto prima di ripartire, parte e arriva piano
    const p = v.coda[0], dx = p[0] - v.x, dz = p[1] - v.z, d = Math.hypot(dx, dz);
    if (d < 0.01) { v.x = p[0]; v.z = p[1]; v.coda.shift(); return; }
    const da = giro(Math.atan2(dx, dz) - v.dir); if (Math.abs(da) > 0.04) { v.vel = 0; v.dir += Math.sign(da) * Math.min(Math.abs(da), 2.4 * dt); return; }
    v.vel = Math.min(v.vel + 0.6 * dt, (v.c.velocita || 0.3), Math.sqrt(2 * 0.6 * d) + 0.02);
    const k = Math.min(1, v.vel * dt / d); v.x += dx * k; v.z += dz * k; v.dir += da;
  }
  function robot(v, now, dt) {
    if (!v.inf) return false;
    const m = v.m, inf = v.inf, salta = nelPassato || calmo.matches || v.nuovo;
    // "non risponde" per qualche secondo è normale: aspetto due minuti prima di riportarlo alla base
    if (inf.manca) { if (!v.mancaDa) v.mancaDa = now; if (!v.nuovo && !nelPassato && now - v.mancaDa < 120000) return false; } else v.mancaDa = 0;
    const stanze = inf.pulisce && v.g ? (inf.stanze || []).filter((k) => v.F.meta.stanze[k]) : [];
    const modo = inf.pos ? "vera" : stanze.length ? "p:" + stanze.join() : inf.rientra || inf.manca || inf.pulisce ? "base" : "fermo"; // pulisce ma non si sa dove: resta alla base
    if (modo !== v.modo || v.nuovo) { const prima = v.modo; v.modo = modo; v.coda = []; v.vel = 0;
      if (modo[0] === "p") { v.giro = stanze.flatMap((k) => righe(v, k)); if (!v.giro.length) { v.modo = modo; v.giro = null; }
        else if (salta) { // pagina appena aperta o macchina del tempo: compare dov'è probabile che sia, senza rifare la strada
          let L = 0; const l = v.giro.map((p, i) => { const q = v.giro[(i + 1) % v.giro.length]; const d = Math.hypot(q[0] - p[0], q[1] - p[1]); L += d; return d; });
          let s = Math.max(0, (Date.now() - (inf.inizio || Date.now())) / 1000) * 0.25 % (L || 1), i = 0; while (s > l[i] && i < l.length - 1) s -= l[i++]; [v.x, v.z] = v.giro[i]; v.i = i + 1; }
        else { let d0 = 1e9; v.giro.forEach((p, i) => { const d = Math.hypot(p[0] - v.x, p[1] - v.z); if (d < d0) { d0 = d; v.i = i; } }); } }
      else if (modo === "base" && (prima !== "base" || v.nuovo)) {
        if (salta || !v.g) { v.x = m.casa[0]; v.z = m.casa[2]; v.dir = m.angolo; }
        else { const s = v.g.strada(v.x, v.z, m.casa[0], m.casa[2]); if (s) v.coda = [...s, [m.casa[0], m.casa[2]]]; else { v.x = m.casa[0]; v.z = m.casa[2]; v.dir = m.angolo; } } }
      v.nuovo = false; }
    if (v.modo === "vera") { const [px, pz, pa] = inf.pos, dx = px - v.x, dz = pz - v.z, d = Math.hypot(dx, dz);
      if (d > 2 || calmo.matches) { v.x = px; v.z = pz; if (pa != null) v.dir = pa; }
      else { if (d > 0.01) { const k = Math.min(1, Math.min(0.6, 0.12 + d * 1.2) * dt / d); v.x += dx * k; v.z += dz * k; } const t = d > 0.05 ? Math.atan2(dx, dz) : pa; if (t != null) { const da = giro(t - v.dir); v.dir += Math.sign(da) * Math.min(Math.abs(da), 3 * dt); } } }
    else if (v.modo[0] === "p" && v.giro) { if (!v.coda.length && !calmo.matches) { const p = v.giro[v.i % v.giro.length]; v.i++; v.coda = v.g.strada(v.x, v.z, p[0], p[1]) || [p]; } if (v.coda.length) cammina(v, dt); }
    else if (v.coda.length) cammina(v, dt);
    else if (v.modo === "base") { const da = giro(m.angolo - v.dir); if (Math.abs(da) > 0.001) v.dir += Math.sign(da) * Math.min(Math.abs(da), 2.4 * dt); }
    v.fuori = Math.hypot(v.x - m.casa[0], v.z - m.casa[2]) > 0.05; const st = v.fuori ? stanzaA(v, v.x, v.z) || v.stanza : m.stanza, cambia = st !== v.stanza; v.stanza = st;
    if (v.x === v._x && v.z === v._z && v.dir === v._d) return false; v._x = v.x; v._z = v.z; v._d = v.dir;
    const y = v.F.meta.stanze[st] && v.F.meta.stanze[m.stanza] ? v.F.meta.stanze[st].box[1] - v.F.meta.stanze[m.stanza].box[1] : 0;
    v.mesh.matrix.makeTranslation(v.x, m.casa[1] + y, v.z).multiply(_a.makeRotationY(v.dir - m.angolo)).multiply(_a.makeTranslation(-m.casa[0], -m.casa[1], -m.casa[2])).multiply(v.base); v.mesh.matrixWorldNeedsUpdate = true;
    if (v.c) sposta("robot:" + v.c.entita, v.fuori ? [v.x - 0.18, m.casa[1] + y, v.z - 0.18, v.x + 0.18, m.casa[1] + y + 0.3, v.z + 0.18] : null, v.stanza, cambia);
    return true;
  }
  function perno(v, rot) { const p = v.m.perno; v.mesh.matrix.makeTranslation(p[0], p[1], p[2]).multiply(_a.makeRotationAxis(ASSI[v.m.asse], rot)).multiply(_b.makeTranslation(-p[0], -p[1], -p[2])).multiply(v.base); v.mesh.matrixWorldNeedsUpdate = true; }

  // a ogni fotogramma. Si ridisegna solo se qualcosa si è mosso, si vede, e al massimo 25 volte al secondo
  function anima(now, dt, { livelliStanza, giorno }) {
    for (const v of Object.values(tutti)) {
      if (!v.mesh) continue; const tipo = v.m.movimento; let mosso = false;
      if (tipo === "percorso") {
        if (v.c) { mosso = robot(v, now, dt); animaScia(v, now, dt, !!(v.inf && v.inf.pulisce && v.fuori && (v.modo[0] === "p" || v.modo === "vera")), (0.35 + 0.65 * giorno) * (v.uni ? v.uni.luce.value : 1)); }
        if (v.uni) { const t = Math.min(0.75, livelliStanza(v.stanza) * 0.3) * (1 - 0.6 * giorno), d = t - v.uni.lamp.value; if (Math.abs(d) > 0.003) { v.uni.lamp.value += d * Math.min(1, dt * 4); mosso = true; } }
      } else if (v.c && v.inf) {
        if (tipo === "gira") { const t = v.inf.lavora ? 1 : 0; v.on = t > v.on ? Math.min(t, v.on + dt / 1.2) : Math.max(t, v.on - dt / 1.8);
          if (v.on > 0 && !calmo.matches) { const s = v.c.alterna ? Math.max(-1, Math.min(1, Math.sin(now / 1000 * 0.35) * 5)) : 1; v.ang = (v.ang + s * v.on * (v.c.velocita ?? 6) * dt) % (2 * Math.PI); perno(v, v.ang); mosso = true; } }
        else { const t = Math.max(0, Math.min(1, v.inf.a)), d = t - v.a;
          if (d) { const s = nelPassato ? 0.8 : v.c.secondi ?? 3; v.a = calmo.matches || Math.abs(d) < 0.001 || !v.visto ? t : v.a + Math.sign(d) * Math.min(Math.abs(d), dt / s, Math.abs(d) * dt * 5 + 0.0005);
            if (tipo === "scorre") { v.mesh.matrix.makeTranslation(v.m.di[0] * v.a, v.m.di[1] * v.a, v.m.di[2] * v.a).multiply(v.base); v.mesh.matrixWorldNeedsUpdate = true; } else perno(v, v.m.radianti * v.a); mosso = true; } v.visto = true; }
      }
      if (mosso) v.attesa = true;
      // l'ultimo fotogramma di un movimento si disegna sempre, altrimenti l'oggetto resterebbe un passo indietro
      if (v.attesa && (!mosso || now - v.dis > 40)) { if (siVede(v.F, tipo === "percorso" ? _p.set(v.x, v.m.casa[1], v.z) : _p.set((v.m.box[0] + v.m.box[3]) / 2, (v.m.box[1] + v.m.box[4]) / 2, (v.m.box[2] + v.m.box[5]) / 2), tipo === "percorso" ? 0.4 : 0.5 * Math.hypot(v.m.box[3] - v.m.box[0], v.m.box[5] - v.m.box[2]) + (v.m.di ? Math.hypot(...v.m.di) : 0))) sporca(); v.dis = now; v.attesa = false; }
    }
    for (const [k, A] of Object.entries(aloni)) { const t = presenze[k] ? 1 : 0; if (A.a === t) continue;
      A.a = calmo.matches ? t : t > A.a ? Math.min(1, A.a + dt / 0.9) : Math.max(0, A.a - dt / 1.5); A.mesh.material.opacity = A.a * 0.42; A.mesh.visible = A.a > 0; sporca(); }
  }
  return { registra, stato, anima, materialeRobot, di: (k) => tutti[k], _tutti: tutti, _aloni: aloni, _presenze: C.presenze || {} };
}

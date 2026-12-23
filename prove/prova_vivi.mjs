// Oggetti che si muovono (motore.vivi) e presenza (motore.presenze): stati finti nella pagina di prova, nessun dispositivo vero.
// Uso: node prova_vivi.mjs [ipad11|ipad13...]   con la pagina di prova avviata (vedi LEGGIMI.md)
import { apri, PAGINA } from "./comune.mjs";
const { b, p, errori } = await apri(process.argv[2] || "ipad11"), guai = [];
const apriPagina = async (q) => { await p.goto(PAGINA + q); await p.waitForSelector(".tre-stanza", { timeout: 60000 });
  await p.evaluate(() => { window.motore = () => [...document.querySelectorAll("*")].flatMap((x) => [x, x._m]).find((x) => x && x._vivi); window.V = () => motore()._vivi._tutti;
    window.metti = (o, fa = 0) => { const t = new Date(Date.now() - fa).toISOString(); for (const [e, s, a] of o) if (e) prova.stati[e] = { entity_id: e, state: s, attributes: a || {}, last_changed: t, last_updated: t }; prova.aggiorna(); }; });
  await p.waitForFunction(() => motore(), null, { timeout: 60000 }); await p.waitForTimeout(5000); };
const ok = (cosa, vero, extra = "") => { console.log((vero ? "  ok   " : "  NO   ") + cosa + (extra ? "  " + extra : "")); if (!vero) guai.push(cosa); };
await apriPagina("?accese=0");
const elenco = await p.evaluate(() => Object.values(V()).filter((v) => v.mesh && v.c).map((v) => ({ k: v.k, mov: v.m.movimento, c: v.c, stanze: Object.keys(v.F.meta.stanze), casa: v.m.casa })));
const stanzeP = await p.evaluate(() => Object.keys(motore()._vivi._aloni)), sensori = await p.evaluate(() => motore()._vivi._presenze);
if (!elenco.length && !stanzeP.length) { console.log("Nessun oggetto in movimento e nessuna presenza in questa casa (motore.vivi e motore.presenze vuoti): niente da provare."); console.log("ESITO: OK"); await b.close(); process.exit(0); }
const acceso = (c) => /^cover\./.test(c.entita) ? [[c.entita, "open", { current_position: 100 }]] : /^climate\./.test(c.entita) ? [[c.entita, "cool"]] : [[c.entita, "on"]];
const spento = (c) => /^cover\./.test(c.entita) ? [[c.entita, "closed", { current_position: 0 }]] : [[c.entita, "off"]];
const inStanza = (c, i) => { const s = c.stanza_sensore ? Object.keys(c.stanze || {}) : Object.keys(c.stanze_scelte || {}); if (!s.length) return null; const q = s[i % s.length];
  return c.stanza_sensore ? [[c.stanza_sensore, q]] : s.map((e) => [e, e === q ? "on" : "off"]); };
const chi = (k) => p.evaluate((k) => { const v = V()[k]; return { x: v.x, z: v.z, modo: v.modo, stanza: v.stanza, fuori: !!v.fuori, a: v.a, on: v.on, ang: v.ang }; }, k);
const metti = (o, fa) => p.evaluate(([o, fa]) => metti(o, fa), [o, fa || 0]);
const senzaPos = (c) => (c.posizione ? [[c.posizione.entita, "unavailable"]] : []);
const robot = elenco.filter((v) => v.mov === "percorso"), altri = elenco.filter((v) => v.mov !== "percorso");
// tutto a riposo, poi tutto in movimento
// (le TV accese ridisegnano la mappa per conto loro: le spengo, per misurare solo i movimenti)
await p.evaluate(() => { for (const e of Object.keys(prova.stati)) if (e.startsWith("media_player.")) prova.stati[e] = { ...prova.stati[e], state: "off" }; prova.aggiorna(); });
await metti([...robot.flatMap((v) => [[v.c.entita, "docked"], ...senzaPos(v.c)]), ...altri.flatMap((v) => spento(v.c))]); await p.waitForTimeout(6000);
const fermi = await p.evaluate(async () => { const r = motore()._r, f0 = r.info.render.frame; await new Promise((k) => setTimeout(k, 3000)); return r.info.render.frame - f0; });
const prog0 = await p.evaluate(() => motore()._r.info.programs.length);
for (const v of robot) { const s = inStanza(v.c, 0); await metti([[v.c.entita, "cleaning"], ...(s || [])]); }
await metti(altri.flatMap((v) => acceso(v.c)));
const sens = stanzeP.flatMap((k) => [].concat(sensori[k])); await metti(sens.map((e) => [e, "on"]));
await p.waitForTimeout(8000);
for (const v of altri) { const s = await chi(v.k); if (v.mov === "gira") { await p.waitForTimeout(300); const s2 = await chi(v.k); ok(v.k + ": gira", s.on === 1 && s.ang !== s2.ang); } else ok(v.k + ": si apre", s.a > 0.98, s.a.toFixed(2)); }
const alone = (k) => p.evaluate((k) => motore()._vivi._aloni[k].a, k);
for (const k of stanzeP) ok("presenza " + k + ": la stanza si illumina di azzurro", (await alone(k)) === 1);
if (stanzeP.length) { await metti(sens.map((e) => [e, "off"])); await p.waitForTimeout(2500); for (const k of stanzeP) ok("presenza " + k + ": resta accesa dopo l'ultimo rilevamento", (await alone(k)) === 1);
  await metti(sens.map((e) => [e, "off"]), 3600e3); await p.waitForTimeout(2500); for (const k of stanzeP) ok("presenza " + k + ": poi si spegne", (await alone(k)) === 0); }
for (const v of robot) {
  if (!inStanza(v.c, 0)) { const s = await chi(v.k); ok(v.k + ": senza sapere la stanza resta alla base", !s.fuori); continue; }
  const n = Math.min(3, Object.keys(v.c.stanza_sensore ? v.c.stanze || {} : v.c.stanze_scelte || {}).length);
  for (let i = 0; i < n; i++) { const s = inStanza(v.c, i), q = v.c.stanza_sensore ? v.c.stanze[s[0][1]] : Object.values(v.c.stanze_scelte)[i]; await metti(s);
    let d; for (let t = 0; t < 45; t++) { await p.waitForTimeout(1000); d = await chi(v.k); if (d.stanza === q && d.fuori) break; } ok(`${v.k}: arriva in ${q}`, d.stanza === q && d.fuori, `${d.x.toFixed(1)}, ${d.z.toFixed(1)}`); }
  const fuori = await p.evaluate(async (k) => { let n = 0; for (let i = 0; i < 40; i++) { await new Promise((r) => setTimeout(r, 200)); const v = V()[k], g = v.g, [a, c] = g.c(v.x, v.z); let lib = false; for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) lib = lib || g.ok(a + x, c + y); if (!lib) n++; } return n; }, v.k);
  ok(v.k + ": non passa dentro muri e mobili", fuori === 0, fuori ? fuori + " punti" : ""); }
// fluidità con tutto in movimento
const giri = await p.evaluate(async () => { const t = []; let u = performance.now(); motore().gira(1.2); while (t.length < 180) { await new Promise((r) => requestAnimationFrame(r)); const n = performance.now(); t.push(n - u); u = n; } t.sort((a, b) => a - b); return { med: t[90], p95: t[171], max: t[179] }; });
ok("fluidità con tutto in movimento", giri.max < 50, `medio ${giri.med.toFixed(0)} ms, massimo ${giri.max.toFixed(0)} ms`);
ok("nessun programma grafico nuovo durante l'uso", (await p.evaluate(() => motore()._r.info.programs.length)) === prog0);
// il dispositivo non risponde: gli oggetti tornano a riposo, il robot aspetta due minuti prima di rientrare
await metti(altri.map((v) => [v.c.entita, "unavailable"])); await p.waitForTimeout(6000);
for (const v of altri) { const s = await chi(v.k); ok(v.k + ": se non risponde torna a riposo", v.mov === "gira" ? s.on === 0 : s.a < 0.02); }
await metti(robot.map((v) => [v.c.entita, "unavailable"])); const pr = {}; for (const v of robot) pr[v.k] = await chi(v.k); await p.waitForTimeout(1500);
for (const v of robot) { const s = await chi(v.k); ok(v.k + ": se smette di rispondere per poco resta dov'è", Math.hypot(s.x - pr[v.k].x, s.z - pr[v.k].z) < 0.01); }
await metti(robot.map((v) => [v.c.entita, "returning"])); for (const v of robot) { let d; for (let t = 0; t < 70; t++) { await p.waitForTimeout(1000); d = await chi(v.k); if (!d.fuori) break; } ok(v.k + ": rientra alla base", !d.fuori); }
// pagina riaperta a metà pulizia: il robot compare già al lavoro
if (robot.some((v) => inStanza(v.c, 0))) { await apriPagina("?accese=0"); await p.evaluate(() => { for (const v of Object.values(V())) if (v.m && v.m.movimento === "percorso") v.nuovo = true; }); const v = robot.find((x) => inStanza(x.c, 0)); await metti([[v.c.entita, "cleaning"], ...senzaPos(v.c), ...inStanza(v.c, 0)], 600000); await p.waitForTimeout(500); const s = await chi(v.k); ok(v.k + ": riaprendo la pagina è già al lavoro", s.fuori); }
ok("a casa ferma la mappa non si ridisegna", fermi <= 3, fermi + " disegni in 3 s"); ok("nessun errore", !errori.length, errori.join(" | "));
console.log(guai.length ? "ESITO: DA SISTEMARE (" + guai.join("; ") + ")" : "ESITO: OK"); await b.close();

# Oggetti che si muovono sulla mappa (OGGETTI_VIVI nel modello). Lo esegue cuoci.py: da solo non fa niente.
#
#   OGGETTI_VIVI = {
#       "robot":    {"oggetti": ["robot"], "tranne": ["robot_base"], "stanza": "soggiorno", "movimento": "percorso", "verso": "s"},
#       "cestello": {"oggetti": ["lavatrice_cestello"], "stanza": "lavanderia", "movimento": "gira", "asse": "y"},
#       "cancello": {"oggetti": ["cancello_anta"], "stanza": "esterno", "movimento": "scorre", "di": (3.0, 0, 0)},
#       "garage":   {"oggetti": ["garage_porta"], "stanza": "esterno", "movimento": "ribalta", "asse": "x", "gradi": 85, "perno": "alto"},
#   }
#
# - "oggetti": nomi esatti, oppure inizio del nome seguito da "_" ("cancello_anta" prende anche "cancello_anta_maniglia").
# - "tranne": stessi nomi, ma da lasciare fermi. L'esempio del robot vale per robot_aspirapolvere("robot", ...) di dispositivi.py.
# - si modella tutto NELLA POSIZIONE DI RIPOSO: robot sulla base, cancello e porte chiusi, aletta chiusa.
# - percorso: "verso" = da che parte guarda il robot a riposo ("n", "s", "e", "o" oppure gradi). La base è un oggetto normale, a parte.
# - gira: "asse" = asse di rotazione in coordinate di disegno ("x" est, "y" sud, "z" alto); il centro si calcola da solo.
# - scorre: "di" = spostamento da chiuso ad aperto, in metri (x, y, z di disegno).
# - ribalta: "gradi" da chiuso ad aperto (se si apre dalla parte sbagliata, si cambia segno); "perno" = "alto", "basso"
#   oppure (x, y, z) di disegno. Con "asse": "z" e il perno sul cardine è un'anta a battente.
VIVI = globals().get("OGGETTI_VIVI", {}) or {}
def vivo_di(nome):
    n = nome.split(".")[0]
    ha = lambda elenco: any(n == p or n.startswith(p + "_") for p in elenco)
    for k, v in VIVI.items():
        if ha(v["oggetti"]) and not ha(v.get("tranne", [])): return k
    return None
def _tre(x, y, z): return [round(x, 4), round(z, 4), round(y, 4)]  # disegno -> pagina (x, altezza, y verso sud)

def meta_vivi(G):
    """dati per la pagina: centro, perno e movimento di ogni oggetto vivo (coordinate three.js)"""
    out = {}
    for k, v in VIVI.items():
        objs = G.get("vivo_" + k)
        if not objs: raise SystemExit(f"OGGETTI_VIVI: nessun oggetto trovato per '{k}' ({', '.join(v['oggetti'])})")
        mov = v.get("movimento")
        if mov not in ("percorso", "gira", "scorre", "ribalta"): raise SystemExit(f"OGGETTI_VIVI: movimento sconosciuto per '{k}': {mov}")
        b = bbox3(objs); c = [(b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2]
        d = {"stanza": v["stanza"], "movimento": mov, "box": b, "asse": {"x": "x", "y": "z", "z": "y"}[v.get("asse", "y")]}
        if mov == "percorso":
            verso = v.get("verso", "s"); g = {"s": 0, "e": 90, "n": 180, "o": -90}.get(verso, verso)
            d["casa"] = [round(c[0], 4), round(b[1], 4), round(c[2], 4)]; d["angolo"] = round(math.radians(g), 4)
        elif mov == "scorre": d["di"] = _tre(*v["di"])
        else:
            p = v.get("perno")
            d["perno"] = _tre(*p) if isinstance(p, (tuple, list)) else [round(c[0], 4), round({"alto": b[4], "basso": b[1]}.get(p, c[1]), 4), round(c[2], 4)]
            if mov == "ribalta": d["radianti"] = round(math.radians(v.get("gradi", 90)), 4)
        out[k] = d; print("OGGETTO VIVO", k, d, flush=True)
    return out

# chi si sposta non deve lasciare la sua ombra cotta dove stava a riposo; chi gira sul posto sì
def vivo_via(g): return g.startswith("vivo_") and VIVI[g[5:]]["movimento"] != "gira"
# si cuociono senza niente intorno: i robot (cambiano stanza) e chi si apre all'esterno (il lato interno di un basculante,
# chiuso contro il muro, resterebbe nero anche da aperto). "luce": "sola" o "posto" nel modello per decidere a mano
def vivo_solo(g):
    if not g.startswith("vivo_"): return False
    v = VIVI[g[5:]]; return v["movimento"] == "percorso" or (v["movimento"] in ("scorre", "ribalta") and v.get("luce", "sola" if v["stanza"] in globals().get("ESTERNI", ["esterno"]) else "posto") == "sola")
def vivo_percorso(g): return g.startswith("vivo_") and VIVI[g[5:]]["movimento"] == "percorso"

def pavimento_libero(passo=0.1):
    """dove può passare un robot: griglia di celle senza muri né mobili tra 3 e 10 cm da terra, allargati del raggio del robot.
    Si contano solo le celle raggiungibili partendo dalla sua base. Le ante delle porte non contano (per il robot sono aperte)."""
    robot = [(k, v) for k, v in VIVI.items() if v["movimento"] == "percorso"]
    if not robot: return None
    R = [b for k, b in BOX_STANZE.items() if k not in SOPP]
    X0, Y0, X1, Y1 = min(b[0] for b in R) - .2, min(b[1] for b in R) - .2, max(b[2] for b in R) + .2, max(b[3] for b in R) + .2
    nx, ny = int(math.ceil((X1 - X0) / passo)), int(math.ceil((Y1 - Y0) / passo)); pieno = np.zeros((ny, nx), bool)
    quota = lambda x, y: next((ZPAV_STANZE[k] for k, b in BOX_STANZE.items() if k in ZPAV_STANZE and b[0] <= x <= b[2] and b[1] <= y <= b[3]), _ZP) if "ZPAV_STANZE" in globals() else _ZP
    for o in bpy.data.objects:
        if o.type != "MESH": continue
        n = o.name.split(".")[0]
        if (vivo_di(n) and VIVI[vivo_di(n)]["movimento"] != "gira") or "_anta" in n or "_maniglia" in n or n.startswith(("tenda_", "telo_")): continue
        mw = o.matrix_world; bb = [mw @ mathutils.Vector(b) for b in o.bound_box]
        zq = quota(sum(p.x for p in bb) / 8, -sum(p.y for p in bb) / 8)
        if min(p.z for p in bb) > zq + .10 or max(p.z for p in bb) < zq + .03: continue
        # punti fitti su ogni faccia: basta che cadano nella fascia tra 3 e 10 cm da terra
        for f in o.data.polygons:
            vs = [mw @ o.data.vertices[i].co for i in f.vertices]
            zs = [p.z for p in vs]
            if min(zs) > zq + .10 or max(zs) < zq + .03: continue
            for i in range(1, len(vs) - 1):
                a, b1, c1 = vs[0], vs[i] - vs[0], vs[i + 1] - vs[0]
                nu, nv = int(b1.length / .03) + 2, int(c1.length / .03) + 2
                u, w_ = np.meshgrid(np.linspace(0, 1, nu), np.linspace(0, 1, nv)); m = u + w_ <= 1.0001; u, w_ = u[m], w_[m]
                px, py, pz = (a[j] + b1[j] * u + c1[j] * w_ for j in range(3))
                m = (pz >= zq + .03) & (pz <= zq + .10)
                ix = ((px[m] - X0) / passo).astype(int); iy = ((-py[m] - Y0) / passo).astype(int); ok = (ix >= 0) & (ix < nx) & (iy >= 0) & (iy < ny)
                pieno[iy[ok], ix[ok]] = True
    # fuori dalle stanze non si va (nei varchi tra due stanze sì: i riquadri si toccano a metà muro)
    cx = X0 + (np.arange(nx) + .5) * passo; cy = Y0 + (np.arange(ny) + .5) * passo; casa_ = np.zeros_like(pieno)
    for k, b in BOX_STANZE.items():
        if k not in SOPP and not any(k == e for e in globals().get("ESTERNI", ["esterno"])): casa_ |= ((cx >= b[0]) & (cx <= b[2]))[None, :] & ((cy >= b[1]) & (cy <= b[3]))[:, None]
    r = 0.17; n = int(math.ceil(r / passo)); largo = np.zeros_like(pieno)
    for dy in range(-n, n + 1):
        for dx in range(-n, n + 1):
            if math.hypot(dx, dy) * passo > r + .03: continue
            y0, y1, x0, x1 = max(0, dy), ny + min(0, dy), max(0, dx), nx + min(0, dx)
            largo[y0:y1, x0:x1] |= pieno[y0 - dy:y1 - dy, x0 - dx:x1 - dx]
    libero = casa_ & ~largo; raggiungibile = np.zeros_like(libero)
    for k, v in robot:
        b = bbox3(G["vivo_" + k]); sx, sy = (b[0] + b[3]) / 2, (b[2] + b[5]) / 2
        yy, xx = np.nonzero(libero)
        if not len(xx): continue
        # la zona più grande che comincia entro un metro e mezzo dalla base
        vicine = np.hypot(cx[xx] - sx, cy[yy] - sy); ordine = np.argsort(vicine); migliore = None; viste = np.zeros_like(libero)
        for i in ordine:
            if vicine[i] > 1.5: break
            if viste[yy[i], xx[i]]: continue
            zona = np.zeros_like(libero); coda = [(int(yy[i]), int(xx[i]))]; zona[coda[0]] = True
            while coda:
                y, x = coda.pop()
                for y2, x2 in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if 0 <= y2 < ny and 0 <= x2 < nx and libero[y2, x2] and not zona[y2, x2]: zona[y2, x2] = True; coda.append((y2, x2))
            viste |= zona
            if migliore is None or zona.sum() > migliore.sum(): migliore = zona
        if migliore is None: print("ATTENZIONE: il robot", k, "non ha pavimento libero vicino alla base", flush=True); continue
        raggiungibile |= migliore
        per = {s: round(float((migliore & ((cx >= b[0]) & (cx <= b[2]))[None, :] & ((cy >= b[1]) & (cy <= b[3]))[:, None]).sum()) * passo * passo, 1) for s, b in BOX_STANZE.items()}
        print("PAVIMENTO RAGGIUNGIBILE", k, "(m²)", per, flush=True)
    import base64
    return {"x0": round(X0, 3), "z0": round(Y0, 3), "passo": passo, "nx": nx, "nz": ny, "celle": base64.b64encode(np.packbits(raggiungibile.ravel()).tobytes()).decode()}

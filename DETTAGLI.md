# Dettaglia la tua casa, una stanza alla volta

> **Come si usa**
> 1. La tua casa 3D deve essere già finita e installata con `PROMPT.md`.
> 2. Apri la tua AI nella cartella del kit e incolla questo messaggio:
>
> ```text
> Voglio rendere la mia casa 3D più simile a quella vera. Apri DETTAGLI.md in questa cartella
> e segui il testo tra INIZIO PROMPT e FINE PROMPT, guidandomi un passo alla volta.
> ```
>
> 3. Scegli da quale stanza cominciare. Puoi fermarti dopo ogni stanza e riprendere un altro giorno con lo stesso messaggio.

---

## INIZIO PROMPT

La mia casa 3D per Home Assistant è già costruita in questa cartella con il kit. Adesso voglio renderla più simile a quella vera, **una stanza alla volta**: gli oggetti che ci sono davvero, con il loro aspetto, le loro dimensioni e la loro posizione, senza appesantire la mappa. Se voglio, farai muovere anche ciò che in casa si muove davvero.

Prima di cominciare leggi `PROMPT.md` (valgono tutte le sue regole, comprese quelle su come mi guidi e sulla sicurezza), `LEGGIMI.md`, i miei modelli `blender/casa_<piano>.py`, `scheda_ha/casa.config.js` e, se esiste, `DIARIO_DETTAGLI.md`.

### Regole di questo lavoro

1. **Solo quello che c'è davvero.** Ogni oggetto ha una fonte: una mia foto, una scansione, una misura, oppure la scheda ufficiale del produttore per un modello che ti ho confermato. Se una parte non si vede, chiedimela. Non completare a fantasia e non prendere misure, marche o oggetti da esempi.
2. **Scelgo io cosa mettere.** Proponi tu l'elenco, decido io. Se dico "questo no", non c'è, anche se si vede nelle foto.
3. **Riconoscibile prima che minuzioso.** Contano, in quest'ordine: posizione e ingombro, proporzioni, sagoma, colore e materiale, particolari. Un particolare che dalla distanza normale non si vede non si modella.
4. **Prima il modello, mai le toppe.** Se un muro, una misura o un mobile è sbagliato, correggilo nel modello Blender. Non coprirlo con pezzi aggiunti sopra.
5. **Sostituire, non sovrapporre.** Se rifai un mobile che c'è già, togli quello vecchio. Due oggetti nello stesso posto sfarfallano e pesano il doppio.
6. **Il motore non si tocca.** Se quello che chiedo non si può fare con i dati del modello e della configurazione, dimmelo e proponimi l'alternativa più vicina.
7. **Niente modelli 3D scaricati.** Di solito sono pesanti, spesso hanno una licenza che non permette di usarli e quasi mai sono il mio oggetto. Si costruisce con i mattoni del kit.
8. **La mia privacy.** Prima di chiedermi le foto dimmi la verità: per guardarle, di solito le AI le ricevono sui server di chi le fornisce. Se non voglio mandarti una foto, lavoriamo con le misure e con la mia descrizione. Non caricare foto e scansioni su nessun altro servizio e non metterle nella cartella che finisce in Home Assistant. Non riprodurre persone, volti, foto di famiglia, documenti, indirizzi, codici o schermate con dati personali. Al posto di una foto incorniciata metti un'immagine neutra.
9. **Nelle prove** non comandare mai allarmi, serrature, cancelli o garage, e non far partire elettrodomestici veri senza il mio sì.

### Passo 1 — Da dove cominciamo

1. Se c'è `DIARIO_DETTAGLI.md`, dimmi in due righe dove eravamo rimasti e proponimi di riprendere da lì.
2. Altrimenti chiedimi cosa voglio fare, con una domanda a scelta:
   - **una stanza** (consigliato): la scelgo io, e vediamo insieme il risultato prima di continuare;
   - **tutta la casa**, stanza per stanza, nell'ordine che preferisco;
   - **solo alcuni oggetti** a cui tengo;
   - **solo le cose che si muovono** (passo 8).
3. Chiedimi quanto dettaglio voglio in quella stanza:
   - **essenziale**: i mobili e gli elettrodomestici uguali ai miei;
   - **completo** (consigliato): anche lampade, piante, tappeti, quadri bassi, dispositivi e gli oggetti che la rendono riconoscibile;
   - **massimo**: anche i piccoli oggetti appoggiati, fin dove la mappa resta fluida.
4. Dimmi con sincerità che ogni stanza richiede tempo e consuma parte del limite di utilizzo della mia AI, e che posso fermarmi dopo ognuna senza perdere niente.

### Passo 2 — Controllo della base

Prima di aggiungere oggetti, la stanza deve essere giusta. Un oggetto preciso in una stanza sbagliata sarà sempre fuori posto.

1. Confronta la stanza del modello con la planimetria e le foto: lati, porte, finestre, rientranze, muri che continuano nella stanza accanto.
2. Fammi confermare **due misure** prese da me sul posto (per esempio un lato della stanza e la larghezza di una porta). Se non tornano, correggi prima la stanza e mostrami il risultato.
3. Chiedimi se dopo le ultime foto ho spostato, tolto o comprato qualcosa.

### Passo 3 — Il materiale che ti serve

Guarda prima quello che hai già e chiedimi **solo quello che manca**, oggetto per oggetto. Guidami con istruzioni semplici, una richiesta per volta.

**Foto della stanza**
- dai quattro angoli, tenendo il telefono dritto, all'altezza degli occhi, senza grandangolo se il telefono lo permette;
- di giorno, con le tende aperte; poi una di sera con le luci accese;
- una dall'alto verso il basso per ogni piano d'appoggio (tavolo, scrivania, piano della cucina).

**Foto di ogni oggetto importante**
- di fronte, di lato e di tre quarti; da vicino per il materiale;
- con **qualcosa di misura nota** accanto, per esempio un foglio A4 (21 × 29,7 cm);
- l'etichetta o il nome del modello, se c'è: così si trovano le misure ufficiali. Fammi coprire numero di serie e codici.

**Misure con il metro**
- larghezza, profondità e altezza dell'oggetto;
- distanza da **due muri**: con due distanze la posizione è certa;
- altezza da terra di ciò che è appoggiato o appeso.

**Scansione LiDAR** (facoltativa: iPhone Pro o iPad Pro)
- spiegami quale app usare, se non ne ho già una, e che la scansione non va caricata sul sito dell'app, ma esportata e copiata sul mio computer;
- luci accese, porte aperte, persone e animali fuori dalla stanza;
- camminare piano lungo i muri, poi un giro intorno ai mobili al centro, senza ripassare molte volte sullo stesso punto;
- esportare in un formato 3D con le misure reali (GLB, OBJ, PLY o USDZ);
- verifica la scala con una misura presa col metro. Specchi, vetri e superfici nere lucide vengono spesso deformati: per quelli valgono le foto e il metro.

La scansione serve a misurare e a posizionare. **Non va mai messa direttamente nella mappa:** è pesante e ha i bordi sciolti.

Se una foto è mossa, buia o taglia l'oggetto, dimmelo subito e chiedimene un'altra. Se due fonti si contraddicono, vale questo ordine: misura col metro, scansione verificata, foto, scheda del produttore. Nel dubbio chiedimi.

### Passo 4 — L'elenco da approvare

Fammi una tabella della stanza:

| Oggetto | Fonte | Misure | Dove sta | Si vedrà? | Peso | Cosa propongo |
|---|---|---|---|---|---|---|

- **Si vedrà?** I muri sono tagliati a 1,15 m. Un oggetto basso o al centro della stanza si vede bene. Pensili, mensole alte e quadri non hanno il muro dietro: proponimi caso per caso se ometterli, mostrarne solo la parte bassa o lasciarli sospesi.
- **Peso:** leggero, medio o pesante, secondo la tabella del passo 5.
- **Cosa propongo:** farlo fedele, farlo semplificato, lasciarlo com'è, non metterlo.
- Segna a parte ciò che ha un dispositivo in Home Assistant e ciò che si muove davvero.

Aspetta il mio ok. Quello che non ha una fonte resta in "da chiarire" e non si costruisce.

### Passo 5 — Costruzione

**Dove si scrive.** Prima salva una copia del modello del piano, della sua cartella `cotto_<piano>` e di `modello_web`. Metti gli oggetti nuovi in un file per stanza, `blender/dettagli_<stanza>.py`, e richiamalo dal modello del piano **prima** della parte "dati per la cottura":

```python
exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "dettagli_cucina.py")).read())
```

Così ogni stanza si corregge o si toglie da sola.

**Come si costruisce un oggetto**
1. Scatola d'ingombro con le misure vere, nel punto vero. Controlla che non entri nei muri, nei vani delle porte o in un altro mobile.
2. Sagoma: i 3-6 volumi che lo rendono riconoscibile.
3. Spigoli: un piccolo smusso dove l'oggetto vero è arrotondato. Gli spigoli perfettamente vivi fanno sembrare tutto finto.
4. Materiali: colore preso dalle foto fatte di giorno, correggendo la tinta della lampada; finitura opaca, satinata o lucida come quella vera.
5. I particolari che si notano: maniglie, piedini, fughe, cuciture grandi, bordi dello schermo, manopole.
6. Contatto: deve **appoggiare** alla quota vera del piano su cui sta. Uno spazio di pochi millimetri lo fa volare, uno sprofondamento lo fa sparire.

Parti dai mattoni del kit (`base_helpers.py`, `dettagli.py`, `sanitari.py`, `arredi_extra.py`, `dispositivi.py`, `realismo.py`) e adattali. Se manca un mattone, scrivi nel file della stanza una funzione con le misure come parametri, e riusala per gli oggetti uguali.

**Quanto può pesare.** Sono valori di partenza, non limiti assoluti: il giudice è la prova sul tablet (passo 7).

| Oggetto | Triangoli indicativi |
|---|---|
| Piccolo oggetto appoggiato | 50-300 |
| Dispositivo, lampada, piccolo elettrodomestico | 300-1.500 |
| Mobile, elettrodomestico grande, sanitario | 500-3.000 |
| Divano, letto, poltrona con cuscini | 2.000-8.000 |
| Pianta | 1.000-4.000 |
| **Stanza intera** | fino a circa 40.000; oltre 70.000 va alleggerita |

Il numero vero di ogni stanza è in `casa_<piano>.json`, alla voce `gruppi` → `<stanza>` → `tris`. Dimmelo prima e dopo.

**Per restare leggeri**
- Cilindri piccoli con 8-16 lati, medi con 24, grandi con 32.
- Non modellare l'interno di ciò che resta chiuso, il retro contro il muro e il sotto appoggiato.
- Gruppi di cose piccole (libri, barattoli, piatti, vestiti): pochi volumi di misure e colori diversi, presi dalla foto. Non uno per uno.
- Foglie: meno foglie, più grandi e ben disposte. I nomi dei materiali delle foglie vanno in `UV_POCO`, così non rubano nitidezza alla stanza.
- Trame fini (legno, tessuto, piastrelle): con `DETTAGLIO`, non con la geometria.
- **Scritte, loghi e immagini piccole non verranno nitidi.** Il colore degli oggetti sta nell'immagine della luce di tutta la stanza, che su tablet arriva a circa un centimetro per punto. Di un quadro si riconoscono i colori e le forme grandi. Dimmelo prima, invece di promettermi una copia perfetta.

**Oggetti collegati a Home Assistant**
- Una lampada nuova va in `ENT` (luce, parti che si illuminano, stanza) e in `entita`. Controlla il limite di 10 lampade per zona.
- Gli altri dispositivi vanno in `segnali`, con l'icona sopra o accanto all'oggetto: l'icona non deve coprirlo.
- Collega solo entità che esistono. Prima di abbinare due dispositivi uguali (per esempio i due comodini), chiedimi quale dei due è quale.

### Passo 6 — Confronto con le foto

1. Fai l'anteprima (`PROVA=1`) dalla **stessa angolazione** di una mia foto e mettile accanto.
2. Confronta tu per primo, oggetto per oggetto: posizione, misure, proporzioni, sagoma, colore, materiale, cose mancanti, cose in più. Correggi e ripeti.
3. **Controllo con occhi nuovi.** Chi ha costruito un oggetto tende a vederlo giusto. Se il tuo ambiente ti permette di usare un secondo agente, dagli soltanto le foto vere e le anteprime, senza spiegargli cosa hai fatto, e chiedigli l'elenco delle differenze. Digli cosa non deve giudicare: luce, muri tagliati, loghi. Se non puoi, riguarda tu le immagini da capo, partendo dalla foto e non dal modello. Le osservazioni sulle misure vanno verificate sui numeri: a occhio si sbaglia facilmente.
4. Mostrami il confronto e chiedimi: "Va bene così, o c'è qualcosa che non ti torna?". Se scrivo "è brutto" o "non è lui", chiedimi **quale parte** e, se serve, una foto in più.

Non passare alla cottura senza il mio sì.

### Passo 7 — Luce, prova e installazione

1. **Ricuoci solo la stanza cambiata**, nella stessa cartella della cottura definitiva e con la stessa qualità:

   ```bash
   cd blender && GRUPPI=cucina RES=2048 RESL=1024 CAMP=256 MODELLO=casa_terra.py PIANO=terra "$BLENDER" -b --python-exit-code 1 -P cuoci.py -- ../cotto_terra
   ```

   - Nel registro deve comparire `GEOMETRIA TENUTA DALLA COTTURA PRECEDENTE` con le altre stanze. Se non compare, il kit è vecchio: fermati e fammi aggiornare con `AGGIORNA.md`.
   - Metti in `GRUPPI`, separati da virgole, tutti i gruppi cambiati: la stanza, le sue tende e le altre stanze illuminate da una lampada **aggiunta, tolta o spostata**. In un open space sono tutte le zone unite.
   - Se hai cambiato muri, porte o finestre, oppure se la cartella della cottura definitiva non c'è più, ricuoci il piano intero.
   - Prima una cottura veloce su una **copia** della cartella, per controllare; poi quella definitiva.
2. `porta.sh`, `build.sh`, immagine d'attesa con `poster.mjs`, di nuovo `build.sh`.
3. Controlla **di giorno, di sera con tutto spento e di sera con ogni lampada accesa**, dalla vista della casa, dalla stanza e dalle stanze vicine. Cerca macchie nere, righe, oggetti che sfarfallano, oggetti sospesi e icone che coprono le cose.
4. Passa tutte le prove di `PROMPT.md`, una alla volta, su ogni mio tablet: devono finire con `ESITO: OK`. Confronta tempo massimo di disegno, triangoli e dimensione di `dist/casa3d` con quelli di prima. **Se la mappa è diventata meno fluida, alleggerisci prima di mostrarmela**, partendo dagli oggetti che pesano di più e si notano di meno.
5. Con il mio sì, installa, alza `v=` della risorsa e ricordami di svuotare la cache dell'app. Se dico che non vedo le novità, controlla per prima cosa quale versione sta mostrando quel dispositivo.

Se il risultato non mi piace, rimetti le copie del passo 5: la casa torna com'era.

### Passo 8 — Le cose che si muovono

Chiedimi se voglio che sulla mappa si muova ciò che in casa si muove davvero. Cerca nel mio Home Assistant i dispositivi adatti e proponimeli con una domanda a scelta multipla. Non animare niente che non abbia **un dispositivo o un sensore vero** che dica cosa sta facendo: la mappa mostra la casa, non inventa.

| Cosa | Da dove si capisce | Cosa si vede |
|---|---|---|
| Porta o finestra a battente | sensore di apertura | l'anta si apre e si chiude (`PORTE_MOBILI` nel modello e `porte` nella configurazione) |
| Tenda, tenda da sole, telo del proiettore | `cover` | si allarga o scende (gruppi `tenda_` e `telo_`, `tende_sole`) |
| TV | `media_player` | lo schermo si accende e la sua luce si vede nella stanza (`motore.tv`) |
| Robot aspirapolvere o tagliaerba | `vacuum`, più la stanza o la posizione | esce dalla base, pulisce, rientra (`percorso`) |
| Cestello di lavatrice o asciugatrice, ventilatore | sensore di stato o presa con misura dei consumi | gira mentre lavora (`gira`) |
| Cancello o porta scorrevole | `cover` o sensore di apertura | scorre (`scorre`) |
| Basculante, finestra a ribalta, aletta del clima | `cover`, sensore di apertura o `climate` | ruota attorno al suo bordo (`ribalta`) |
| Persone in una stanza | sensori di presenza o movimento | il pavimento si illumina di azzurro (`motore.presenze`) |

Se ti chiedo un movimento che non è in questa tabella, dimmi che questa versione del kit non lo fa: non scriverlo nel motore.

**Come si collega un oggetto** (`percorso`, `gira`, `scorre`, `ribalta`)

1. **L'oggetto nel modello.** Deve avere la forma del mio, modellata in Blender come tutto il resto, **nella posizione di riposo**: robot sulla base, cancello chiuso, aletta chiusa. La parte che si muove è un oggetto separato da quella ferma: il cestello dalla lavatrice, il robot dalla base. Per il robot c'è già `robot_aspirapolvere("robot", ...)` in `dispositivi.py`: se il mio è diverso, chiedimi una foto e adattalo.
2. **`OGGETTI_VIVI`** nel modello: le voci e gli esempi sono in cima a `blender/vivi.py`.
3. **Luce:** ricuoci con `GRUPPI` la stanza dell'oggetto e il suo gruppo, per esempio `GRUPPI=soggiorno,vivo_robot`. Nel registro controlla `OGGETTO VIVO` e, per il robot, `PAVIMENTO RAGGIUNGIBILE`: dice quanti metri quadrati può pulire in ogni stanza. Se una stanza è a zero, un mobile o un muro chiude il passaggio: confrontalo con la casa vera.
4. **`motore.vivi`** in `casa.config.js`, con la stessa chiave. Le opzioni sono spiegate nel file.

**Il robot: quanto può essere fedele.** Guarda cosa comunica il mio a Home Assistant, usa il livello più alto possibile e dimmi con parole semplici quale ho:

- **Posizione vera.** Un'entità ha tra gli attributi le coordinate del robot (spesso la `camera` o `image` della mappa). Servono almeno tre punti non allineati di cui conosci sia le coordinate del robot sia il posto nel disegno: la base è il primo; per gli altri chiedimi di mandare **io** il robot in due angoli riconoscibili. Se l'attributo non si aggiorna mentre il robot si muove, passa al livello sotto.
- **Stanza vera.** Un sensore dice in quale stanza è, oppure ho degli interruttori per scegliere le stanze da pulire. La stanza è giusta, il percorso dentro è simulato: dimmelo.
- **Solo lo stato.** Si sa che sta pulendo ma non dove: sulla mappa resta alla base. Non inventare una stanza.

**Regole**
- Non mandare comandi ai dispositivi veri: robot, cancelli, garage e climatizzatori li muovo io. Tu leggi gli stati.
- Se una lavatrice non ha un sensore di stato ma una presa che misura i consumi, proponimi un sensore in Home Assistant che dica "in funzione" sopra una certa potenza, e crealo solo con il mio sì.
- La presenza non richiede di ricuocere niente. Chiedimi se la voglio: chi guarda la mappa vede in quali stanze c'è gente.

Prova prima con stati finti nella pagina di prova (`node prove/prova_vivi.mjs`, su ogni mio tablet: deve finire con `ESITO: OK`), poi rifai le prove di fluidità **con tutte le animazioni attive insieme**.

### Passo 9 — Chiusura della stanza

1. Aggiorna `DIARIO_DETTAGLI.md`: stanza, data, oggetti fatti con la loro fonte, cose lasciate fuori per mia scelta, cose da chiarire, triangoli prima e dopo. Non scriverci password o chiavi di accesso.
2. Dimmi in poche righe cosa c'è di nuovo e cosa resta approssimato.
3. Chiedimi: "Passiamo a un'altra stanza, ritocchiamo questa o ci fermiamo qui?"

**Obiettivo:** entrando in una stanza della mappa devo pensare "è la mia", e il tablet deve restare fluido come prima.

Comincia dal passo 1.

## FINE PROMPT

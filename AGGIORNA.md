# Aggiornare una casa 3D già fatta

> **Come si usa**
> 1. Metti lo ZIP della nuova versione (`casa3d-main.zip`), così com'è, **nella cartella del kit che hai già usato** per costruire la tua casa.
> 2. Apri la tua AI in quella cartella e incolla questo messaggio:
>
> ```text
> Voglio aggiornare la mia casa 3D. In questa cartella c'è il file casa3d-main.zip con la nuova versione del kit:
> scompattalo in una cartella temporanea fuori da questa, apri il suo AGGIORNA.md
> e segui il testo tra INIZIO PROMPT e FINE PROMPT, guidandomi un passo alla volta.
> ```
>
> 3. L'AI ti elenca le versioni uscite dopo la tua, spiegandoti cosa comprende ognuna, e scegli tu quali vuoi: tutte, alcune o nessuna. La tua casa, i mobili, la luce cotta e le modifiche che hai fatto tu restano.
>
> Vale per ogni nuova versione.

---

## INIZIO PROMPT

Voglio aggiornare la mia casa 3D per Home Assistant alla versione più recente del kit. La casa l'ho già costruita in questa cartella seguendo `PROMPT.md`. Guidami un passo alla volta, in italiano, con frasi semplici: dimmi cosa fai, cosa cambia e cosa devo decidere.

### Regole che valgono sempre

- Non inserire mai password o chiavi di accesso: gli accessi li faccio io.
- **Un passo alla volta.** A ogni passo dimmi cosa fai, cosa ti serve da me e cosa vedrò alla fine, poi aspetta la mia risposta. Quando devo decidere, fammi una domanda alla volta con le scelte già pronte.
- **Le novità sono già finite e provate: si installano, non si rifanno.** Copia i file così come sono. Non riscrivere, non semplificare, non cambiare aspetto, testi, colori o animazioni, e non aggiungere niente: nella mia casa devono essere identiche a quelle del kit. Se qualcosa non funziona, fermati e dimmi cosa vedi, senza inventare una versione tua.
- **Le mie modifiche restano.** Se ho cambiato il kit, anche nel codice della scheda o del motore, quello che ho fatto è voluto: non toglierlo, non riportarlo com'era e non propormi di toglierlo. Le novità si aggiungono a quello che c'è. Chiedimi solo quando una novità va davvero in conflitto con una mia modifica.
- Nelle prove non comandare mai allarmi, serrature, cancelli o garage.
- Prima di modificare una mia dashboard salva una copia del suo JSON nella cartella del kit, e installa in Home Assistant solo dopo il mio sì.
- **Non toccare mai quello che è della mia casa:** `scheda_ha/casa.config.js`, la cartella `modello_web`, i miei modelli Blender (`blender/casa_<piano>.py` e i file che includono) e le cotture, `prove/comune.mjs` (le misure dei miei tablet), `prove/sessione-ha.json`, `ha_accesso.json` e le copie di sicurezza.

### Passo 1 — Quale versione ho

Le numerazioni sono due e restano separate:

- **`VERSIONE`** è la versione **originale del kit**: un numero intero. Se il file non c'è, la mia è la 1, cioè quella del primo rilascio. Cambia solo quando si installa una nuova versione del kit, mai per una mia modifica.
- **`VERSIONE_MIA`** è la numerazione delle **mie modifiche**: `mia.1`, `mia.2`, `mia.3`… Nel kit non c'è: esiste solo se ho cambiato qualcosa.

Dimmi sempre tutte e due, per esempio: "kit 1, con le tue modifiche fino a mia.3". Per decidere cosa aggiornare conta solo `VERSIONE`.

### Passo 2 — Quale versione c'è

La nuova versione è nel file `casa3d-main.zip` che ho messo in questa cartella. Se non l'hai già fatto, scompattalo in una cartella temporanea **fuori** da questa e leggi il suo `VERSIONE` e il suo `AGGIORNA.md`. Se lo ZIP non c'è, chiedimi di mettercelo e aspetta.

- Se la versione è la stessa della mia, dimmi che sono già aggiornato. Se in `NOVITA_SCELTE` c'è qualche versione lasciata spenta, ricordami cosa comprende e chiedimi se ora la voglio accendere; altrimenti fermati.
- Altrimenti prendi dall'elenco "Novità" del file **che era nello ZIP** (non da quello della mia cartella, che può essere vecchio) tutte le versioni successive alla mia, fino all'ultima. Per esempio, se ho la 2 e l'ultima è la 4, servono la 3 e la 4. Poi passa alla scelta.

**La scelta delle versioni.** Decido io quali voglio: una, alcune o tutte.

1. Scrivimi in chat un messaggio fatto così, con i numeri veri e il contenuto preso dall'elenco "Novità":

   > Tu hai la versione 1, siamo alla versione 3. Quali novità vuoi installare?
   >
   > **Versione 2 — nome della novità**
   > A cosa serve, con un esempio.
   > Comprende:
   > - prima funzione: cosa fa
   > - seconda funzione: cosa fa
   >
   > Cosa serve da parte tua: …
   >
   > **Versione 3 — nome della novità**
   > (stesso schema)

   **Non mostrarmi mai solo il nome:** da solo non mi fa capire cosa avrò. Riporta tutte le funzioni dell'elenco "Cosa comprende", una per una, ognuna con la sua descrizione, senza saltarne e senza riassumerle in una riga. Aggiungi anche le versioni già installate che in `NOVITA_SCELTE` risultano lasciate spente, con la stessa descrizione.
2. Subito dopo fammi una **domanda a scelta multipla**, con una casella per ogni versione: accanto al numero e al nome metti una frase che dice cosa potrò fare. Posso selezionarne una sola, alcune o tutte, anche saltandone una in mezzo. Se le versioni sono più di quante ne stanno in una domanda, dividile in più domande. Se il tuo ambiente non ha le caselle, chiedimi di rispondere con i numeri, oppure "tutte" o "nessuna". Se la versione è una sola, dopo la descrizione chiedimi semplicemente se la voglio: sì o no.
3. Le voci "Sempre comprese" non sono una scelta: sono correzioni che non cambiano il modo di usare la mappa. Dimmele in una riga, senza casella.
4. Ripetimi cosa hai capito ("installo la 3, lascio spenta la 2") e aspetta il mio sì prima di toccare qualsiasi file. Se non voglio aggiornare niente, fermati qui e lascia tutto com'è.

**Cosa succede alle versioni che non scelgo.** I file del kit sono gli stessi per tutti e si installano interi: le novità di una versione che non scelgo ci sono nel programma ma restano **spente**, con quanto scritto alla voce "Se non la voglio", e sulla mappa non le vedo. Spiegamelo con parole tue. Non togliere il loro codice: così posso accenderle quando voglio e gli aggiornamenti futuri funzionano.

### Passo 3 — Copia di sicurezza

Con il mio sì, fai una copia di sicurezza di questa cartella (uno ZIP con la data nel nome, accanto alla cartella) escludendo `node_modules`, `ktx_cache` e `casa3d-main.zip`, e controlla che si apra.

### Passo 4 — Aggiornamento dei file comuni

1. Metti insieme i file elencati alla voce "File" di tutte le versioni che mi servono, senza ripetizioni: sono i file uguali per tutte le case. Di ognuno usa il file **che era nello ZIP**: i passaggi intermedi non servono.
2. Per capire cosa ho cambiato io, procurati il kit **originale della mia versione**: il link è nella tabella "Kit originali" qui sotto. Scompattalo nella cartella temporanea e confronta ogni file a tre: il mio, l'originale della mia versione, quello nuovo.
   - **Il mio è uguale all'originale:** sostituiscilo con quello nuovo.
   - **L'ho modificato, ma in punti che la novità non tocca:** unisci le due cose (per esempio con `git merge-file`) e vai avanti senza chiedermi niente. Alla fine dimmi in una frase quali mie modifiche hai ritrovato e conservato.
   - **C'è un conflitto:** fermati e chiedimi, prima di scrivere il file. È un conflitto se la novità cambia le stesse righe che ho cambiato io, oppure se io ho già una funzione simile (per esempio un mio pulsante per rivedere la giornata) o qualcosa nello stesso punto dello schermo, anche quando i file si uniscono senza errori. Spiegami in parole semplici cosa fa la mia e cosa fa la nuova, e proponimi le strade possibili: tenerle tutte e due, dicendomi come convivono, oppure tenere la mia e lasciare fuori quella novità.
   - **Non riesci ad avere l'originale:** confronta il mio file con quello nuovo e, se non sei sicuro che una differenza sia mia, chiedimelo. Non sovrascrivere mai nel dubbio.
   - **È un file nuovo, che nella mia cartella non c'è:** copialo e basta.
   - Le cose che ho aggiunto e che nel kit non ci sono (file, funzioni, opzioni) restano dove sono.
   - **Se trovi mie modifiche e `VERSIONE_MIA` non c'è,** crealo: una riga `mia.1`, con la data e la descrizione in parole semplici di quello che hai trovato. Se c'è già, lascialo com'è e aggiungi una riga solo se per un conflitto abbiamo deciso qualcosa di nuovo.
3. Poi esegui, **in ordine dalla versione più vecchia alla più nuova**, le azioni scritte alla voce "Da fare" delle versioni **che ho scelto** (per esempio una voce nuova in `casa.config.js` o un aiutante da creare in Home Assistant). Ognuna solo dopo avermela spiegata e con il mio sì.
4. Per ogni versione che **non** ho scelto prepara quello che dice la sua voce "Se non la voglio". Se riguarda la dashboard, si fa al passo 6, prima di copiare i file.
5. Scrivi le mie scelte nel file `NOVITA_SCELTE`, nella cartella del kit: una riga per versione, con numero, nome, "accesa" o "spenta" e data. Il file è mio: gli aggiornamenti lo leggono e lo completano, non lo sostituiscono.
6. Scrivi in `VERSIONE` il numero della nuova versione **solo alla fine**, quando le prove del passo 5 sono passate: se l'aggiornamento si interrompe a metà, rilanciando questo testo si riparte dalla versione che avevo. `VERSIONE_MIA` continua dal suo numero: non riparte da capo e non prende quello del kit.

### Passo 5 — Prova

Prima di tutto controlla che ogni mia modifica trovata al passo 4 ci sia ancora e funzioni come prima.

1. In `scheda_ha`: `npm install` se serve, poi `bash build.sh`.
2. Avvia la pagina di prova (in `scheda_ha/dist`: `python3 -m http.server 8767`) e lancia le prove su ogni mio tablet (`node prove/prova_kit.mjs <tablet>`): devono finire con `ESITO: OK`. Se una prova fallisce per la fluidità, ripetila con il computer libero prima di cercare un errore.
3. Apri la pagina di prova con la mia casa e fammi fare il **giro guidato** scritto alla voce "Da controllare" delle versioni che ho scelto: un punto alla volta, dimmi cosa toccare e cosa devo vedere, e vai avanti solo quando ti confermo che è così. Dimmi prima che in questa pagina i dispositivi e la loro storia sono finti: quelli veri si vedono dopo l'installazione.
4. Controlla tu che le novità delle versioni che non ho scelto, una volta spente, non si vedano.

### Passo 6 — Installazione in Home Assistant

Con il mio sì:
1. se bisogna cambiare la dashboard, per una versione che ho scelto o per spegnerne una che non voglio, salva prima la copia del suo JSON e poi fai la modifica in **tutte** le schede `custom:casa3d-card` che uso;
2. copia `scheda_ha/dist/casa3d` in `/config/www/casa3d`;
3. alza il numero `v=` della risorsa `/local/casa3d/casa3d-card.js`;
4. ricordami di svuotare la cache dell'app Home Assistant sul tablet (Impostazioni → App → Debug → Clear web view cache).

Poi rifai con me il giro "Da controllare" sulla dashboard vera, con i miei dispositivi. Quando è tutto a posto, cancella la cartella temporanea e dimmi che posso togliere `casa3d-main.zip`.

### Kit originali

Servono solo per riconoscere le mie modifiche (passo 4).

| Versione | Kit originale |
|---|---|
| 1 | https://github.com/dmsmartech/casa3d/archive/34a95ef54dcbab67c19fd70bf6de4149e2fce041.zip |
| 2 | https://github.com/dmsmartech/casa3d/archive/105e19557aa2b3687e58165bae48c75fd10fa253.zip |
| 3 | https://github.com/dmsmartech/casa3d/archive/db7e62e4a670c4b42d1abed77aaab54e657af88a.zip |

### Novità

Ogni versione si sceglie intera e dice a cosa serve ("In breve"), le funzioni che contiene, descritte una per una ("Cosa comprende"), cosa serve per usarla ("Cosa serve"), le azioni da fare oltre ai file ("Da fare"), come lasciarla spenta ("Se non la voglio") e il giro di controllo da fare con me ("Da controllare"). Le correzioni ("Sempre comprese") e i file da aggiornare ("File") si installano in ogni caso. Le versioni nuove si aggiungono in fondo.

**Versione 2 — Macchina del tempo**
- **In breve:** rivedi sulla mappa 3D com'era la tua casa a una certa ora, oggi o nei giorni passati. Per esempio: ieri sera alle 22 quali luci erano accese? La porta era aperta o chiusa? Porti la barra a quell'ora e lo vedi sulla mappa.
- **Cosa comprende:**
  - **Barra della giornata.** Un pulsante con l'orologio, accanto ad Auto/Giorno/Sera, apre una barra con le 24 ore. La trascini e la casa torna com'era a quell'ora: luci, tapparelle, porte, musica, robot, temperature e il passaggio dal giorno alla sera.
  - **Scelta del giorno.** Con le frecce passi al giorno prima o dopo, e l'ora resta la stessa; toccando la data si apre il calendario. Si va indietro fin dove arriva lo storico di Home Assistant (di serie 10 giorni).
  - **Riproduzione automatica.** Il pulsante ▶ fa scorrere la giornata da sola, come un film, a tre velocità.
  - **Storia di una stanza o di un piano.** Se entri in una stanza o in un piano, la barra mostra solo quello che è successo lì.
  - **Storia di un solo dispositivo.** Toccando un dispositivo, la barra mostra solo lui, con il riassunto della sua giornata.
  - **Schede sotto la mappa.** Se sotto la mappa hai le schede delle stanze (opzione `stanze_da`), anche loro mostrano lo stato di quell'ora.
  - **Ritorno al presente.** Il pulsante "Adesso" chiude la barra e riporta la casa allo stato attuale.
  - **Nessun comando per sbaglio.** Mentre guardi il passato i tocchi sulla mappa non accendono e non spengono niente: si guarda e basta.
- **Cosa serve:** lo storico di Home Assistant attivo. Di solito lo è già: si controlla nel "Da fare" e, se è spento, ti guido io ad attivarlo.
- È accesa di serie: se la voglio, non serve cambiare la dashboard.
- **Sempre comprese:** nella vista di tutta la casa i nomi delle stanze non tremolano più quando qualcosa si accende o si spegne; le porte del piano più basso si aprono e si chiudono sulla mappa seguendo il loro sensore (prima si muovevano solo quelle dei piani sopra).
- **File:** `scheda_ha/src/casa3d-card.js`, `scheda_ha/src/casa3d-full.js`, `scheda_ha/src/motore3d.js`, `scheda_ha/src/motore.css`, `scheda_ha/prova.html`, `README.md`, `LEGGIMI.md`, `PROMPT.md`, `AGGIORNA.md`.
- **Se non la voglio:** aggiungi `macchina_tempo: false` nella configurazione della scheda. Il pulsante con l'orologio non compare e il resto della mappa non cambia. Nella pagina di prova si controlla aggiungendo `?tempo=0` all'indirizzo. Per accenderla più avanti basta togliere quella riga e fare il "Da fare" qui sotto.
- **Da fare:** controllare che lo **storico** di Home Assistant sia attivo, prima di installare. La macchina del tempo legge da lì: senza, non può funzionare.
  1. Con il collegamento a Home Assistant guarda se tra i componenti caricati c'è `history` (per esempio in `/api/config`, voce `components`). Se non riesci, fammi aprire **Cronologia** nel menu di Home Assistant e chiedimi se, scegliendo una luce, vedo i suoi cambiamenti.
  2. **Se è attivo,** controlla che ci siano dati per i dispositivi della mia mappa. Se qualcuno è escluso dalla registrazione (voci `include` o `exclude` di `recorder:`), dimmi quali sono: la mappa non potrà mostrarne il passato. Chiedimi se voglio includerli.
  3. **Se è spento,** dimmelo subito: la macchina del tempo non funzionerà finché non lo attivo. Spiegami che Home Assistant comincia a registrare da quel momento, quindi all'inizio non c'è niente da rivedere, e che i dati occupano spazio sul disco (di serie tiene 10 giorni). Poi chiedimi se voglio attivarlo.
  4. **Se dico di sì,** guidami un passo alla volta: copia di sicurezza di `configuration.yaml`; controllo che non ci siano già le righe `default_config:` o `history:` (se una c'è ma lo storico è spento, il problema è un altro: leggi il registro di Home Assistant e spiegamelo); aggiunta di `history:` su una riga sua, senza spazi davanti; controllo della configurazione; riavvio di Home Assistant solo quando ti dico che posso. Dopo il riavvio verifica che `history` ci sia.
  5. **Se dico di no,** il resto dell'aggiornamento va avanti lo stesso: chiedimi se voglio nascondere il pulsante con `macchina_tempo: false`. Se lo lascio, toccandolo compare un avviso che spiega come attivare lo storico.
- **Da controllare:**
  1. In basso, accanto ad Auto/Giorno/Sera, c'è il pulsante con l'orologio. Toccandolo si apre il pannello con la barra della giornata, l'ora e, sul bordo in alto, la linguetta con la data.
  2. Trascinando la barra la casa cambia insieme all'ora: luci, porte, tapparelle e passaggio dal giorno alla sera.
  3. Le frecce ‹ › della linguetta cambiano giorno e l'ora resta la stessa. Toccando la data si apre il calendario, con attivi solo i giorni disponibili.
  4. ▶ fa scorrere la giornata; il pulsante accanto cambia la velocità: 1×, 4×, ¼×.
  5. Toccando un dispositivo sulla mappa, la barra mostra solo lui con il riassunto della giornata, e il dispositivo vero **non** si accende né si spegne. La ✕ torna a tutti.
  6. Entrando in una stanza, la barra racconta solo quella stanza.
  7. Solo se la mia scheda usa `stanze_da`: nella dashboard vera, anche le schede sotto la mappa mostrano lo stato di quell'ora.
  8. "Adesso" chiude il pannello e la casa torna allo stato attuale.

**Versione 3 — Dettaglia la tua casa**
- **In breve:** rendi la mappa ancora più simile alla tua casa vera, una stanza alla volta. Per esempio: in cucina oggi c'è un frigorifero qualsiasi; con qualche foto e due misure diventa il tuo, con le sue proporzioni, il suo colore e le sue maniglie.
- **Cosa comprende:**
  - **Guida stanza per stanza.** L'AI ti chiede da quale stanza cominciare e quanto dettaglio vuoi: solo i mobili uguali ai tuoi, oppure anche lampade, piante, dispositivi e piccoli oggetti.
  - **Elenco delle foto e delle misure che servono.** Ti dice cosa fotografare e cosa misurare, un oggetto alla volta, e ti avvisa se una foto non va bene.
  - **Scelta degli oggetti.** Prima di costruire vedi la lista di quello che verrà messo, e decidi tu cosa includere e cosa no.
  - **Confronto con le tue foto.** A ogni stanza vedi la mappa accanto alla foto vera, e si va avanti solo con il tuo sì.
  - **Cottura di una stanza sola.** Se cambi la cucina si rifà solo la luce della cucina: si risparmia tempo e le altre stanze restano come sono.
  - **Diario.** Puoi fermarti dopo ogni stanza e riprendere anche mesi dopo da dove eri rimasto.
- **Cosa serve:** foto e qualche misura delle stanze che vuoi dettagliare. Ogni stanza richiede tempo e consuma parte del limite di utilizzo della tua AI.
- L'aggiornamento da solo non cambia l'aspetto della casa: il lavoro comincia quando lo chiedi tu, con il messaggio in cima a `DETTAGLI.md`.
- **Sempre comprese:** ricuocere una stanza sola non rovina più la luce delle altre.
- **File:** `DETTAGLI.md` (nuovo), `blender/cuoci.py`, `README.md`, `LEGGIMI.md`, `PROMPT.md`, `AGGIORNA.md`.
- **Se non la voglio:** non c'è niente da spegnere. Basta non usare `DETTAGLI.md`.
- **Da fare:** niente di obbligatorio. Se in passato hai già ricotto una stanza sola e ne vedi un'altra con macchie scure, proponimi di ricuocere una volta il piano intero.
- **Da controllare:**
  1. La casa si apre ed è identica a prima.
  2. Alla fine chiedimi se voglio cominciare subito a dettagliare una stanza o farlo un'altra volta.

**Versione 4 — La casa in movimento**
- **In breve:** sulla mappa si muove quello che in casa si muove davvero. Per esempio: il robot parte dalla sua base, pulisce la stanza in cui si trova girando intorno ai mobili e poi torna a ricaricarsi.
- **Cosa comprende:**
  - **Robot aspirapolvere.** Esce dalla base, va nella stanza che sta pulendo passando dalle porte, la percorre a righe evitando muri e mobili e alla fine rientra. La sua icona lo segue.
  - **Posizione vera del robot.** Se il tuo robot comunica a Home Assistant dove si trova, sulla mappa lo vedi nel punto esatto. Se comunica solo la stanza, la stanza è quella vera e il percorso dentro è simulato.
  - **Scia del robot.** Il pavimento appena pulito resta un po' più chiaro e torna normale dopo qualche minuto: vedi dove è già passato.
  - **Lavatrice e asciugatrice.** Il cestello gira mentre lavorano e si ferma quando finiscono. Vale anche per un ventilatore.
  - **Cancello scorrevole, porta scorrevole e basculante del garage.** Si aprono e si chiudono come quelli veri; se Home Assistant conosce la percentuale di apertura, si fermano a quel punto.
  - **Aletta del climatizzatore.** Si apre quando il climatizzatore è acceso e si chiude quando è spento.
  - **Presenza nelle stanze.** Dove un sensore rileva qualcuno il pavimento si illumina di azzurro, e si spegne poco dopo che la stanza è vuota.
  - **Macchina del tempo.** Se hai la versione 2, rivedendo una giornata rivedi anche questi movimenti: robot nella stanza giusta, cancello aperto o chiuso, stanze occupate.
- **Cosa serve:** per ogni movimento, un dispositivo o un sensore in Home Assistant che dica cosa sta succedendo. Gli oggetti devono essere nel modello della casa, e per ogni oggetto nuovo va rifatta la luce della sua stanza.
- Muovono solo l'immagine: aprire il cancello vero o far partire il robot vero resta un tuo comando.
- **File:** `blender/vivi.py` (nuovo), `blender/cuoci.py`, `scheda_ha/src/vivi.js` (nuovo), `scheda_ha/src/motore3d.js`, `scheda_ha/src/casa3d-full.js`, `prove/prova_vivi.mjs` (nuovo), `DETTAGLI.md`, `README.md`, `LEGGIMI.md`, `AGGIORNA.md`.
- **Se non la voglio:** non c'è niente da spegnere. Senza `vivi` e `presenze` nella sezione `motore` di `casa.config.js` non si muove e non si illumina niente.
- **Da fare:** copia nella sezione `motore` del mio `casa.config.js` le voci `vivi`, `presenze` e `presenze_tieni_s`, vuote e con i loro commenti, dal `casa.config.js` che era nello ZIP: il resto del mio file non si tocca. Poi segui il passo 8 di `DETTAGLI.md`: cerchi i miei dispositivi adatti, mi chiedi quali voglio e li colleghi uno alla volta. La presenza nelle stanze non richiede di rifare la luce: basta la configurazione.
- **Da controllare:**
  1. La casa si apre come prima e gli oggetti sono fermi se i dispositivi veri sono fermi.
  2. `node prove/prova_vivi.mjs` finisce con `ESITO: OK` nella pagina di prova, con dispositivi finti.
  3. Sulla dashboard vera, per ogni oggetto collegato: quando il dispositivo si muove davvero, si muove anche sulla mappa. Robot, cancelli e garage li faccio partire io: tu non mandare comandi.

## FINE PROMPT

# Registro del debito tecnico — Pixel Space Void
Baseline verificata: v0.5.1, 23 dicembre 2026, commit bd6089b156c5f5c947085628d97e6eecf0983e25.
Fonti: revisione statica di index.html, universe.js, system-model.js, interstellar.js, void-objects.js, object-data.js e feedback utente. Non è un benchmark né una prova browser.

## Regola di manutenzione
Aggiornare questo file in ogni release che introduce, modifica o risolve una limitazione. Conservare solo voci aperte; rimuovere quelle risolte dopo verifica, con riferimento nel commit. Non rinumerare gli ID. Per ogni nuova voce indicare versione, evidenza, impatto e criterio di chiusura. Priorità A = correttezza/contratti, B = prestazioni/usabilità, C = rifinitura o scelta progettuale da rivalutare. Le ipotesi da testare non sono bug confermati. Le funzionalità future non sono automaticamente debito tecnico.

## A — Correttezza e dati
| ID | Da | Limite attivo / evidenza | Criterio di chiusura |
|---|---|---|---|
| A01 | 0.5.1 | objectRecord legge model.e anziché model.ecc: eccentricità esistente non esportata. | Test di equivalenza tra modello e JSON. |
| A02 | 0.5.1 | Schema parziale: seed mancanti per stelle/pianeti/lune/minori, proprietà orbitali e stellari omesse, asteroidi perdono quasi tutti i descrittori; planetType numerico, kind plurali e singolari incoerenti. | Schema tipizzato/documentato, mapping completo, null solo per dati realmente assenti. |
| A03 | 0.5.1 | ID derivati da ordine di generazione; nessuna versione del generatore o migrazione. Cambi al PRNG/ordine possono alterare identità; sys.id interno basato sul seed anziché ID galattico. | Identità stabile per versione, test snapshot e strategia di migrazione. |
| A04 | 0.5.1 | Record costruiti da oggetti del renderer (sprite e dati insieme); nessun lookup globale per ID, né record uniforme per galassia/sistema. | Modello puro indipendente dal DOM e API di ricerca lazy, test senza canvas. |
| A05 | 0.2 | Coordinate 2D e raggi compressi in unità di simulazione; proiezione dei minori perde quota, inclinazione asteroidale non rappresentata. | Definire unità, riferimento, proiezione e separare raggio fisico da grafico; mantenere 2D se scelta confermata. |
| A06 | 0.4 | Sistemi esclusi solo vicino all'origine, non reciprocamente; possibile sovrapposizione di sistemi. | Verificare distanze/estensioni e definire regola deterministica. |
| A07 | 0.5 | Oggetti interstellari esclusi con margine fisso 12000, non con estensione reale dei sistemi; nessuna verifica reciproca; ellisse non ruotata come galassia, forme spirali/irregolari non seguite. | Regole spaziali coerenti, test di contenimento e collisioni secondo design. |
| A08 | 0.5 | Composizione generica, sei tipi equiprobabili (anomalie non realmente rare), 6000 tentativi e non conteggio garantito; nessuna correlazione regionale. | Distribuzioni motivate, rarità e proprietà regionali testate. |
| A09 | 0.2 | Fenomeni speciali trattati come stelle, nebulose/dischi di sistema non resi specificamente; colore atlas da stellarClass può differire dal corpo centrale reale. | Tipologie e rappresentazioni coerenti a tutti i LOD. |
| A10 | 0.5.1 | Cambio automatico del sistema azzera selected e sovrascrive dettagli anche con voidSelected attivo; menu e pulsante possono risultare incoerenti. | Test selezione/focus/cambio scala/sistema e stato unico. |
| A11 | 0.4.1 | Cache busting solo import HTML; import transitivi senza versione e doppia istanza interstellar.js (diretta e da void-objects). | Strategia unica di versionamento moduli e test deploy/cache. |
| A12 | 0.5.1 | Nessuna suite automatica permanente verificata nel codice esaminato; test storici prevalentemente sintassi/mock. | Test determinismo, ID, geometria, schema, interazioni e regressioni browser/mobile. |

## B — Prestazioni e interfaccia
| ID | Da | Limite attivo / evidenza | Criterio di chiusura |
|---|---|---|---|
| B01 | 0.4 | Catalogo 100000 sistemi e indice creati sincronicamente; atlas 2048² costruito al primo uso. Possibili pause iniziali. | Profilare avvio/zoom su Android, valutare worker o generazione incrementale. |
| B02 | 0.4.3 | Atlas quantizzato: più sistemi nello stesso texel; scansione globale nearby per query ampie e disegno individuale durante crossfade. | Misurare frame time, memoria e fedeltà; valutare tile/mipmap/LOD gerarchico. |
| B03 | 0.3 | Cache fissa 8 sistemi, FIFO non LRU; sprite e dati creati insieme, dropdown ricostruito con centinaia di opzioni. | Profilare cache e allocazioni; lazy sprite, ricerca/lista virtualizzata se necessario. |
| B04 | 0.2 | Orbite ricalcolate con 129 punti per frame, stelle a scanline, culling semplice, background ridisegnato; generate crea array legacy stars/rocks non usati. | Benchmark e cache geometria, culling e rimozione allocazioni inutili. |
| B05 | 0.5 | Catalogo interstellare sincrono, query ampie lineari, 80 particelle per nube ricalcolate per frame, soglia visibilità netta .002%. | Profilare, cache forme, LOD graduale e aggregazione. |
| B06 | 0.3 | Solo sistema più vicino dettagliato a zoom >=2%; transizione sistema/interstellare ancora discreta (distinta dal crossfade atlas già risolto). | Verificare transizioni e sistemi multipli in viewport. |
| B07 | 0.5 | Corpi isolati poco distinguibili dallo sfondo (feedback utente), simboli semplici; etichette sovrapponibili. | Contrasto, simboli e label decluttering verificati su telefono. |
| B08 | 0.5 | Pulsante visita sequenziale, non ricerca per tipo/ID; selezione privilegia interstellari e hit test lineare nel sistema; polvere esclusa intenzionalmente. | Ricerca, selezione disambiguata, definire entità selezionabili. |
| B09 | 0.2 | Zoom rotella non ancorato al cursore, clamp quadrato 1.25 raggio; sfondo parallasse non scalato; zoom percentuale arrotondato a zero alle scale grandi. | Test UX e coordinate camera, formattazione scala leggibile. |
| B10 | 0.5.1 | Dialog e pulsante dati da verificare su smartphone; header affollato, JSON tecnico, codici tipo numerici. | Test viewport, accessibilità, focus tastiera, copia e leggibilità. |
| B11 | 0.4.2 | Render saltato a vista immutata ma requestAnimationFrame continua; firma usa nome invece di ID e non include direttamente pixel scale. | Misurare consumo idle e test invalidazione. |
| B12 | 0.5.1 | UI, camera, generazione locale, rendering e input concentrati in index.html. | Moduli separati con responsabilità e test. |

## C — Semplificazioni consapevoli da rivalutare
| ID | Da | Limite attivo / evidenza | Criterio di chiusura |
|---|---|---|---|
| C01 | 0.2 | Grafica statica per scelta utente; orbite solo indicative, luna con layout sintetico, scia cometa semplificata rispetto al primo luminare. | Rivalutare solo se richiesto; non introdurre movimento per ottimizzare. |
| C02 | 0.4 | 100000 sistemi fissi, seed 73182 speciale, classi stellari e scale approssimate, nomi ripetibili. | Definire requisiti di varietà e realismo; mantenere galassia finita. |
| C03 | 0.5 | Nebulosa decorativa e stelle di sfondo non sono entità reali; campi/nebule interstellari sono singole entità, particelle solo grafiche. | Distinguere chiaramente decorazione ed entità, decidere granularità simulazione. |
| C04 | 0.5.1 | Nessuna massa, atmosfera, composizione quantitativa, risorse o unità fisiche validate. | Modello fisico/chimico coerente prima delle meccaniche che ne dipendono. |
| C05 | 0.5.1 | Nessuna persistenza delle modifiche, separazione stato immutabile/mutabile, simulazione autoritativa o sincronizzazione multiplayer. | Progettare contratti prima di introdurre stato giocatore; non implementare multiplayer ora. |

## Aggiunte v0.6 — geografia
| ID | Priorità | Limite attivo | Criterio di chiusura |
|---|---|---|---|
| A13 | A | Campi regionali sintetici indipendenti, non calibrati fisicamente; densità e indice stellare non modificano ancora popolazione o generazione. A08 resta aperta per composizione e rarità effettive. | Collegare i campi ai generatori con test statistici e compatibilità seed/ID. |
| B13 | B | Mappa tematica raster 128² generata sincronicamente per campo, cache singola, maschera circolare anche per forme non circolari; legenda minimale. | Profilare su mobile, migliorare maschera, risoluzione e legenda. |
| A14 | A | Proprietà regionali aggiunte nell'ispettore, non ancora nel contratto comune objectRecord. | Integrare schema e API indipendente dalla UI. |

## Confini del registro
Non sono difetti: assenza di navicella, radar, mining, automazione e multiplayer giocabile; sono funzionalità di roadmap. Non riaprire problemi già risolti di pinch zoom, navicella centrale, galassia infinita, schermata vuota o stacco atlas originario senza nuova evidenza. Le voci sopra distinguono rischi residui da tali problemi storici.

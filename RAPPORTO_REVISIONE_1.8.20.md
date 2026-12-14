# PWA 1.8.20 / PDF 7.22 — decisioni dell’autore del 14 dicembre 2026

Base: commit `82cf15cd0e7e12a7ff6314aa59dcc8750b816faf`, PWA 1.8.19 / PDF 7.21. Revisione limitata a I01 Taxi e alla rimozione delle sole viste NCC di R02/R03. Nessuna validazione normativa completa dichiarata.

## Decisioni applicate

I01 Taxi: riquadro dei riferimenti sostituito esattamente con «CdS art. 86 c. 3; L. 21/1992, art. 13 c. 1.». Formula base: «Con il veicolo indicato, con C.P. n. […], effettuava una corsa ordinaria a tassametro mantenendo il dispositivo spento, non consentendo la determinazione del corrispettivo secondo le tariffe amministrate comunali. Nella fattispecie: […]. Copia del presente verbale sarà inviata all’Ufficio Corso Pubblico.». Accessoria: «Sospensione della carta di circolazione per un mese.». Il sistema esistente delle attestazioni aggiunge il ritiro del documento solo dopo conferma dell’esecuzione, lo rimuove alla deselezione e riparte senza attestazione alla riapertura. La sospensione è distinta dal ritiro materiale degli operatori. La formula base non attesta ritiro o provvedimenti già eseguiti. Importi, punti, note e restanti campi preesistenti di I01 sono conservati.

R02/R03: ambito attivo limitato a Taxi, rimosse soltanto le due viste NCC da catalogo, ricerca, indice, navigazione, modelli/formule e PDF. Conservate integralmente le due viste Taxi, salvo la sola indicazione tecnica dell’ambito e le destinazioni PDF. Originali e rapporti storici intatti.

## Confronti e controlli

170 viste: 104 Taxi, 58 NCC, 8 equine; 191 pagine, 6 indici, 170 destinazioni e 169 formule copiabili. Confronto di tutti i campi delle 169 viste fuori ambito con il commit precedente: identici, escluse soltanto destinazioni e numeri di pagina ricalcolati. Tutti gli importi delle 170 viste rimaste sono invariati; campi I01 non richiesti preservati. Testo di tutte le pagine delle schede non modificate e pagine comuni verificato, normalizzando esclusivamente versione, data e numerazione. Loghi PDF identici per immagini, coordinate e dimensioni; HTML, testi, crediti e diciture invariati salvo metadati.

Controlli: `npm test`, `npm run test:historical`, `npm run test:browser`, `git diff --check`; browser a 360/390 px e desktop 1100 px, 170 aperture e 169 copie per larghezza mobile, I01 con attestazione attiva/disattiva e reset, ricerca/indice/navigazione per servizio, copertina e pagina I01 reali rasterizzate. Prima installazione e migrazione 1.8.19 → 1.8.20: 16 allegati invariati conservati, precedente manuale invalidato, nuovo PDF risalvato e riaperto offline. Verificate le impronte delle 17 fonti e le esclusioni EGAF nelle cache.

I verificatori 1.8.16 e 1.8.19 mantengono tutte le asserzioni e vengono eseguiti sul commit pubblico 1.8.19, cui si riferiscono quelle decisioni; le due rimozioni e I01 rendono superato il loro vincolo di invarianza completa sulla versione corrente. Non sono state allentate tolleranze o eliminate asserzioni per far passare i test. Il nuovo verificatore corrente controlla esattamente le tre variazioni autorizzate e protegge integralmente il resto, con confronto PWA/PDF e controlli browser aggiuntivi. Le suite storiche già fissate ai rispettivi commit restano invariate.

Evidenze: [invarianza](revisione/1.8.20/verifica-invarianza.json), [browser e offline](revisione/1.8.20/browser-check.json), [I01 PDF](revisione/1.8.20/I01-pdf.png), [I01 360 px](revisione/1.8.20/I01-360.png), [I01 390 px](revisione/1.8.20/I01-390.png), [copertina](revisione/1.8.20/copertina-pdf.png).

Build HTML / worker / manifest: `56ea39709c7eb2b4edab8297982c1aa7afaf09326bcafacb27a6ba079025d8b6`.

PDF generato con `npm run generate:pdf`; build e impronte con `python3 scripts/update-build.py`. PDF 7.22: 5817835 byte; SHA-256 `ec897e9da5214735433bb3bb466e999bf5a858d0a14468d077564d3b4529226a`. Salvare nuovamente il PDF nella PWA per l’uso offline.

## Osservazioni separate, senza ulteriori modifiche

Il riquadro normativo di I01 ora riporta il comma 3 dell’art. 86 secondo la decisione dell’autore. Per espresso vincolo di ambito sono rimasti gli importi precedenti (€86–338, PMR €86, €60,20, €169), le etichette residuali del catalogo, le note sul comma 3-bis e i riferimenti preesistenti al gruppo C, ai punti e al ritiro del titolo comunale negli altri campi. Non si dichiara risolto o validato il coordinamento tra tali contenuti e il nuovo riferimento; non sono stati estesi o reinterpretati gli interventi. Le osservazioni e i limiti documentali già registrati nei rapporti precedenti restano conservati. La rimozione editoriale NCC di R02/R03 non costituisce una conclusione sull’applicabilità normativa delle fonti originali.

Pubblicazione autorizzata con commit e push ordinario su main, senza force push. Artefatto Pages su lista esplicita: materiali personali, EGAF, temporanei e modifiche locali estranee esclusi.

Il filtro di pubblicazione dei rapporti personali 1.8.2/1.8.3 è stato limitato ai due nomi completi, evitando che intercetti anche 1.8.20. Un test esegue il vero packager su copie isolate e verifica sia l’ammissione del rapporto corrente sia il rifiuto dei due rapporti personali, di foto, input ed EGAF, senza copiarli nell’artefatto. Le altre esclusioni sono invariate.

# PWA 1.8.21 / PDF 7.23 — sola tabella importi I01 Taxi

Base: commit `251341a3470a3b4e13e1b8d96cd7f05596abf216`, versione pubblicata 1.8.20 / PDF 7.22. Correzione limitata alla tabella di I01 Taxi. Il regime è quello della prima violazione dell’art. 86 c. 3 lett. a, coerente con la sospensione della carta di circolazione per un mese già approvata. Non sono state introdotte fasce o varianti nuove; I01 non aveva varianti degli importi.

| Voce | Prima (1.8.20) | Dopo (1.8.21) |
| --- | --- | --- |
| Minimo–massimo | €86–338 | €178–672 |
| PMR entro 60 giorni | €86 | €178 |
| Entro cinque giorni | €60,20 | €124,60 |
| Oltre sessanta giorni, senza pagamento e ricorso nei termini | €169 | €336 più spese di procedimento |

## Fonti ufficiali verificate il 14 dicembre 2026

- [ACI, ente pubblico — art. 86 CdS](https://aci.gov.it/codice-della-strada/art-86/): il c. 3 lett. a prevede limiti €178–672 e sospensione della carta per un mese. I valori sono stati verificati direttamente, senza usare il c. 3-bis.
- [ACI — art. 202 c. 1 CdS](https://aci.gov.it/codice-della-strada/art-202/): PMR pari al minimo entro sessanta giorni dalla contestazione/notificazione; riduzione del 30% entro cinque giorni. L’esclusione concerne confisca del veicolo o sospensione della patente di guida, non la sospensione della carta di circolazione. Per questa tabella lo sconto è ammesso: 178 × 70% = 124,60. La distinzione è esplicita nella tabella, senza cambiare l’accessoria già approvata.
- [ACI — art. 203 c. 3 CdS](https://aci.gov.it/codice-della-strada/art-203/): se non vi sono pagamento in misura ridotta e ricorso nei termini, il verbale costituisce titolo esecutivo per metà del massimo e spese. 672 / 2 = 336; la tabella esplicita la riscossione coattiva. Non è indicata una somma automatica applicabile in presenza di ricorso.

## Ambito e verifica

Tabella condivisa fra PWA e generatore PDF esistente. Conservati integralmente testo orientativo, riferimenti normativi, sospensione della carta per un mese, attestazione del ritiro condizionata all’esecuzione, note e altri campi I01. R02/R03 NCC restano assenti da tutti i percorsi attivi; le corrispondenti Taxi restano identiche.

Confronto completo con la pubblicazione precedente: 169 altre viste identiche in ogni campo, compresi tutti gli importi. Le altre 190 pagine PDF sono testualmente identiche salvo numero di versione; anche per pagina 59 il testo esterno alla sola tabella è identico. Loghi, crediti e diciture conservati; 170 viste, 191 pagine, 170 destinazioni e 169 formule copiabili, nessuna variazione al catalogo delle schede attive.

Controlli: `npm test`, regressioni storiche, `git diff --check`, PWA mobile 360/390 px e desktop 1100 px, tabella e formule, attestazioni attive/disattive e reset, PDF reale rasterizzato, prima installazione e migrazione dalla 1.8.20 con riapertura offline. Sedici allegati invariati conservati; manuale precedente invalidato e nuovo PDF risalvato. Le asserzioni storiche del verificatore 1.8.20 restano tutte eseguite sul relativo commit pubblico; il nuovo verificatore corrente controlla esattamente il solo delta autorizzato.

Evidenze: [invarianza](revisione/1.8.21/verifica-invarianza.json), [browser e offline](revisione/1.8.21/browser-check.json), [I01 360 px](revisione/1.8.21/I01-360.png), [I01 390 px](revisione/1.8.21/I01-390.png), [I01 PDF](revisione/1.8.21/I01-pdf.png), [fonti](revisione/1.8.21/fonti-verificate.json).

Build: `ee5da5dd1cafbe41296eccdb48dc4976a79454227bcfbe052e283c2a6fda3e20`. PDF rigenerato con `npm run generate:pdf`; impronte e cache riallineate con `python3 scripts/update-build.py`. PDF 7.23: 5818988 byte; SHA-256 `54b0042860e8a8afab65487478691973dca050ca8406dc292a6eb1d08651865b`.

Materiali personali, EGAF, temporanei e modifiche estranee esclusi dalla selezione Git e dalla lista Pages. Pubblicazione autorizzata con commit e push ordinario su main, senza force push. Salvare nuovamente il PDF nella PWA per l’uso offline.

Verifica normativa limitata agli importi e alle regole di pagamento richiesti. Le note preesistenti di I01, incluse le indicazioni residuali e comunali conservate su decisione dell’autore, non sono state modificate; questa correzione non dichiara una validazione normativa completa delle altre parti o schede.

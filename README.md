# Swedbank självservice – pilot för pekskärm

Öppna webbplatsen i en modern webbläsare. Vid lokal visning packar du upp hela mappen och öppnar `index.html`. Kunden väljer ett ärende och följer stegen på terminalen, medan inloggning och bankärende görs på den egna mobilen.

## Personal: följ upp svaren

1. Öppna samma pilotsida med `?personal=1` i **samma webbläsarprofil på terminalen**. Den tidigare adressen `?admin=1` öppnar samma vy.
2. Välj **Omdömen** eller **Saknade ärenden**. Tryck på **Uppdatera listan** om flera fönster är öppna.
3. Välj **Ladda ner Excel**. Arbetsboken innehåller flikarna **Översikt**, **Omdömen** och **Saknade ärenden**. Den tar med alla sparade rader, även när webbvyn visar ett urval.

Svaren sparas i webbläsaren på terminalen, med ett lokalt ID för att skilja exporter från olika terminaler. Filen innehåller datum i svensk tid, ärende, vägval, resultat, betyg, kommentar, språk och om kunden började via QR eller manuellt. Tidigare omdömen från samma profil hämtas också; de har inte information om kunden fick hjälp. Svaren skickas inte från terminalen. En annan dator eller webbläsarprofil visar sin egen lista. Använd en beständig terminalprofil och exportera före eventuella återställningar; gästläge, privat läge och rensad webbplatsdata kan ta bort svaren.

Personallänken är avsedd för personal som har tillgång till terminalprofilen. Den ger ingen separat inloggning. Använd en låst terminal för kundvyn och förvara exporter där ni hanterar pilotens svar. Kommentarsfälten ber bara om feedback om guiden eller en ärendetyp, och stoppar vanliga mönster för e-postadresser och långa nummer.

## QR, illustrationer och uppläsning

- Nedladdningskoden på startsidan leder till Swedbanks appsida. Butikskoderna i guiderna går direkt till App Store eller Google Play.
- Fyra unika QR-genvägar finns för BankID, kort, överföringsgränser och mötesförfrågan. Koderna stämmer med pilotens QR-underlag. Genvägen hoppar vidare i terminalguiden först när kunden bekräftar att den förväntade vyn öppnats. Hela översikten är kvar. Betalning, överföring och kontoutdrag använder de manuella vägarna.
- Alla appvyer på terminalen är statiska illustrationer utan kunduppgifter. En orange ram markerar det aktuella valet eller gruppen med uppgifter. Steg utan ett bekräftat knappnamn leder kunden med text. Mötesförfrågans första manuella menyval finns inte i underlaget: guiden visar hur kunden kan be personal om hjälp eller gå via telefon.
- Uppläsning aktiveras med **Läs upp guiden**. Påföljande steg läses upp automatiskt med en röst som finns i webbläsaren eller på enheten. Kontrollera röst och ljud på terminalen, särskilt vid språkbyte.
- De ritade animationerna visar telefonen, var QR-koden hamnar i kameran och var länken visas. De loopar och följer enhetens inställning för minskad rörelse.
- Språk: svenska, engelska, arabiska, somaliska, persiska och spanska. De svenska menytexterna i illustrationerna är en referens. Bankappen kan visa andra formuleringar.

## Vid nästa uppdatering

`content.js` innehåller ärenden, vägval, steg och QR-mål. `guide-copy.js` och `i18n.js` innehåller översättningar. `visuals.js` ritar appillustrationerna och animationernas delar. `pilot-log.js` hanterar svar och skapar Excel-filen. Inga originalskärmbilder, foton av terminalen eller interna PowerPoint-filer används på webbplatsen.

Färger och textnivåer följer det bifogade varumärkesunderlaget: orange rubriker, Bark för brödtext och ljusa färgytor. Roboto levereras lokalt med OFL-licensen. Swedbank Headline används om typsnittet är installerat på terminalen; de inbäddade Swedbank-fonterna från PowerPoint distribueras inte.

Det är en pilot. Jämför berörda appvyer med versionen på kontoret och provskanna genvägarna efter eventuell inloggning på iPhone och Android innan kundtest. QR-kodens adress kan kontrolleras utan att verifiera vilken vy telefonen öppnar. GitHub Pages är en publik webbplats; `noindex` är inget åtkomstskydd.

### Underlag för guiderna

- [Skaffa BankID första gången](https://www.swedbank.se/privat/digitala-tjanster/mobilt-bankid/skaffa-bankid-i-telefonen-for-forsta-gangen.html) och [ny mobil](https://www.swedbank.se/privat/digitala-tjanster/ny-mobil.html).
- [Anslut Swish](https://www.swedbank.se/privat/betala-och-overfora/swish).
- [Betala en räkning i appen](https://www.swedbank.se/privat/betala-och-overfora/betala-rakningar-och-fakturor/internetbetalning.html).
- [Överföringar och beloppsgränser](https://www.swedbank.se/privat/betala-och-overfora/overforingar.html).
- [Konton och kontoutdrag](https://www.swedbank.se/privat/betala-och-overfora/konton.html) och appvyerna för formuläret Beställ dokument i pilotens underlag.
- [Spärra ett kort](https://www.swedbank.se/privat/kort/sparra-kort.html) och [stäng ett kort tillfälligt](https://www.swedbank.se/privat/kort/stang-ditt-kort-tillfalligt.html).
- [Boka rådgivning](https://www.swedbank.se/om-oss/kontakta-oss/ekonomisk-radgivning.html).

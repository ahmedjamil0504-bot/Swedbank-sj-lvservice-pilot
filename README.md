# Swedbank självservice – pilot

Statisk webbplats för en självserviceterminal. Kunden övar på stora, tydligt markerade illustrationer och utför ärendet på sin egen telefon. Illustrationerna efterliknar Swedbank Privat men är inte skärmbilder eller en fungerande bankapp. Inga kontonummer, namn, kortnummer eller andra personuppgifter finns i illustrationerna.

## Starta och uppdatera

Öppna `index.html` i webbläsaren eller lägg alla filer i samma mapp på en webbserver. Redigera ärenden, steg, menytexter och genvägar i `content.js`. Översättningar finns i `i18n.js`. Färger och illustrationernas utseende finns i `styles.css`. `app.js` hanterar flödet, `qrcode.js` genererar QR-koder lokalt utan extern tjänst.

## Åtta ärenden

1. Skaffa Mobilt BankID
2. Skaffa Swish
3. Betala en räkning
4. Göra en överföring
5. Beställ kontoutdrag
6. Spärra och ersätt bankkort
7. Ändra beloppsgräns för överföringar
8. Skicka mötesförfrågan

Varje ärende visar alla steg i guidens nederkant. Genvägar visas bara där en möjlig länk finns: BankID, Kort, Säkerhet för överföringar och Mötesförfrågan. Efter skanning kan kunden gå direkt till det steg där länken är tänkt att landa, men kan alltid gå tillbaka och se hela den manuella vägen. Betalning, överföring och kontoutdrag använder inte de länkar som tidigare inte fungerade. Swish saknar specifik genväg. **Ingen appdjuplänk är härmed verifierad i produktion.** Kontrollera varje QR på iPhone och Android efter inloggning innan piloten ställs ut.

## Skärmar, språk och animationer

Skärmarna är HTML-illustrationer med en markerad knapp för varje steg. Inga originalskärmbilder eller privata uppgifter läggs i repo eller ZIP. Animerade instruktioner för QR-skanning och val i appen spelas direkt i webbläsaren; de kan pausas och följer inställningen för reducerad rörelse. Guiden har text på svenska, engelska, arabiska, somaliska, persiska och spanska. Knappnamnen i telefonillustrationen förblir på svenska för att matcha appens svenska menyer. Översättningarna ska granskas av banken och språkgranskare före kunddrift. Uppläsning av det aktuella steget använder webbläsarens talsyntes när den finns.

## Öppna frågor före kunddrift

- Appteamet behöver bekräfta de fyra genvägarna och deras landningsvyer, samt vilka alternativ som visas efter inloggning.
- För mötesförfrågan visar underlaget första formulärvyn men ingen bekräftad manuell menyväg eller full fortsättning. Guiden anger därför att kunden ska be en medarbetare visa vägen om länken inte fungerar.
- BankID kan kräva olika identifieringssätt. Guiden visar ett exempel med svensk ID-handling och berättar att andra alternativ kan förekomma.
- Bankkort är avgränsat till bankkort, eftersom kreditkort kan kräva spärr via telefon.
- Betalnings- och överföringsvyerna är vägledande illustrationer baserade på Swedbanks dokumenterade flöden; jämför med appversionen som används på kontoret.
- Kontoutdraget i Eriks material beställs via Du → Beställ dokument → Kontoutdrag och levereras till Meddelanden enligt tiden i appen.

## Hjälp och feedback

”Be om hjälp” tänder en stor signal på terminalen, men skickar ingen notifiering till personalens telefon. Kunden kan markera att ärendet blev löst, ge stjärnor och skriva en kort kommentar. Feedback sparas bara lokalt i terminalens webbläsare. Öppna `?admin=1` på samma terminal för att ladda ned CSV; denna vy har ingen inloggning och ska inte användas som central bankanalys. Uppmana kunder att inte skriva personuppgifter.

## Källor att kontrollera vid uppdatering

- https://www.swedbank.se/privat/digitala-tjanster/vara-appar.html
- https://www.swedbank.se/privat/betala-och-overfora/overforingar.html
- https://www.swedbank.se/privat/betala-och-overfora/betala-rakningar-och-fakturor/internetbetalning.html
- https://www.swedbank.se/privat/kort/sparra-kort.html
- https://www.swedbank.se/privat/digitala-tjanster/mobilt-bankid/skaffa-mobilt-bankid-med-digital-id-kontroll.html
- https://design.swedbankpay.com/v/3.4.2/docs/core/color/

Swedbank Pay-designguidens öppna färger ger vägledning för prototypen. Swedbanks interna varumärkesguide och godkännande av användning av logotyp behöver kontrolleras av banken innan kunddrift.

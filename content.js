/* Redigera ärenden och genvägar här. Skärmarna är illustrationer, inte appens kod. */
window.PILOT_CONTENT = {
  appUrl: 'https://www.swedbank.se/privat/digitala-tjanster/vara-appar.html',
  iosUrl: 'https://apps.apple.com/se/app/swedbank-privat/id344161302',
  androidUrl: 'https://play.google.com/store/apps/details?id=se.swedbank.mobil',
  topics: [
    {
      id:'bankid', icon:'✦', title:'Skaffa Mobilt BankID', short:'Beställ BankID på din egen telefon.',
      preparation:'Du behöver Swedbank Privat och BankID säkerhetsapp. För ID-kontroll behövs svenskt pass eller nationellt ID-kort, inte körkort.',
      shortcut:{url:'https://swed-priv.swedbank.se/app/ib/deeplink/order-mbid?app=swed-priv', landing:2},
      steps:[
        {title:'Öppna Swedbank Privat', action:'tap', target:'Fler alternativ och cookies', screen:'bankLogin', hint:'Stanna på sidan före inloggning. Du behöver inte logga in med ett BankID som du ännu inte har.'},
        {title:'Välj beställning', action:'tap', target:'Beställ nytt Mobilt BankID', screen:'bankOptions', hint:'Detta val finns under Fler alternativ och cookies.'},
        {title:'Välj hur du identifierar dig', action:'choose', target:'Med ID-handling', screen:'bankMethod', hint:'Det kan också finnas alternativ för befintligt BankID eller säkerhetsdosa. Välj det du kan använda.'},
        {title:'Välj ID-handling', action:'choose', target:'Svenskt pass', screen:'idDocument', hint:'Välj nationellt ID-kort i stället om det är den handling du har.'},
        {title:'Följ ID-kontrollen', action:'follow', target:'Starta', screen:'idScan', hint:'BankID-appen visar hur du fotograferar och blippar handlingen. Gör allt på din egen telefon.'},
        {title:'Läs och godkänn', action:'review', target:'Skriv under', screen:'bankApprove', hint:'Läs vad du godkänner och skriv bara in säkerhetskoden på din telefon.'}
      ]
    },
    {
      id:'swish', icon:'↗', title:'Skaffa Swish', short:'Anslut ditt mobilnummer och konto.',
      preparation:'Installera Swish betalningar. För att skicka pengar behöver du också Mobilt BankID på din telefon.',
      steps:[
        {title:'Skaffa Swish-appen', action:'tap', target:'Swish betalningar', screen:'store', hint:'Ladda ned appen från App Store eller Google Play.'},
        {title:'Öppna Swish i bankappen', action:'tap', target:'Swish', screen:'you', hint:'Logga in i Swedbank Privat och välj Du längst ned.'},
        {title:'Starta anslutningen', action:'tap', target:'Fortsätt', screen:'swishIntro', hint:'Läs informationen innan du fortsätter.'},
        {title:'Bekräfta ditt nummer', action:'fill', target:'Mobilnummer och SMS-kod', screen:'swishPhone', hint:'Ange ditt eget nummer. Fyll i verifieringskoden från SMS enbart i bankappen.'},
        {title:'Välj konto', action:'choose', target:'Välj konto', screen:'swishAccount', hint:'Välj om du vill skicka och ta emot pengar, eller bara ta emot.'},
        {title:'Läs och skriv under', action:'review', target:'Skriv under', screen:'swishTerms', hint:'Kontrollera nummer, konto och villkor innan du godkänner.'}
      ]
    },
    {
      id:'rakning', icon:'▤', title:'Betala en räkning', short:'Betala till bankgiro eller plusgiro.',
      preparation:'Ha räkningen framför dig. Skriv endast uppgifterna på din egen telefon, aldrig på terminalen.',
      steps:[
        {title:'Öppna betalningar', action:'tap', target:'Betala och överföra', screen:'start', hint:'Logga in i Swedbank Privat.'},
        {title:'Starta en betalning', action:'tap', target:'Ny betalning eller överföring', screen:'payments', hint:'Välj inte Autogiro. Det är ett annat ärende.'},
        {title:'Välj ditt konto', action:'choose', target:'Välj konto', screen:'fromAccount', hint:'Välj kontot som pengarna ska dras från.'},
        {title:'Välj mottagare', action:'choose', target:'Välj mottagare', screen:'recipient', hint:'Sök mottagaren. Om den saknas, tryck på + och lägg till rätt bankgiro eller plusgiro.'},
        {title:'Fyll i räkningen', action:'fill', target:'Belopp · datum · OCR', screen:'billForm', hint:'Skriv belopp, betalningsdatum och OCR-nummer eller meddelande från fakturan.'},
        {title:'Kontrollera och godkänn', action:'review', target:'Lägg till och Godkänn', screen:'billReview', hint:'Jämför uppgifterna med fakturan. Godkänn först när allt stämmer.'}
      ]
    },
    {
      id:'overforing', icon:'⇄', title:'Göra en överföring', short:'För över pengar till ett konto.',
      preparation:'Ha mottagarens clearingnummer och kontonummer till hands. Kontrollera numret noga på din telefon.',
      steps:[
        {title:'Öppna betalningar', action:'tap', target:'Betala och överföra', screen:'start', hint:'Logga in i Swedbank Privat.'},
        {title:'Starta en överföring', action:'tap', target:'Ny betalning eller överföring', screen:'payments', hint:'Samma meny används för betalningar och överföringar.'},
        {title:'Välj från-konto', action:'choose', target:'Välj konto', screen:'fromAccount', hint:'Detta konto ska pengarna dras från.'},
        {title:'Välj mottagare', action:'choose', target:'Välj mottagare', screen:'recipient', hint:'Välj en sparad mottagare. För en ny: tryck på + och välj Bankkonto.'},
        {title:'Fyll i överföringen', action:'fill', target:'Belopp · datum', screen:'transferForm', hint:'Ange belopp, datum och eventuellt meddelande. Vid ny mottagare fyller du även i clearing- och kontonummer.'},
        {title:'Kontrollera och godkänn', action:'review', target:'Lägg till och Godkänn', screen:'transferReview', hint:'Stäm av mottagare och belopp innan du godkänner.'}
      ]
    },
    {
      id:'konto', icon:'▧', title:'Beställ kontoutdrag', short:'Välj konto och datum för utdraget.',
      preparation:'Beställningen skickar ett kontoutdrag till Meddelanden enligt den leveranstid som appen visar.',
      steps:[
        {title:'Öppna Du', action:'tap', target:'Du', screen:'start', hint:'Logga in och tryck på Du i menyn längst ned.'},
        {title:'Välj Beställ dokument', action:'tap', target:'Beställ dokument', screen:'you', hint:'Välj tjänsten under rubriken Tjänster.'},
        {title:'Välj Kontoutdrag', action:'tap', target:'Kontoutdrag', screen:'documents', hint:'Välj just Kontoutdrag, inte ett annat dokument.'},
        {title:'Välj konto och datum', action:'fill', target:'Konto · startdatum · slutdatum', screen:'statementForm', hint:'Välj rätt konto och den period som utdraget ska gälla. Tryck sedan Nästa.'},
        {title:'Granska och skicka', action:'review', target:'Skicka', screen:'statementReview', hint:'Kontrollera konto och datum innan du skickar förfrågan.'},
        {title:'Se bekräftelsen', action:'wait', target:'Förfrågan skickad', screen:'statementDone', hint:'Du får besked via Meddelanden. Skicka inte samma förfrågan igen.'}
      ]
    },
    {
      id:'kort', icon:'▣', title:'Spärra och ersätt bankkort', short:'Spärra ett förlorat eller trasigt bankkort.',
      preparation:'Gäller bankkort. Ett stulet eller förlorat kort ska spärras direkt. Kreditkort spärras via telefon.',
      shortcut:{url:'https://swed-priv.swedbank.se/app/ib/kort', landing:1},
      steps:[
        {title:'Öppna Kort', action:'tap', target:'Kort', screen:'start', hint:'Logga in i appen och välj Kort på startsidan.'},
        {title:'Välj rätt bankkort', action:'choose', target:'Bankkort Mastercard', screen:'cards', hint:'Bläddra mellan korten om du har flera. Välj ett bankkort, inte ett kreditkort.'},
        {title:'Spärra och ersätt', action:'tap', target:'Spärra och ersätt kort', screen:'cardDetails', hint:'Om du först ser Spärra kort eller stäng tillfälligt: öppna det och välj sedan Spärra och ersätt kort.'},
        {title:'Läs och bekräfta', action:'review', target:'Bekräfta', screen:'cardReview', hint:'Följ appens anvisningar. En tillfällig stängning är inte samma sak som en spärr.'},
        {title:'Kontrollera resultatet', action:'wait', target:'Bekräftelse', screen:'cardDone', hint:'Om appen inte bekräftar spärr och beställning: be personal hjälpa dig.'}
      ]
    },
    {
      id:'grans', icon:'◇', title:'Ändra beloppsgräns', short:'Hantera gräns för överföringar.',
      preparation:'Detta gäller överföringar, inte Swish. En högre gräns kan börja gälla efter en väntetid.',
      shortcut:{url:'https://swed-priv.swedbank.se/app/ib/ovriga-tjanster/sakerhet/overforingar', landing:1},
      steps:[
        {title:'Öppna Säkerhet', action:'tap', target:'Säkerhet', screen:'you', hint:'Logga in i appen, tryck på Du och välj Säkerhet.'},
        {title:'Välj beloppsgräns', action:'choose', target:'Beloppsgräns för överföringar', screen:'security', hint:'Välj daglig gräns eller Tillfällig beloppsgräns för en större enstaka överföring.'},
        {title:'Välj belopp', action:'choose', target:'Välj belopp', screen:'limitAmount', hint:'Välj inte högre gräns än du behöver. Vid tillfällig gräns väljer du också datum.'},
        {title:'Gör eventuell ID-kontroll', action:'follow', target:'Fortsätt', screen:'limitIdentity', hint:'Appen kan kräva säkerhetskontroll. Följ då instruktionerna på din egen telefon.'},
        {title:'Se när gränsen gäller', action:'wait', target:'Bekräftelse', screen:'limitDone', hint:'Kontrollera i appen när ändringen börjar gälla; det kan vara en väntetid.'}
      ]
    },
    {
      id:'mote', icon:'◷', title:'Skicka mötesförfrågan', short:'Beskriv vad du vill få rådgivning om.',
      preparation:'Detta är en förfrågan. En bekräftad mötestid kan komma senare.',
      shortcut:{url:'https://swed-priv.swedbank.se/app/ib/service-forfragan/blanketter/GENERAL/APPOINTMENT_ADVISORY', landing:1},
      steps:[
        {title:'Öppna Rådgivningsmöte', action:'find', target:'Rådgivningsmöte', screen:'meetingEntry', hint:'Om formuläret inte öppnas: be en medarbetare hjälpa dig hitta rätt i appen.'},
        {title:'Välj ämne', action:'choose', target:'Välj ämne', screen:'meetingForm', hint:'På sidan Mötesuppgifter väljer du vad du vill diskutera.'},
        {title:'Fyll i det appen frågar efter', action:'fill', target:'Nästa', screen:'meetingNext', hint:'Skriv bara uppgifter som banken ber om på din egen telefon.'},
        {title:'Granska och skicka', action:'review', target:'Skicka', screen:'meetingReview', hint:'Kontrollera innehållet innan du skickar förfrågan.'},
        {title:'Invänta svar', action:'wait', target:'Förfrågan skickad', screen:'meetingDone', hint:'En skickad förfrågan betyder inte att mötestiden är bokad.'}
      ]
    }
  ]
};

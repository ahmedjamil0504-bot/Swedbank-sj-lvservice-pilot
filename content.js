/* Redigera svenska instruktioner, appillustrationer och vägval här.
   Varje väg är en lista med steg-ID:n. En genväg pekar på ett steg-ID, aldrig ett radnummer. */
(() => {
  const stores = {
    bank: {name:'Swedbank Privat', web:'https://www.swedbank.se/privat/digitala-tjanster/vara-appar.html', ios:'https://apps.apple.com/se/app/swedbank-privat/id344161302', android:'https://play.google.com/store/apps/details?id=se.swedbank.mobil'},
    bankid: {name:'BankID säkerhetsapp', ios:'https://apps.apple.com/se/app/bankid-s%C3%A4kerhetsapp/id433151512', android:'https://play.google.com/store/apps/details?id=com.bankid.bus'},
    swish: {name:'Swish betalningar', ios:'https://apps.apple.com/se/app/swish-betalningar/id563204724', android:'https://play.google.com/store/apps/details?id=se.bankgirot.swish'}
  };
  const links = {
    bankid:'https://swed-priv.swedbank.se/app/ib/deeplink/order-mbid?app=swed-priv',
    card:'https://swed-priv.swedbank.se/app/ib/kort',
    limit:'https://swed-priv.swedbank.se/app/ib/ovriga-tjanster/sakerhet/overforingar',
    meeting:'https://swed-priv.swedbank.se/app/ib/service-forfragan/blanketter/GENERAL/APPOINTMENT_ADVISORY',
    advice:'https://www.swedbank.se/om-oss/kontakta-oss/ekonomisk-radgivning.html',
    block:'https://www.swedbank.se/privat/kort/sparra-kort.html'
  };

  const steps = {};
  const mark = (screen, target) => ({screen, target});
  const define = (id, title, text, illustration, extra={}) => steps[id] = {id, title, text, illustration, ...extra};
  const screens = {
    login: {heading:'Swedbank Privat', kind:'login', rows:[['Logga in','button'],['Fler alternativ och cookies','link']]},
    options: {heading:'Fler alternativ och cookies', rows:['Ändra inloggningssätt','Beställ nytt Mobilt BankID']},
    bankMethod: {heading:'Beställ nytt Mobilt BankID', subtitle:'Hur vill du beställa?', rows:['Med befintligt Mobilt BankID','Med säkerhetsdosa','Med ID-handling']},
    identity: {heading:'BankID', subtitle:'Välj ID-handling', rows:['Svenskt pass','Nationellt ID-kort']},
    identityInfo: {heading:'BankID', kind:'notice', symbol:'shield', rows:[]},
    bankTerms: {heading:'Beställ nytt Mobilt BankID', kind:'notice', symbol:'document', rows:[['Godkänn villkoren','label']]},
    bankDevice: {heading:'Hämta BankID', rows:['Samma enhet','Annan enhet']},
    bankScan: {heading:'BankID', rows:[['Skanna QR-kod','button']]},
    bankEnd: {heading:'Mobilt BankID', kind:'notice', symbol:'shield', rows:[]},
    start: {heading:'Start', kind:'home', tabs:true, rows:[['Tillgängligt belopp','label'],'Betala och överföra','Konton','Kort']},
    profile: {heading:'Du', tabs:true, rows:['Meddelanden','Säkerhet',['Tjänster','group'],'Swish','Beställ dokument']},
    swishStart: {heading:'Swish', tabs:true, rows:[['Beställ Swish','button']]},
    swishNewNumber: {heading:'Swish', tabs:true, rows:['Anslut nytt nummer']},
    swishInfo: {heading:'Anslut till Swish', rows:[['Information om Swish','label'],['Fortsätt','button']]},
    swishPhone: {heading:'Lägg till mobilnummer', rows:[['Mobilnummer','field'],['Skicka verifieringskod','button']]},
    swishCode: {heading:'Anslut till Swish', rows:[['Verifieringskod från SMS','field'],['Fortsätt','button']]},
    swishAccount: {heading:'Konto och inställning', rows:['Välj konto','Välj inställning',['Fortsätt','button']]},
    swishMode: {heading:'Välj inställning', rows:['Ta emot och skicka pengar','Endast ta emot betalningar']},
    swishTerms: {heading:'Granska och skriv under', rows:[['Verifierat mobilnummer','label'],['Valt konto och inställning','label'],['Godkänn avtal och villkor','check'],['Fortsätt','button']]},
    swishActivate: {heading:'Swish betalningar', kind:'notice', symbol:'phone', rows:[]},
    pay: {heading:'Betala och överföra', tabs:true, rows:['Ny betalning eller överföring','Mottagare']},
    from: {heading:'Ny betalning eller överföring', rows:['Välj konto']},
    to: {heading:'Välj mottagare', utility:'plus', rows:[['Sök alla mottagare','field'],'Exempel: sparad mottagare','Exempel: eget konto']},
    billTo: {heading:'Ny mottagare', rows:[['Bankgiro eller plusgiro','field']]},
    transferType: {heading:'Typ av mottagare', rows:['Bankkonto']},
    transferTo: {heading:'Ny mottagare', rows:[['Clearingnummer och kontonummer','field']]},
    billForm: {heading:'Ny betalning', rows:[['Belopp','field'],['Betalningsdatum','field'],['OCR eller meddelande','field'],['Lägg till','button']]},
    billApprove: {heading:'Betalning', rows:[['Mottagare, belopp och datum','label'],['Godkänn','button']]},
    transferForm: {heading:'Ny överföring', rows:[['Belopp','field'],['Datum','field'],['Meddelande (frivilligt)','field'],['Lägg till och Godkänn','button']]},
    paymentDone: {heading:'Betala och överföra', kind:'notice', symbol:'check', rows:[]},
    documents: {heading:'Beställ dokument', tabs:true, rows:['Kontoutdrag']},
    statement: {heading:'Kontoutdrag', subtitle:'Välj konto', rows:[['Konto','field'],['Startdatum','field'],['Slutdatum','field'],['Nästa','button']]},
    statementSend: {heading:'Kontoutdrag', subtitle:'Granska och skicka in', rows:[['Konto och datum','label'],['Skicka','button']]},
    statementDone: {heading:'Kontoutdrag', kind:'notice', symbol:'check', rows:[['Förfrågan skickad','label']]},
    accounts: {heading:'Konton', rows:['Exempel: Privatkonto']},
    accountActivity: {heading:'Kontohändelser', rows:[['Datum eller period','field']]},
    chat: {heading:'Chatta med oss', rows:[['Beställ kontoutdrag','field']]},
    cards: {heading:'Kort', kind:'cards', tabs:true, rows:[['Bankkort Mastercard','label']]},
    card: {heading:'Kort', kind:'cards', tabs:true, rows:['Spärra kort eller stäng tillfälligt']},
    cardActions: {heading:'Hantera kort', rows:['Spärra och ersätt kort','Stäng kortet tillfälligt']},
    cardDone: {heading:'Kort', kind:'notice', symbol:'card', rows:[]},
    security: {heading:'Säkerhet', tabs:true, rows:[['Beloppsgräns för överföringar','group'],'Beloppsgräns','Tillfällig beloppsgräns',['Beloppsgränser för Swish','group'],'Swish']},
    daily: {heading:'Ändra beloppsgräns', rows:['Belopp']},
    temporary: {heading:'Välj tillfällig beloppsgräns', rows:[['Belopp','field'],['Datum','field'],['Godkänn','button']]},
    securityDone: {heading:'Beloppsgräns', kind:'notice', symbol:'shield', rows:[]},
    meeting: {heading:'Rådgivningsmöte', subtitle:'Mötesuppgifter', rows:['Välj ämne']},
    meetingDone: {heading:'Rådgivningsmöte', kind:'notice', symbol:'document', rows:[]},
    help: {heading:'Hjälp', kind:'notice', symbol:'help', rows:[]}
  };

  // Inloggning och BankID. Namnen nedan är menyval; dialogerna på telefonen kan variera.
  define('login','Logga in i Swedbank Privat','Öppna bankappen i din mobil och logga in på det sätt du brukar.', mark('login','Logga in'));
  define('bankApps','Ha apparna på mobilen','Du behöver Swedbank Privat och BankID säkerhetsapp. Skanna bara en nedladdningskod om du saknar den appen.',null,{stores:['bank','bankid']});
  define('bankOptions','Öppna fler alternativ','På inloggningssidan i Swedbank Privat, tryck på Fler alternativ och cookies. I vissa versioner heter valet Ändra inloggningssätt.',mark('login','Fler alternativ och cookies'));
  define('bankOldOptions','Använd den gamla mobilen','Öppna Swedbank Privat på mobilen där ditt gamla BankID fungerar. Tryck på Fler alternativ och cookies på inloggningssidan.',mark('login','Fler alternativ och cookies'));
  define('bankOrder','Starta BankID-beställningen','Välj Beställ nytt Mobilt BankID.',mark('options','Beställ nytt Mobilt BankID'));
  define('bankIDdoc','Välj din ID-handling','Välj beställning med ID-handling. Du behöver ett giltigt svenskt pass eller nationellt ID-kort. Körkort fungerar inte här.',mark('bankMethod','Med ID-handling'));
  define('bankIDtype','Välj pass eller nationellt ID-kort','I BankID-appen väljer du den ID-handling du har framför dig.',mark('identity',['Svenskt pass','Nationellt ID-kort']));
  define('bankIDphoto','Fotografera ID-handlingen','Lägg den plant i bra ljus. Följ anvisningen i BankID-appen för att fotografera den.',mark('identityInfo',null));
  define('bankIDchip','Håll mobilen mot ID-handlingen','BankID visar var du ska hålla mobilen för att läsa chipet. Håll mobilen stilla tills appen säger att det är klart.',mark('identityInfo',null));
  define('bankIDface','Bekräfta ditt ansikte','När BankID ber om det, rikta kameran mot ditt ansikte och följ anvisningen på mobilen.',mark('identityInfo',null));
  define('bankToken','Identifiera dig med dosan','Välj Med säkerhetsdosa och följ anvisningarna. Om appen också ber om digital ID-kontroll, följ den på din mobil.',mark('bankMethod','Med säkerhetsdosa'));
  define('bankExisting','Identifiera dig med ditt BankID','Välj att använda ditt befintliga BankID. Läs vad BankID visar innan du godkänner.',mark('bankMethod','Med befintligt Mobilt BankID'));
  define('bankTerms','Läs och godkänn villkoren','Godkänn beställningen på din mobil och följ ordningen som visas där.',mark('bankTerms','Godkänn villkoren'));
  define('bankSame','Välj samma enhet','När appen frågar var BankID ska hämtas väljer du Samma enhet, eftersom du beställer på mobilen som ska få BankID.',mark('bankDevice','Samma enhet'));
  define('bankOther','Välj annan enhet','När den gamla mobilen frågar var BankID ska hämtas väljer du Annan enhet.',mark('bankDevice','Annan enhet'));
  define('bankScan','Skanna med BankID på den nya mobilen','Öppna BankID-appen i den nya mobilen och välj Skanna QR-kod. Skanna koden på din gamla mobil.',mark('bankScan','Skanna QR-kod'));
  define('bankActivate','Slutför aktiveringen','Följ BankID-appens anvisningar tills BankID är klart på den mobil där du vill använda det.',mark('bankEnd',null));

  // Swish
  define('swishInstall','Ha Swish på mobilen','Skaffa Swish betalningar om du saknar appen. Ha också Mobilt BankID på samma mobil om du vill kunna skicka pengar.',null,{stores:['swish']});
  define('you','Öppna Du','Tryck på Du i menyn längst ned i bankappen.',mark('start','Du'));
  define('swishMenu','Öppna Swish','Välj Swish under Du.',mark('profile','Swish'));
  define('swishOrder','Starta anslutningen','Välj Beställ Swish. Om vyn Anslut till Swish redan har öppnats, gå vidare där.',mark('swishStart','Beställ Swish'));
  define('swishContinue','Läs om tjänsten','Läs informationen i vyn Anslut till Swish och tryck på Fortsätt om det visas.',mark('swishInfo','Fortsätt'));
  define('swishNumber','Ange mobilnumret','Skriv numret du vill ansluta i din egen mobil. Tryck på Skicka verifieringskod.',mark('swishPhone','Skicka verifieringskod'));
  define('swishSMS','Bekräfta numret','Hämta koden från SMS:et. Fyll i den i bankappen och tryck på Fortsätt.',mark('swishCode','Verifieringskod från SMS'));
  define('swishAccount','Välj konto','Tryck på Välj konto. Välj kontot som du vill koppla till Swish.',mark('swishAccount','Välj konto'));
  define('swishMode','Välj vad du vill kunna göra','Välj att både skicka och ta emot pengar, eller att bara ta emot. Fortsätt sedan.',mark('swishMode',['Ta emot och skicka pengar','Endast ta emot betalningar']));
  define('swishTerms','Läs villkoren','Granska numret och kontot. Läs villkoren, markera att du godkänner dem och gå vidare enligt appen.',mark('swishTerms','Godkänn avtal och villkor'));
  define('swishSign','Godkänn anslutningen','Godkänn med Mobilt BankID eller säkerhetsdosa. Kontrollera att anslutningen har blivit klar.',mark('swishActivate',null));
  define('swishActivate','Aktivera Swish i Swish-appen','Om du ska kunna skicka pengar, öppna Swish betalningar på mobilen och följ stegen för aktivering med Mobilt BankID.',mark('swishActivate',null));
  define('swishSame','Aktivera på din nya mobil','När samma nummer redan är anslutet: öppna Swish på den nya mobilen och godkänn aktiveringen med Mobilt BankID där.',mark('swishActivate',null));

  // Betalning och överföring: separat registrering och godkännande.
  define('payMenu','Öppna betalningar och överföringar','Välj Betala och överföra på startsidan.',mark('start','Betala och överföra'));
  define('payNew','Starta ett nytt ärende','Tryck på Ny betalning eller överföring.',mark('pay','Ny betalning eller överföring'));
  define('payFrom','Välj kontot pengarna ska tas från','Välj det konto du vill använda för betalningen eller överföringen.',mark('from','Välj konto'));
  define('payRecipient','Välj mottagaren i listan','Sök efter mottagaren om det behövs. Kontrollera att namnet och numret stämmer med dina uppgifter.',mark('to','Exempel: sparad mottagare'));
  define('ownRecipient','Välj ditt andra konto','Välj det av dina egna konton som ska ta emot pengarna.',mark('to','Exempel: eget konto'));
  define('payAddPerson','Lägg till en ny mottagare','Tryck på plustecknet uppe till höger i mottagarlistan.',mark('to','+'));
  define('billRecipient','Ange girot på räkningen','Välj bankgiro eller plusgiro enligt räkningen och fyll i mottagarens nummer. Kontrollera att det stämmer.',mark('billTo','Bankgiro eller plusgiro'));
  define('transferType','Välj bankkonto','Välj Bankkonto som typ av mottagare.',mark('transferType','Bankkonto'));
  define('transferRecipient','Ange mottagarens konto','Fyll i clearingnummer och kontonummer på din egen mobil. Kontrollera båda innan du fortsätter.',mark('transferTo','Clearingnummer och kontonummer'));
  define('billFields','Fyll i räkningens uppgifter','Ange belopp, betalningsdatum och OCR-numret från räkningen. Använd meddelande om räkningen säger det i stället.',mark('billForm',['Belopp','Betalningsdatum','OCR eller meddelande']));
  define('billAdd','Lägg till betalningen','Kontrollera att uppgifterna stämmer med räkningen. Tryck sedan på Lägg till.',mark('billForm','Lägg till'));
  define('recipientSign','Bekräfta den nya mottagaren','Om appen ber om det, signera registreringen av den nya mottagaren. Läs vad du godkänner.',mark('paymentDone',null));
  define('billSign','Godkänn betalningen','Tryck på Godkänn. Läs mottagare, belopp och datum innan du signerar på din mobil.',mark('billApprove','Godkänn'));
  define('billDone','Kontrollera att betalningen finns','Se till att räkningen är registrerad i appen. En betalning med ett senare datum ska visas som kommande.',mark('paymentDone',null));
  define('transferFields','Fyll i belopp och datum','Skriv beloppet och välj datum. Du kan också skriva ett meddelande till mottagaren.',mark('transferForm',['Belopp','Datum']));
  define('transferSign','Lägg till och godkänn överföringen','Kontrollera mottagare, belopp och datum. Välj Lägg till och Godkänn och följ appens anvisning om godkännande.',mark('transferForm','Lägg till och Godkänn'));
  define('transferDone','Se att överföringen registrerats','Kontrollera bekräftelsen eller se efter om överföringen finns under dina betalningar och överföringar.',mark('paymentDone',null));

  // Dokument. Formulärvyerna är jämförda med underlaget från piloten.
  define('accountMenu','Öppna dina konton','Gå till Konto eller Konton på appens startsida.',mark('start','Konton'));
  define('accountSelect','Välj ditt konto','Välj kontot du vill se händelser för.',mark('accounts','Exempel: Privatkonto'));
  define('accountDates','Titta på rätt period','På kontot ser du kontohändelser. Välj datum eller period om du vill titta på en viss tid.',mark('accountActivity','Datum eller period'));
  define('documentMenu','Öppna Beställ dokument','Leta under Tjänster i menyn Du.',mark('profile','Beställ dokument'));
  define('documentType','Välj Kontoutdrag','Välj dokumenttypen Kontoutdrag.',mark('documents','Kontoutdrag'));
  define('statementAccount','Välj konto för utdraget','Tryck på Konto och välj det konto som utdraget ska gälla.',mark('statement','Konto'));
  define('statementDate','Välj datumen','Ange startdatum och slutdatum för perioden. Tryck på Nästa.',mark('statement',['Startdatum','Slutdatum']));
  define('statementSend','Granska och skicka','Kontrollera kontot och båda datumen. Skicka in förfrågan när det stämmer.',mark('statementSend','Skicka'));
  define('statementDone','Se att förfrågan är skickad','Leta efter bekräftelsen. Utdraget kommer under Meddelanden inom tiden appen visar.',mark('statementDone','Förfrågan skickad'));
  define('chatOpen','Öppna chatten','Gå till Hjälp i bankappen. Välj Chatta med oss om det visas.',mark('start','Hjälp'));
  define('chatAsk','Be om ett äldre kontoutdrag','Skriv Beställ kontoutdrag i chatten på din mobil och följ anvisningarna.',mark('chat','Beställ kontoutdrag'));

  // Kort
  define('cardMenu','Öppna Kort','Tryck på Kort på appens startsida.',mark('start','Kort'));
  define('cardSelect','Bläddra till rätt kort','Se efter att du har valt just det kort ärendet gäller.',mark('cards','Bankkort Mastercard'));
  define('cardManage','Öppna valen för ditt kort','Tryck på Spärra kort eller stäng tillfälligt.',mark('card','Spärra kort eller stäng tillfälligt'));
  define('cardBlock','Spärra och ersätt ditt bankkort','Välj Spärra och ersätt kort. Följ instruktionerna i appen för att slutföra spärren och beställa ersättningen.',mark('cardActions','Spärra och ersätt kort'));
  define('cardClose','Stäng kortet tillfälligt','Välj Stäng kortet tillfälligt och bekräfta i appen. Du kan öppna det igen när du hittar det.',mark('cardActions','Stäng kortet tillfälligt'));
  define('cardBlockDone','Kontrollera att bankkortet är spärrat','Se att spärren bekräftats. Om du inte kan spärra kortet i appen, be personalen om hjälp direkt.',mark('cardDone',null));
  define('cardCloseDone','Kontrollera att kortet är stängt','Kontrollera statusen på din mobil innan du går vidare.',mark('cardDone',null));
  define('creditCall','Ring Spärrservice direkt','Swedbanks kreditkort spärras på telefon. Ring 08-411 10 11. Spärrservice har öppet dygnet runt.',null,{info:links.block, infoHost:'swedbank.se'});

  // Överföringsgränser (separat från Swish).
  define('limitSecurity','Öppna Säkerhet','Välj Säkerhet i menyn Du. Det är gränsen för överföringar du ska ändra.',mark('profile','Säkerhet'));
  define('limitDaily','Välj Beloppsgräns','Leta under Beloppsgräns för överföringar och tryck på Beloppsgräns.',mark('security','Beloppsgräns'));
  define('limitTemp','Välj Tillfällig beloppsgräns','Tryck på Tillfällig beloppsgräns under överföringar.',mark('security','Tillfällig beloppsgräns'));
  define('limitDailyAmount','Välj belopp per dag','Öppna Belopp och välj den gräns du behöver. Följ appens anvisningar för att godkänna ändringen.',mark('daily','Belopp'));
  define('limitTempFields','Välj belopp och datum','Ange belopp och den dag gränsen ska gälla.',mark('temporary',['Belopp','Datum']));
  define('limitTempSign','Godkänn den tillfälliga gränsen','Kontrollera beloppet och datumet. Tryck på Godkänn och följ den kontroll som appen ber om.',mark('temporary','Godkänn'));
  define('limitDailyDone','Se när gränsen börjar gälla','Kontrollera bekräftelsen på din mobil. En ändrad daglig gräns börjar enligt Swedbank gälla efter fyra timmar.',mark('securityDone',null));
  define('limitTempDone','Se när gränsen börjar gälla','Kontrollera tiden i appen. Om du behöver använda gränsen direkt kan appen erbjuda digital ID-kontroll.',mark('securityDone',null));

  // Mötesförfrågan. Underlaget visar första formulärvyn, inte en säker manuell menyväg.
  define('meetingFind','Hitta formuläret med hjälp','Be en medarbetare visa var Mötesuppgifter finns i din app. Du kan också byta val och boka via telefon.',null,{offPhone:true});
  define('meetingSubject','Välj ämne för mötet','I Mötesuppgifter trycker du på Välj ämne. Välj det du vill få rådgivning om.',mark('meeting','Välj ämne'));
  define('meetingFill','Fyll i och skicka förfrågan','Svara på de frågor formuläret visar på din mobil. Läs igenom dina uppgifter innan du skickar.',mark('meetingDone',null));
  define('meetingWait','Se att förfrågan är inskickad','Banken återkommer om en tid. En inskickad förfrågan betyder inte att ett möte är bokat.',mark('meetingDone',null));
  define('meetingCall','Ring och boka rådgivning','Ring Swedbank på 0771-22 11 22 eller be personalen hjälpa dig att boka en tid. Skanna koden om du vill läsa mer på mobilen.',null,{info:links.advice, infoHost:'swedbank.se'});
  define('bankHelp','Be personalen om hjälp','Om du inte har någon av metoderna kan bankkontoret hjälpa dig. Ha din legitimation till hands.',null,{offPhone:true});
  define('swishNewPrep','Kontrollera det gamla numret','Om det gamla numret fortfarande är anslutet, avsluta den anslutningen i internetbanken först. Be personalen hjälpa dig om du är osäker.',null,{offPhone:true});
  define('swishNewNumber','Anslut det nya numret','Öppna Swish under Du i bankappen. Tryck på Anslut nytt nummer och följ stegen på din mobil.',mark('swishNewNumber','Anslut nytt nummer'));

  const incoming = ['login','payMenu','payNew','payFrom'];
  const cardSteps = ['login','cardMenu','cardSelect','cardManage'];
  const limitSteps = ['login','you','limitSecurity'];
  const bankSteps = ['bankApps','bankOptions','bankOrder'];
  const swishSteps = ['swishInstall','login','you','swishMenu','swishOrder','swishContinue','swishNumber','swishSMS','swishAccount','swishMode','swishTerms','swishSign','swishActivate'];
  const shortcut = (key, step, expected) => ({url:links[key], step, expected});
  const bankIDQR = shortcut('bankid','bankIDdoc','Beställ nytt Mobilt BankID');
  const bankTokenQR = shortcut('bankid','bankToken','Beställ nytt Mobilt BankID');
  const cardQR = shortcut('card','cardSelect','Kort');
  const topics = [
    {id:'bankid', icon:'shield', title:'Skaffa Mobilt BankID', summary:'Beställ på din mobil.', question:'Vad kan du använda för att identifiera dig?', routes:[
      {id:'idcard', title:'Svenskt pass eller nationellt ID-kort', detail:'För dig som kan göra en digital ID-kontroll.', steps:[...bankSteps,'bankIDdoc','bankIDtype','bankIDphoto','bankIDchip','bankIDface','bankTerms','bankSame','bankActivate'], shortcut:bankIDQR},
      {id:'token', title:'Säkerhetsdosa', detail:'För dig som har en säkerhetsdosa.', steps:[...bankSteps,'bankToken','bankTerms','bankSame','bankActivate'], shortcut:bankTokenQR},
      {id:'old', title:'BankID på min gamla mobil', detail:'Beställ ett BankID till din nya mobil.', steps:['bankApps','bankOldOptions','bankOrder','bankExisting','bankOther','bankScan','bankActivate']},
      {id:'help', title:'Inget av alternativen', detail:'Personal kan hjälpa dig vidare.', steps:['bankHelp']}
    ]},
    {id:'swish', icon:'swish', title:'Skaffa Swish', summary:'Anslut ditt mobilnummer till ett konto.', question:'Vad vill du göra med Swish?', routes:[
      {id:'first', title:'Ansluta Swish', detail:'Jag ska ansluta ett mobilnummer till mitt konto.', steps:swishSteps},
      {id:'same', title:'Aktivera Swish på en ny mobil', detail:'Mitt nummer är redan anslutet och jag har kvar det.', steps:['swishInstall','swishSame']},
      {id:'new', title:'Byta mobilnummer för Swish', detail:'Jag har ett annat nummer nu.', steps:['swishNewPrep','swishInstall','login','you','swishMenu','swishNewNumber',...swishSteps.slice(swishSteps.indexOf('swishNumber'))]}
    ]},
    {id:'rakning', icon:'bill', title:'Betala en räkning', summary:'Betala till bankgiro eller plusgiro.', question:'Har du betalat till den här mottagaren förut?', routes:[
      {id:'saved', title:'Mottagaren finns redan', detail:'Jag kan välja mottagaren i listan.', prep:'Ha räkningen till hands. Girobetalningar kräver tjänsten Internetbetalning.', steps:[...incoming,'payRecipient','billFields','billAdd','billSign','billDone']},
      {id:'new', title:'Lägg till en ny mottagare', detail:'Jag behöver lägga till ett bankgiro eller plusgiro.', prep:'Ha räkningen till hands. Girobetalningar kräver tjänsten Internetbetalning.', steps:[...incoming,'payAddPerson','billRecipient','billFields','billAdd','recipientSign','billSign','billDone']}
    ]},
    {id:'overforing', icon:'transfer', title:'Göra en överföring', summary:'Flytta pengar till ett bankkonto.', question:'Vart ska pengarna överföras?', routes:[
      {id:'own', title:'Till ett eget konto', detail:'Flytta pengar mellan dina konton.', steps:[...incoming,'ownRecipient','transferFields','transferSign','transferDone']},
      {id:'saved', title:'Till en sparad mottagare', detail:'Mottagaren finns redan i appen.', prep:'För att överföra till någon annans konto behöver du tjänsten Internetbetalning.', steps:[...incoming,'payRecipient','transferFields','transferSign','transferDone']},
      {id:'new', title:'Till en ny mottagare', detail:'Ha clearingnummer och kontonummer till hands.', prep:'För att överföra till någon annans konto behöver du tjänsten Internetbetalning.', steps:[...incoming,'payAddPerson','transferType','transferRecipient','transferFields','transferSign','recipientSign','transferDone']}
    ]},
    {id:'konto', icon:'document', title:'Kontoutdrag', summary:'Se kontohändelser eller beställ ett utdrag.', question:'Vad behöver du?', routes:[
      {id:'see', title:'Se de senaste kontohändelserna', detail:'Titta på upp till två år i appen.', steps:['login','accountMenu','accountSelect','accountDates']},
      {id:'order', title:'Beställ ett kontoutdrag', detail:'Få ett utdrag i appens Meddelanden.', steps:['login','you','documentMenu','documentType','statementAccount','statementDate','statementSend','statementDone']},
      {id:'older', title:'Få hjälp med ett äldre utdrag', detail:'Fråga efter ett utdrag i bankens chatt.', steps:['login','chatOpen','chatAsk']}
    ]},
    {id:'kort', icon:'card', title:'Spärra eller stäng kort', summary:'Välj hjälp som passar det som hänt med kortet.', question:'Vad har hänt med kortet?', routes:[
      {id:'block', title:'Spärra och ersätt mitt bankkort', detail:'Kortet är stulet, borttappat, trasigt eller använt av någon annan.', steps:[...cardSteps,'cardBlock','cardBlockDone'], shortcut:cardQR},
      {id:'close', title:'Stäng kortet tillfälligt', detail:'Jag tror att jag vet var kortet är.', steps:[...cardSteps,'cardClose','cardCloseDone'], shortcut:cardQR},
      {id:'credit', title:'Spärra mitt kreditkort', detail:'Ring Swedbanks Spärrservice.', steps:['creditCall']}
    ]},
    {id:'grans', icon:'limit', title:'Ändra beloppsgräns', summary:'För överföringar mellan bankkonton.', question:'Vilken gräns vill du ändra?', routes:[
      {id:'daily', title:'Min dagliga gräns', detail:'Gränsen som gäller varje dag.', steps:[...limitSteps,'limitDaily','limitDailyAmount','limitDailyDone'], shortcut:shortcut('limit','limitDaily','Säkerhet')},
      {id:'temp', title:'En tillfällig gräns', detail:'För en större överföring på ett valt datum.', steps:[...limitSteps,'limitTemp','limitTempFields','limitTempSign','limitTempDone'], shortcut:shortcut('limit','limitTemp','Säkerhet')}
    ]},
    {id:'mote', icon:'calendar', title:'Rådgivningsmöte', summary:'Skicka en förfrågan eller boka med hjälp.', question:'Hur vill du gå vidare?', routes:[
      {id:'request', title:'Skicka en mötesförfrågan', detail:'Meddela banken vad du vill prata om.', steps:['meetingFind','meetingSubject','meetingFill','meetingWait'], shortcut:shortcut('meeting','meetingSubject','Mötesuppgifter'), preferShortcut:true},
      {id:'call', title:'Boka en tid med banken', detail:'Ring Swedbank eller be personalen hjälpa dig.', steps:['meetingCall']}
    ]}
  ];
  window.PILOT = {stores, steps, screens, topics};
})();

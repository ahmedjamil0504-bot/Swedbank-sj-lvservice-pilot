(() => {
  const {topics,stores,steps,screens}=window.PILOT;
  const {languages,ui,topics:otherTopics,routes:otherRoutes}=window.PILOT_LANG;
  const translations=window.PILOT_GUIDE_COPY;
  const {esc,icon,oak,lift,scanScene,followScene,qr,phone}=window.PILOT_VISUALS;
  const log=window.PILOT_LOG;
  const root=document.getElementById('app');
  const params=new URLSearchParams(location.search);
  const isStaff=params.has('personal')||params.has('admin');
  let defaultLang='sv';
  try { const saved=localStorage.getItem('pilotLang'); if (languages[saved]) defaultLang=saved; } catch {}
  const state={
    view:isStaff?'staff':'home',lang:isStaff?'sv':defaultLang,topic:null,route:null,step:0,entry:'manual',
    askHelp:false,speech:false,modal:null,store:null,previousFocus:null,draft:'',outcome:'',rating:0,
    keyboard:false,caps:false,numeric:false,pending:false,thanks:'feedback',records:null,staffTab:'feedback'
  };
  const msg=k=>ui[k]?.[languages[state.lang].index] || ui[k]?.[0] || '';
  const say=k=>esc(msg(k));
  const topicCopy=t=>state.lang==='sv'?[t.title,t.summary,t.question]:otherTopics[t.id][languages[state.lang].index-1];
  const routeCopy=(r,t=state.topic)=>state.lang==='sv'?[r.title,r.detail,r.prep]:otherRoutes[t.id+'.'+r.id][languages[state.lang].index-1];
  const stepCopy=s=>state.lang==='sv'?[s.title,s.text]:translations[s.id][languages[state.lang].index-1];
  const currentStep=()=>steps[state.route?.steps[state.step]];
  const voiceAvailable=()=>('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window);
  const nextIcon=(cls='')=>icon('arrow','directional '+cls);
  const backIcon=()=>icon('back','directional');
  const btn=(action,text,{cls='secondary',start='',end='',id='',disabled=false,extra=''}={})=>
    `<button type="button" class="${cls}" data-action="${action}" ${id?`id="${id}"`:''} ${disabled?'disabled':''} ${extra}>${start}<span>${esc(text)}</span>${end}</button>`;
  const header = () => `<a class="skip" href="#main">${say('skip')}</a>
    <header class="topbar"><div class="brand"><img src="./swedbank-logo.jpg" alt="Swedbank"><div><strong>${say('brand')}</strong><small>${say('pilot')}</small></div></div>
      <div class="head-tools">
        <button id="speech" type="button" class="toolbar-btn speech-btn ${state.speech?'active':''}" data-action="speech" aria-pressed="${state.speech}" aria-describedby="speech-description">${icon('speech')}<span>${say('speech')}</span>${state.speech?`<span class="speech-indicator">${say('speechOn')}</span>`:''}</button>
        <span id="speech-description" class="sr-only">${say('speechHint')}</span>
        <label class="language">${icon('globe')}<span class="sr-only">${say('language')}</span><select id="lang">${Object.entries(languages).map(([id,l])=>`<option value="${id}" lang="${id}" ${state.lang===id?'selected':''}>${esc(l.name)}</option>`).join('')}</select></label>
        ${btn('help',msg('help'),{cls:'toolbar-btn help-btn',start:icon('help'),id:'help',extra:`aria-pressed="${state.askHelp}"`})}
      </div>
    </header>
    <div id="speech-state" class="speech-state" role="status"></div>
    ${state.askHelp?`<div class="help-signal" role="alert"><div><strong>${say('helpRaised')}</strong><span>${say('helpText')}</span></div>${btn('help',msg('helpClear'),{cls:'secondary',id:'help-dismiss'})}</div>`:''}`;
  function journey() {
    const n=state.view==='home'?0:['topics','choices','missing'].includes(state.view)?1:2;
    return `<nav class="journey" aria-label="${say('guide')}">${['start','choose','guide'].map((l,i)=>`<button type="button" data-action="${['home','topics','resume'][i]}" ${i===n?'aria-current="step"':''} ${i===2&&!state.route?'disabled':''}><span class="journey-index">${i+1}</span><span>${say(l)}</span></button>`).join('')}</nav>`;
  }
  const footer=()=>`<footer><span>${say('phoneOnly')}</span><span>${say('noPhone')}</span></footer>`;
  function qrTag(url,label,host=''){
    const svg=qr(url);
    return svg?`<div class="qr-block"><div class="qr-image" role="img" aria-label="${esc(label)}">${svg}</div>${host?`<span dir="ltr">${esc(host)}</span>`:''}</div>`:`<p>${say('qrError')}</p>`;
  }

  function home() {
    return `<section class="hero">
      <div class="hero-copy"><h1 id="page-title" tabindex="-1">${say('title')}</h1><p class="lead">${say('lead')}</p>
        <div class="hero-actions">${btn('topics',msg('startButton'),{cls:'primary',end:nextIcon()})}</div>
        <p class="hero-speech">${icon('speech')}<span>${say('speechHint')}</span></p>
      </div>
      <div class="hero-art">${oak}${lift()}</div>
    </section>
    <section class="app-setup">
      <div><h2>${say('getApp')}</h2><p>${say('getAppBody')}</p></div>
      ${qrTag(stores.bank.web,msg('scanApp')+' – '+stores.bank.name,'swedbank.se')}
    </section>
    <section class="how"><h2>${say('howTitle')}</h2><div class="how-grid">
      <article class="how-card"><div class="demo-frame">${scanScene()}</div><h3>${say('scanTitle')}</h3>
        <ol class="scan-list"><li>${say('camera')}</li><li>${say('aim')}</li><li>${say('tapLink')}</li></ol></article>
      <article class="how-card"><div class="demo-frame">${followScene(msg)}</div><h3>${say('followTitle')}</h3><p>${say('followBody')}</p></article>
    </div></section>`;
  }

  function topicsPage() {
    return `<section class="topics"><div class="page-head"><h1 id="page-title" tabindex="-1">${say('what')}</h1><p class="lead">${say('listIntro')}</p></div>
      <div class="topic-grid">${topics.map(t=>{const [title,subtitle]=topicCopy(t);return `<button type="button" class="topic-card" data-topic="${t.id}"><span class="topic-icon">${icon(t.icon)}</span><span class="topic-label"><strong>${esc(title)}</strong><small>${esc(subtitle)}</small></span>${icon('chevron','directional card-chevron')}</button>`}).join('')}</div>
      <div class="missing-panel"><span class="topic-icon">${icon('plus')}</span><div><h2>${say('anyMissing')}</h2><p>${say('missingCopy')}</p></div>${btn('missing',msg('suggestNew'),{cls:'secondary',end:nextIcon()})}</div>
    </section>`;
  }

  function choices() {
    const t=state.topic,[title,,question]=topicCopy(t);
    return `<section class="choices">
      ${btn('topics',msg('choose'),{cls:'quiet back-btn',start:backIcon()})}
      <div class="page-head"><p class="section-title">${icon(t.icon)} <span>${esc(title)}</span></p><h1 id="page-title" tabindex="-1">${esc(question)}</h1></div>
      <div class="route-grid">${t.routes.map(r=>{const [name,detail]=routeCopy(r,t);return `<button type="button" class="route-card" data-route="${r.id}"><span><strong>${esc(name)}</strong><small>${esc(detail)}</small></span>${icon('chevron','directional')}</button>`}).join('')}</div>
    </section>`;
  }
  function intro() {
    const [title,detail,prep]=routeCopy(state.route);
    const [topic]=topicCopy(state.topic);
    const shorten = state.route.shortcut;
    const manualButton = btn('manual',msg('guideStart'),{cls:state.route.preferShortcut?'secondary':'primary',end:nextIcon()});
    const shortcutButton = shorten?btn('shortcut',msg('shortcut'),{cls:state.route.preferShortcut?'primary':'secondary',id:'shortcut',start:icon('qr')}):'';
    return `<section class="intro">
      ${btn('choices',msg('otherRoute'),{cls:'quiet back-btn',start:backIcon()})}
      <div class="intro-card"><p class="section-title">${icon(state.topic.icon)}<span>${esc(topic)}</span></p><h1 id="page-title" tabindex="-1">${esc(title)}</h1><p class="lead">${esc(detail)}</p>
      ${prep?`<div class="notice"><strong>${say('before')}</strong><p>${esc(prep)}</p></div>`:''}
      <div class="actions">${state.route.preferShortcut?shortcutButton+manualButton:manualButton+shortcutButton}</div>
      </div>
      ${stepList(false)}
    </section>`;
  }
  function stepList(active=true) {
    return `<section class="all-steps" aria-label="${say('allSteps')}"><h2>${say('allSteps')}</h2>
      <ol>${state.route.steps.map((id,i)=>`<li><button type="button" data-step="${i}" ${active&&i===state.step?'aria-current="step"':''}><span class="step-number">${i+1}</span><span>${esc(stepCopy(steps[id])[0])}</span></button></li>`).join('')}</ol>
    </section>`;
  }
  function guide() {
    const s=currentStep(),[title,detail]=stepCopy(s);
    const [route]=routeCopy(state.route);
    const count=state.route.steps.length;
    return `<section class="guide">
      <div class="guide-top">${btn('intro',route,{cls:'quiet back-btn',start:backIcon()})}<strong>${say('step')} ${state.step+1} ${say('of')} ${count}</strong></div>
      <progress aria-label="${say('guide')}" max="${count}" value="${state.step+1}"></progress>
      ${state.entry==='qr'?`<div class="jump-note"><span>${say('shortcutReady')}</span>${btn('manual',msg('fromStart'),{cls:'quiet'})}</div>`:''}
      <div class="guide-work ${s.illustration?'':'text-only'}">
        <div class="step-copy">${s.offPhone?'':`<p class="section-title">${say('inPhone')}</p>`}<h1 id="page-title" tabindex="-1">${esc(title)}</h1><p class="lead">${esc(detail)}</p>
        ${s.stores?`<div class="app-downloads">${s.stores.map(id=>btn('store',stores[id].name,{start:icon('qr'),id:'get-'+id,extra:`data-store="${id}" aria-label="${say('storeButton')}: ${esc(stores[id].name)}"`})).join('')}</div>`:''}
        ${s.info?`<div class="guide-info-qr">${qrTag(s.info,msg('infoOnPhone'),s.infoHost)}<p>${say('infoOnPhone')}</p></div>`:''}
        ${s.offPhone?btn('help',msg('help'),{cls:'secondary step-help',start:icon('help')}):''}
        ${['meetingFind','payRecipient'].includes(s.id)?btn('choices',msg('otherRoute'),{cls:'quiet step-help',end:nextIcon()}):''}
        </div>
        ${phone(s,screens,msg)}
        <div class="step-controls">
          ${state.step>0?btn('prev',msg('prev'),{start:backIcon()}):''}
          ${btn('next',msg(state.step===count-1?'finish':'next'),{cls:'primary',end:nextIcon()})}
          ${state.route.shortcut && !state.route.preferShortcut && state.step<state.route.steps.indexOf(state.route.shortcut.step) ?btn('shortcut',msg('shortcut'),{id:'shortcut',start:icon('qr')}):''}
        </div>
      </div>
      ${stepList()}
    </section>`;
  }

  const rowsByLanguage={
    sv:['q w e r t y u i o p å','a s d f g h j k l ö ä','z x c v b n m é'],
    en:['q w e r t y u i o p','a s d f g h j k l','z x c v b n m'],
    so:['q w e r t y u i o p','a s d f g h j k l','z x c v b n m'],
    es:['q w e r t y u i o p','a s d f g h j k l ñ','z x c v b n m á é í ó ú ü'],
    ar:['ض ص ث ق ف غ ع ه خ ح ج د','ش س ي ب ل ا ت ن م ك ط','ئ ء ؤ ر لا ى ة و ز ظ ذ أ إ'],
    fa:['ض ص ث ق ف غ ع ه خ ح ج چ','ش س ی ب ل ا ت ن م ک گ','ظ ط ز ر ژ د پ و ذ ء آ']
  };
  function keyboardKeys() {
    const native=rowsByLanguage[state.lang];
    const rows=state.numeric?['1 2 3 4 5 6 7 8 9 0',', . ? ! - / : ( )']:native;
    const rtl=languages[state.lang].dir==='rtl';
    const basic=rows.map((row,i)=>{
      const keys=row.split(' ').map(char=>{
        const c=state.caps&&!state.numeric?char.toLocaleUpperCase(state.lang):char;
        return `<button type="button" data-key="${esc(c)}">${esc(c)}</button>`;
      }).join('');
      return `<div class="key-row ${row.split(' ').length>11?'dense':''}" data-row="${i}">${keys}</div>`;
    }).join('');
    return `<div class="key-layout" dir="${!state.numeric&&rtl?'rtl':'ltr'}">
      ${basic}
      <div class="key-row key-actions">
        <button type="button" data-key="symbols" aria-label="${state.numeric?'ABC':'123'}">${state.numeric?'ABC':'123'}</button>
        ${!rtl&&!state.numeric?`<button type="button" data-key="shift" aria-pressed="${state.caps}" aria-label="${say('caps')}">${icon('up')}</button>`:''}
        <button type="button" data-key=" " class="space-key">${say('space')}</button>
        <button type="button" data-key="." aria-label=".">.</button>
        <button type="button" data-key="erase" aria-label="${say('backspace')}">${icon('erase')}</button>
        <button type="button" data-action="hide-keyboard" aria-label="${say('hideKeyboard')}">${icon('down')}</button>
      </div>
    </div>`;
  }
  function inputArea(missing) {
    const max=missing?140:250;
    return `<div class="form-entry">
      <label for="response">${say(missing?'missingLabel':'optionalComment')}</label>
      <textarea dir="auto" id="response" name="response" inputmode="none" autocomplete="off" spellcheck="false" maxlength="${max}" rows="${missing?2:3}" aria-describedby="privacy-tip" ${missing?`placeholder="${say('missingExample')}"`:''}>${esc(state.draft)}</textarea>
      <div class="field-footer"><span id="privacy-tip">${say(missing?'missingReminder':'dataReminder')}</span><span id="char-count" aria-hidden="true">${state.draft.length}/${max}</span></div>
      ${btn('show-keyboard',msg('keyboard'),{cls:'quiet show-keyboard',id:'keyboard-toggle',start:icon('keyboard'),extra:`aria-expanded="${state.keyboard}" aria-controls="keyboard" ${state.keyboard?'hidden':''}`})}
      <div id="keyboard" class="keyboard" role="group" aria-label="${say('keyboard')}" ${state.keyboard?'':'hidden'}>${keyboardKeys()}</div>
    </div>`;
  }
  function feedback() {
    return `<section class="form-page"><h1 id="page-title" tabindex="-1">${say('doneTitle')}</h1><p class="lead">${say('doneText')}</p>
    <form id="feedback-form" class="response-form" novalidate>
      <fieldset><legend>${say('outcomePrompt')}</legend><div class="outcomes">
        ${[['yes','solved'],['assisted','assisted'],['no','notSolved']].map(([value,label])=>`<label class="option-chip"><input type="radio" name="outcome" value="${value}" ${state.outcome===value?'checked':''}><span>${say(label)}</span></label>`).join('')}
      </div></fieldset>
      <fieldset><legend>${say('rate')}</legend><div class="stars" role="radiogroup" aria-label="${say('rate')}">
        ${[1,2,3,4,5].map(i=>`<label class="star-option ${i<=state.rating?'filled':''}" title="${i} ${say('outOfFive')}"><input type="radio" name="rating" value="${i}" aria-label="${i} ${say('outOfFive')}" ${i===state.rating?'checked':''}>${icon('star')}</label>`).join('')}
      </div><div class="star-caption"><span>${say('unclear')}</span><span>${say('clear')}</span></div></fieldset>
      ${inputArea(false)}
      <p class="form-error" id="form-error" role="alert"></p>
      <p class="small-print">${say('storedLocally')}</p>
      <div class="actions"><button type="submit" class="primary">${say('send')}${nextIcon()}</button>${btn('end',msg('skipFeedback'),{cls:'quiet'})}</div>
    </form></section>`;
  }
  function missingPage() {
    return `<section class="form-page">${btn('topics',msg('choose'),{cls:'quiet back-btn',start:backIcon()})}
    <h1 id="page-title" tabindex="-1">${say('missingTitle')}</h1><p class="lead">${say('missingCopy')}</p>
    <form id="missing-form" class="response-form" novalidate>
      ${inputArea(true)}<p class="form-error" id="form-error" role="alert"></p>
      <p class="small-print">${say('storedLocally')}</p>
      <div class="actions"><button type="submit" class="primary">${say('report')}${nextIcon()}</button>${btn('help',msg('help'),{start:icon('help')})}</div>
    </form></section>`;
  }
  const thanks=()=>`<section class="thanks"><span class="done-icon">${icon('check')}</span><h1 id="page-title" tabindex="-1">${say(state.thanks==='missing'?'reportThanks':'doneThanks')}</h1>${btn('end',msg('backHome'),{cls:'primary',end:nextIcon()})}${state.thanks==='missing'?btn('help',msg('help'),{start:icon('help')}):''}</section>`;

  function staff() {
    const importRows=state.records || [];
    const a=log.summarize(importRows);
    const missing=state.staffTab==='missing', shown=(missing?a.missing:a.feedback).slice(0,40);
    return `<section class="staff"><div class="page-head"><p class="section-title">Självservicepiloten</p><h1 id="page-title" tabindex="-1">Svaren på den här terminalen</h1>
      <p class="lead">Svaren följer den här webbläsarprofilen. Excel-filen innehåller samtliga sparade rader.</p></div>
      <div class="stat-grid">${[['Omdömen',a.feedback.length],['Löst själv',a.self],['Löst med hjälp',a.assisted],['Inte löst',a.unresolved],['Medelbetyg',a.avg===null?'–':a.avg.toLocaleString('sv-SE',{maximumFractionDigits:1})+' / 5'],['Saknade ärenden',a.missing.length]].map(([label,num])=>`<div><strong>${num}</strong><span>${label}</span></div>`).join('')}</div>
      <div class="actions">
        ${btn('export','Ladda ner Excel',{cls:'primary',start:icon('file'),disabled:!state.records})}
        ${btn('staff-refresh','Uppdatera listan')}
        ${btn('staff-exit','Till kundvyn',{cls:'quiet',end:nextIcon()})}
      </div>
      <div class="staff-filters">${btn('staff-feedback','Omdömen',{cls:missing?'secondary':'secondary selected',extra:`aria-pressed="${!missing}"`})}${btn('staff-missing','Saknade ärenden',{cls:missing?'secondary selected':'secondary',extra:`aria-pressed="${missing}"`})}</div>
      ${shown.length?`<p class="small-print">${shown.length} av ${missing?a.missing.length:a.feedback.length} visas. Senaste svaren först.</p><div class="table-wrap" tabindex="0"><table><thead><tr><th>Tid</th>${missing?'<th>Efterfrågat ärende</th>':'<th>Ärende</th><th>Resultat</th><th>Betyg</th><th>Kommentar</th>'}<th>Språk</th></tr></thead><tbody>
      ${shown.map(r=>`<tr><td>${esc(log.localDate(r.when))}</td>${missing?`<td>${esc(r.comment)}</td>`:`<td>${esc(log.topicTitle(r.topic))}<small>${esc(log.routeTitle(r.topic,r.route))}</small></td><td>${esc(log.outcomes[r.outcome])}</td><td>${esc(r.rating||'–')}</td><td>${esc(r.comment)}</td>`}<td>${esc(languages[r.lang]?.name||'')}</td></tr>`).join('')}
      </tbody></table></div>`:`<p class="empty-state">${state.records?'Inga svar har sparats i den här listan ännu.':'Hämtar sparade svar …'}</p>`}
      <p id="staff-message" class="small-print" role="status"></p></section>`;
  }

  function modalMarkup() {
    if (!state.modal) return '';
    const close=btn('dismiss',msg('close'),{cls:'quiet close-dialog',start:icon('close'),id:'close-dialog'});
    let body;
    if (state.modal==='shortcut') {
      const shortcut=state.route.shortcut;
      body=`<h2 id="modal-title" tabindex="-1">${say('scanApp')}</h2><p>${say('shortcutDescription')}</p>
      ${qrTag(shortcut.url,msg('scanApp')+' – '+shortcut.expected,new URL(shortcut.url).hostname)}
      <div class="expected"><span>${say('shortcutExpected')}</span><strong lang="sv" dir="auto">${esc(shortcut.expected)}</strong></div>
      <div class="actions centered">${btn('use-qr',msg('shortcutMatch'),{cls:'primary',end:nextIcon()})}${btn('manual',msg('shortcutFallback'))}</div>`;
    } else {
      const store=stores[state.store];
      body=`<h2 id="modal-title" tabindex="-1">${esc(store.name)}</h2><p>${say('stores')}. ${say('camera')}</p>
      <div class="store-grid">${[['ios','iPhone','App Store','apps.apple.com'],['android','Android','Google Play','play.google.com']].map(([id,type,label,host])=>`<div><strong>${type}</strong><span>${label}</span>${qrTag(store[id],msg('scanApp')+' – '+label,host)}</div>`).join('')}</div>`;
    }
    return `<dialog id="dialog" class="qr-dialog" aria-labelledby="modal-title"><div class="dialog-wrap">${close}${body}</div></dialog>`;
  }
  const views={home,topics:topicsPage,choices,intro,guide,feedback,missing:missingPage,thanks,staff};
  function render() {
    document.documentElement.lang=state.lang;
    document.documentElement.dir=languages[state.lang].dir;
    document.body.classList.toggle('help-is-on',state.askHelp);
    const customer = state.view!=='staff';
    root.innerHTML=`${customer?header()+journey():''}<main id="main" class="view-${state.view}" tabindex="-1">${views[state.view]()}</main>${customer?footer():''}${modalMarkup()}`;
    const dialog=root.querySelector('dialog');
    if(dialog){
      dialog.showModal();
      dialog.querySelector('#modal-title').focus({preventScroll:true});
    }
  }
  function scrollToStart(){
    if (window.scrollTo) window.scrollTo({top:0,behavior:'instant'});
  }
  function announce() {
    if (!state.speech || !voiceAvailable()) return;
    const engine=window.speechSynthesis;
    try {
      engine.cancel();
      const locale=languages[state.lang].voice;
      const voices=engine.getVoices();
      const matches=voices.filter(v=>v.lang.toLowerCase().split(/[-_]/)[0]===state.lang);
      const voice=matches.find(v=>v.localService&&v.lang.toLowerCase()===locale.toLowerCase()) ||
        matches.find(v=>v.localService) || matches[0];
      if (voices.length&&!voice) { root.querySelector('#speech-state').textContent=msg('speechError'); return; }
      let pieces=[];
      if (state.modal==='shortcut') pieces=[msg('scanApp'),msg('shortcutDescription'),msg('shortcutExpected'),state.route.shortcut.expected,msg('shortcutMatch'),msg('shortcutFallback')];
      else if(state.modal==='store') pieces=[stores[state.store].name,msg('stores'),msg('camera'),msg('aim'),msg('tapLink')];
      else if(state.view==='guide') {
        const s=currentStep(),[title,detail]=stepCopy(s);
        const targets=state.lang!=='sv' ? [].concat(s.illustration?.target || []).filter(t=>t!=='+'&&!t.startsWith('Exempel:')): [];
        pieces=[`${msg('step')} ${state.step+1} ${msg('of')} ${state.route.steps.length}`,title,detail,
          ...(targets.length?targets:[]),msg(state.step===state.route.steps.length-1?'finish':'next')];
      }
      else if (state.view==='home') pieces=[msg('title'),msg('lead'),msg('startButton'),msg('getApp'),msg('getAppBody')];
      else if (state.view==='topics') pieces=[msg('what'),...topics.map(t=>topicCopy(t)[0]),msg('anyMissing')];
      else if (state.view==='choices') pieces=[topicCopy(state.topic)[2],...state.topic.routes.map(r=>routeCopy(r)[0])];
      else if (state.view==='intro') pieces=[...routeCopy(state.route),msg('guideStart'),state.route.shortcut?msg('shortcut'):''];
      else if (state.view==='feedback') pieces=[msg('doneTitle'),msg('outcomePrompt'),msg('rate'),msg('optionalComment')];
      else if (state.view==='missing') pieces=[msg('missingTitle'),msg('missingReminder')];
      else if (state.view==='thanks') pieces=[msg(state.thanks==='missing'?'reportThanks':'doneThanks'),msg('backHome')];
      if (!pieces.length) return;
      const utterance=new SpeechSynthesisUtterance(pieces.filter(Boolean).map(p=>/[.?!؟]$/.test(p)?p:p+'.').join(' '));
      utterance.lang=locale; utterance.rate=.88; if (voice) utterance.voice=voice;
      utterance.onerror=e=>{if(!['interrupted','canceled'].includes(e.error)) {const box=root.querySelector('#speech-state');if(box)box.textContent=msg('speechError');}};
      engine.speak(utterance);
    } catch { const box=root.querySelector('#speech-state'); if (box) box.textContent=msg('speechError'); }
  }
  function go(view,{read=true}={}) {
    state.view=view;state.modal=null;state.keyboard=false;state.caps=false;state.numeric=false;
    render();
    scrollToStart();
    root.querySelector('#page-title')?.focus({preventScroll:true});
    if(read) announce();
  }
  function resetForm(){
    state.draft='';state.rating=0;state.outcome='';
    state.keyboard=false;state.caps=false;state.numeric=false;
  }
  function end() {
    if(voiceAvailable()) window.speechSynthesis.cancel();
    Object.assign(state,{route:null,topic:null,step:0,lang:'sv',entry:'manual',askHelp:false,speech:false,modal:null});
    resetForm();
    try { localStorage.setItem('pilotLang','sv'); } catch {}
    go('home',{read:false});
  }
  function start(manual=true) {
    if (!state.route) return;
    const destination=manual ? 0 : state.route.steps.indexOf(state.route.shortcut?.step);
    if(destination<0) return;
    state.step=destination;
    state.entry=manual?'manual':'qr';
    go('guide');
  }
  function showModal(kind,trigger,store) {
    state.previousFocus=trigger.id||null;
    state.modal=kind;state.store=store||null;
    render(); announce();
  }
  function dismiss() {
    state.modal=null;
    render();
    if(voiceAvailable()) window.speechSynthesis.cancel();
    if(state.previousFocus) document.getElementById(state.previousFocus)?.focus({preventScroll:true});
  }
  function updateKeyboard(show, focusText=false){
    state.keyboard=show;
    const kb=root.querySelector('#keyboard');
    if(!kb)return;
    kb.hidden=!show;
    const toggle=root.querySelector('#keyboard-toggle');
    toggle.hidden=show;
    toggle.setAttribute('aria-expanded',String(show));
    if(focusText) root.querySelector('#response').focus({preventScroll:true});
    if(show && kb.getBoundingClientRect().bottom>window.innerHeight) kb.scrollIntoView({block:'end',behavior:'instant'});
  }
  function updateDraft(area) {
    state.draft=area.value;
    const count=root.querySelector('#char-count');
    if(count)count.textContent=`${area.value.length}/${area.maxLength}`;
  }
  function press(key) {
    const area=root.querySelector('#response');
    if (!area) return;
    const kb=root.querySelector('#keyboard');
    if(key==='shift'||key==='symbols'){
      if (key==='shift') state.caps=!state.caps; else {state.numeric=!state.numeric;state.caps=false;}
      kb.innerHTML=keyboardKeys();
      area.focus({preventScroll:true});
      return;
    }
    const before=area.selectionStart,after=area.selectionEnd;
    let a=before,b=after,value=key;
    if(key==='erase'){
      if(a===b&&a>0) a-=Array.from(area.value.slice(0,a)).at(-1).length;
      value='';
    }
    if(area.value.length-(b-a)+value.length>area.maxLength)return;
    area.setRangeText(value,a,b,'end');
    updateDraft(area);
    area.focus({preventScroll:true});
    if (state.caps) { state.caps=false; kb.innerHTML=keyboardKeys(); }
  }
  async function loadStaff(){
    state.records=await log.list();
    if(state.view==='staff') render();
  }

  root.addEventListener('focusin',e=>{if(e.target.id==='response') updateKeyboard(true);});
  root.addEventListener('input',e=>{if(e.target.id==='response')updateDraft(e.target);});
  root.addEventListener('pointerdown',e=>{if(e.target.closest('[data-key]'))e.preventDefault();});
  root.addEventListener('change',e=>{
    if(e.target.id==='lang'){
      state.lang=languages[e.target.value]?e.target.value:'sv';
      try { localStorage.setItem('pilotLang',state.lang); } catch {}
      render();
      root.querySelector('#lang')?.focus({preventScroll:true});
      announce();
    } else if(e.target.name==='outcome'){
      state.outcome=e.target.value;
      root.querySelector('#form-error').textContent='';
    } else if(e.target.name==='rating'){
      state.rating=Number(e.target.value);
      root.querySelectorAll('.star-option').forEach((el,i)=>el.classList.toggle('filled',i<state.rating));
    }
  });

  root.addEventListener('click',async e=>{
    const button=e.target.closest('button');
    if(!button||button.disabled||state.pending) return;
    const {action,topic,route,step,key,store}=button.dataset;
    if(topic){
      state.topic=topics.find(t=>t.id===topic);
      state.route=null;state.step=0;state.entry='manual';
      go('choices');return;
    }
    if(route){
      state.route=state.topic?.routes.find(x=>x.id===route);
      if(!state.route)return;
      state.step=0;state.entry='manual';
      go('intro');return;
    }
    if(step!==undefined&&state.route?.steps[Number(step)]){
      state.step=Number(step);go('guide');return;
    }
    if(key!==undefined){press(key);return;}
    switch(action) {
      case 'speech':
        if(!voiceAvailable()){root.querySelector('#speech-state').textContent=msg('speechError');return;}
        state.speech=!state.speech;
        if(!state.speech) window.speechSynthesis.cancel();
        render();root.querySelector('#speech')?.focus({preventScroll:true});
        if(state.speech)announce();
        else root.querySelector('#speech-state').textContent=msg('speechOff');
        break;
      case 'help': {
        const preserveScroll=window.scrollY;
        state.askHelp=!state.askHelp;
        render();window.scrollTo({top:preserveScroll,behavior:'instant'});
        root.querySelector('#help')?.focus({preventScroll:true});
        break;
      }
      case 'home':
        state.route=null;state.topic=null;state.step=0;state.entry='manual';resetForm();go('home');break;
      case 'topics':
        state.route=null;state.topic=null;state.step=0;state.entry='manual';resetForm();go('topics');break;
      case 'choices':
        state.route=null;state.step=0;state.entry='manual';go('choices');break;
      case 'resume': if(state.route){if(state.view==='intro')start(true);else go('guide');} break;
      case 'intro': if(state.route)go('intro');break;
      case 'manual': start(true);break;
      case 'shortcut': if(state.route?.shortcut)showModal('shortcut',button);break;
      case 'use-qr': start(false);break;
      case 'store': if(stores[store])showModal('store',button,store);break;
      case 'dismiss': dismiss();break;
      case 'prev': if(state.step>0){state.step--;go('guide');}break;
      case 'next':
        if(state.step<state.route.steps.length-1){state.step++;go('guide');}
        else {resetForm();go('feedback');}
        break;
      case 'missing': resetForm();go('missing');break;
      case 'end': end();break;
      case 'show-keyboard': updateKeyboard(true,true);break;
      case 'hide-keyboard':
        updateKeyboard(false);root.querySelector('#keyboard-toggle')?.focus({preventScroll:true});break;
      case 'staff-refresh': await loadStaff();break;
      case 'staff-feedback':
      case 'staff-missing':
        state.staffTab=action==='staff-feedback'?'feedback':'missing';render();
        root.querySelector(`[data-action="${action}"]`)?.focus({preventScroll:true});break;
      case 'staff-exit':
        history.replaceState(null,'',location.pathname);end();break;
      case 'export':{
        try {
          const content=await log.list();
          const url=URL.createObjectURL(log.workbook(content));
          const a=document.createElement('a');
          a.href=url;
          a.download=`självservice-svar-${new Intl.DateTimeFormat('sv-SE',{dateStyle:'short',timeZone:'Europe/Stockholm'}).format(new Date())}.xlsx`;
          document.body.append(a);a.click();a.remove();
          setTimeout(()=>URL.revokeObjectURL(url),4000);
        } catch {root.querySelector('#staff-message').textContent='Excel-filen gick inte att skapa. Försök igen.';}
        break;
      }
    }
  });

  function usePrivateData(value){
    return /[\p{L}\p{N}._%+-]+@[\p{L}\p{N}.-]+\.[\p{L}]{2,}|(?:\p{Nd}[\s().+-]*){8,}/u.test(value);
  }
  root.addEventListener('submit',async e=>{
    e.preventDefault();
    if(state.pending)return;
    const form=e.target;
    if(!['missing-form','feedback-form'].includes(form.id))return;
    const missing=form.id==='missing-form';
    const value=form.querySelector('textarea').value.trim().normalize('NFC');
    const error=root.querySelector('#form-error');
    error.textContent='';
    if(missing&&value.length<2){error.textContent=msg('required');return;}
    if(!missing&&!state.outcome&&!state.rating&&!value){error.textContent=msg('resultRequired');return;}
    if(usePrivateData(value)){error.textContent=msg('tooPrivate');return;}
    state.pending=true; const submit=form.querySelector('[type=submit]'); submit.disabled=true;
    try {
      await log.save(missing ? {kind:'missing',lang:state.lang,comment:value} : {
        kind:'feedback',lang:state.lang,topic:state.topic.id,route:state.route.id,
        entry:state.entry,outcome:state.outcome,rating:state.rating||'',comment:value
      });
      state.thanks=missing?'missing':'feedback';
      resetForm();go('thanks');
    } catch {error.textContent=msg('error');}
    finally {state.pending=false;submit.disabled=false;}
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&state.modal){
      e.preventDefault();dismiss();
    } else if(e.key==='Escape'&&state.keyboard){
      e.preventDefault();updateKeyboard(false);root.querySelector('#keyboard-toggle')?.focus();
    }
  });
  render();
  if (isStaff) loadStaff();
})();

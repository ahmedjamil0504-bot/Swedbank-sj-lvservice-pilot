(() => {
  const esc = s => String(s ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const paths = {
    arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
    back:'<path d="M20 12H5m6-6-6 6 6 6"/>',
    chevron:'<path d="m9 6 6 6-6 6"/>',
    down:'<path d="m6 9 6 6 6-6"/>',
    check:'<path d="m5 12 4 4 10-10"/>',
    close:'<path d="m6 6 12 12M6 18 18 6"/>',
    plus:'<path d="M5 12h14M12 5v14"/>',
    help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4.7 2.5c-1.6 1-1.7 1.5-1.7 2.5m0 2.8h.01"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18 14 14 0 0 1 0-18Z"/>',
    speech:'<path d="M3 9h4l5-4v14l-5-4H3zm12 .2a4 4 0 0 1 0 5.6m2.8-8.5a8 8 0 0 1 0 11.4"/>',
    speechOn:'<path d="M3 9h4l5-4v14l-5-4H3zm12 .2a4 4 0 0 1 0 5.6m2.8-8.5a8 8 0 0 1 0 11.4"/>',
    qr:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h3m-3 3v4m3-4h4v4h-3M20 13v1"/>',
    shield:'<path d="M12 22c5-2.5 8-6 8-10V5l-8-3-8 3v7c0 4 3 7.5 8 10Z"/><path d="m8 12 3 3 5-6"/>',
    swish:'<path d="M4 8h12l-3-3m3 3-3 3M20 16H8l3 3m-3-3 3-3"/><circle cx="19" cy="8" r="1"/><circle cx="5" cy="16" r="1"/>',
    bill:'<path d="M5 3l2 2 3-2 2 2 2-2 3 2 2-2v18l-2-2-3 2-2-2-2 2-3-2-2 2Z"/><path d="M9 9h6m-6 4h6"/>',
    transfer:'<path d="M3 8h17l-4-4m4 4-4 4M21 16H4l4 4m-4-4 4-4"/>',
    document:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
    card:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
    limit:'<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="9" cy="6" r="2" fill="white"/><circle cx="15" cy="12" r="2" fill="white"/><circle cx="8" cy="18" r="2" fill="white"/>',
    calendar:'<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-11 5h6"/>',
    keyboard:'<rect x="2.5" y="5.5" width="19" height="13" rx="2"/><path d="M6 9h1m4 0h1m4 0h1M6 12h1m4 0h1m4 0h1m-9 3.5h8"/>',
    erase:'<path d="M9 6h12v12H9l-6-6zm4 3 5 6m0-6-5 6"/>',
    up:'<path d="M12 19V5m-6 6 6-6 6 6"/>',
    home:'<path d="m3 10 9-7 9 7M5 9v11h14V9M10 20v-6h4v6"/>',
    chart:'<path d="M4 19V5m0 14h16m-12-5 4-4 3 2 4-5"/>',
    user:'<circle cx="12" cy="7.5" r="3.2"/><path d="M4 20a8 8 0 0 1 16 0"/>',
    phone:'<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10 5h4m-4 13.5h4"/>',
    camera:'<path d="M3 7h4l2-3h6l2 3h4v12H3Z"/><circle cx="12" cy="13" r="3.4"/>',
    info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
    star:'<path d="m12 2.8 2.8 5.8 6.4 1-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3L2.8 9.6l6.4-1z"/>',
    file:'<path d="M5 3h10l4 4v14H5zM14 3v5h4M9 11l6 7m0-7-6 7"/>'
  };
  const icon = (id,cls='') => `<svg aria-hidden="true" class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[id]||paths.info}</svg>`;

  // Stiliserat eklöv som komplement till den befintliga logotypen.
  const oak = `<svg class="oak-leaf" aria-hidden="true" viewBox="0 0 221 247"><path d="M99 223c2-24 0-44-13-59-11-12-48-8-61-32-12-22 8-26 19-25 16 0 16-11 1-25-18-17-20-33-4-41 13-7 19 1 33 12 11 8 13-2 7-14C72 21 86 8 100 8c15 0 25 14 23 30-2 15 3 22 12 13 13-13 27-16 37-5 14 15 4 30-10 42-11 9-9 17 7 14s32 2 32 19c0 29-34 34-51 45-18 12-28 30-32 58z" fill="#fdc92a" opacity=".27"/><path d="M106 242c6-40 7-92 3-164M108 172c-14-23-40-29-53-37m55-4c10-20 27-34 40-48m-41 26c-10-19-24-29-39-36m43 100c13-23 27-34 49-42" fill="none" stroke="#b65c36" stroke-opacity=".4" stroke-width="2.5" stroke-linecap="round"/></svg>`;

  const lift = () => `<svg class="lift-scene" aria-hidden="true" viewBox="0 0 346 270">
    <path d="M58 226c24-39 49-56 103-58 58-2 98 18 124 58Z" fill="#fff1cd"/>
    <path d="M65 225c24-36 58-53 93-54 34-1 75 13 104 54" fill="none" stroke="#f0cdab" stroke-width="2"/>
    <path d="M71 225h207" stroke="#dbae91" stroke-width="2" stroke-linecap="round"/>
    <path d="M106 225v-20c0-20 15-35 33-38h34c18 3 33 16 33 38v20" fill="#f3bd9e"/>
    <path d="M122 225v-8c0-6 3-10 8-12l40-6" fill="none" stroke="#bd8068" stroke-width="2"/>
    <g class="lift-motion">
      <g transform="rotate(-12 165 147)">
        <rect x="128" y="32" width="87" height="161" rx="16" fill="#512b2b"/>
        <rect x="133" y="38" width="77" height="149" rx="11" fill="#fff"/>
        <rect x="157" y="43" width="29" height="5" rx="2.5" fill="#512b2b"/>
        <rect x="145" y="65" width="52" height="37" rx="8" fill="#fdf6ee"/>
        <image href="./swedbank-logo.jpg" x="147" y="72" width="48" height="22" preserveAspectRatio="xMidYMid meet"/>
        <path d="M146 117h51m-51 13h39" stroke="#dfcfca" stroke-width="4" stroke-linecap="round"/>
        <rect x="145" y="145" width="53" height="15" rx="5" fill="#ff5f00"/>
        <path d="M162 178h18" stroke="#512b2b" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <path d="M101 230c4-15 17-28 29-37l19-14 3-20c1-8 10-11 15-6 4 4 3 14 3 20l22-12c6-4 13 0 13 5 0 4-3 7-7 9l-20 15c-7 12-12 21-26 28l-9 12z" fill="#f4b694"/>
      <path d="M100 229c4-15 17-28 30-36l18-14 4-20c1-8 10-11 15-6 4 4 3 13 3 19m32 3-23 15c-7 12-12 21-26 28l-9 12" fill="none" stroke="#a86955" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M102 223c11 9 22 14 39 15l-12 19H84z" fill="#257886"/>
    </g>
    <g class="lift-lines" fill="none" stroke="#ff5f00" stroke-width="3" stroke-linecap="round"><path d="M225 92l15-11m-10 28 20-2m-26 20 17 8"/></g>
  </svg>`;

  // Ett ritexempel som inte innehåller någon adress; skanningsbara koder har alltid vit marginal.
  const demoQr = `<svg width="48" height="48" viewBox="0 0 23 23" aria-hidden="true"><rect width="23" height="23" fill="white"/><path fill="#292022" d="M2 2h7v7H2zm12 0h7v7h-7zM2 14h7v7H2zm10-3h4v2h-4zm7 0h2v5h-2zm-6 5h4v5h-4zm5 3h3v2h-3zm-7-15h1v5h-1zm-8 7h5v1H3zm6 1h2v4H9z"/><path fill="#fff" d="M3.3 3.3h4.4v4.4H3.3zm12 0h4.4v4.4h-4.4zm-12 12h4.4v4.4H3.3z"/><path fill="#292022" d="M4.6 4.6h1.8v1.8H4.6zm12 0h1.8v1.8h-1.8zm-12 12h1.8v1.8H4.6z"/></svg>`;
  const scanScene = () => `<div class="scan-scene" aria-hidden="true" dir="ltr">
    <div class="draw-kiosk"><div class="kiosk-screen"><div class="scene-brand">Swedbank</div><div class="draw-code">${demoQr}</div><div class="scene-lines"></div></div><div class="kiosk-base"></div></div>
    <div class="camera-phone"><div class="camera-notch"></div><div class="camera-view"><div class="camera-start">${icon('camera')}</div><div class="camera-code">${demoQr}</div><div class="camera-banner"><span>${icon('qr')}</span><b>swedbank.se</b>${icon('chevron')}</div><div class="camera-tap"></div></div><div class="camera-controls"><i></i><b></b><i></i></div></div>
  </div>`;
  const followScene = (u) => `<div class="compare-scene" aria-hidden="true" dir="ltr">
    <div class="compare-side"><div class="compare-terminal"><span class="scene-brand">Swedbank</span><div class="compare-bars"><i></i><i></i></div><div class="compare-mark">Kort</div></div><strong>${esc(u('terminal'))}</strong></div>
    <span class="compare-arrow">${icon('chevron')}</span>
    <div class="compare-side"><div class="compare-phone"><div class="camera-notch"></div><span class="scene-brand">Swedbank</span><div class="compare-bars"><i></i><i></i></div><div class="compare-mark">Kort</div><i class="compare-tap"></i></div><strong>${esc(u('yourPhone'))}</strong></div>
  </div>`;

  const qrCache = new Map();
  function qr(url) {
    if (qrCache.has(url)) return qrCache.get(url);
    try {
      const q = qrcode(0,'M');
      q.addData(url); q.make();
      const svg = q.createSvgTag({cellSize:4, margin:16, scalable:true}).replace('<svg ', '<svg aria-hidden="true" focusable="false" ');
      qrCache.set(url,svg);
      return svg;
    } catch { return ''; }
  }

  function phone(step, screens, u) {
    if (!step.illustration) return '';
    const {screen,target} = step.illustration;
    const model = screens[screen];
    const active = [].concat(target || []);
    const marker = `<span class="marker-edge"></span>`;
    const fieldPositions=model.rows.flatMap((r,i)=>Array.isArray(r)&&r[1]==='field'&&active.includes(r[0])?[i]:[]);
    const groupFields=active.length>1&&fieldPositions.length===active.length&&fieldPositions.at(-1)-fieldPositions[0]===active.length-1;
    const targetRows=model.rows.map(entry => {
      const [row,kind='nav'] = Array.isArray(entry) ? entry : [entry];
      if (kind==='group') return `<div class="mock-group">${esc(row)}</div>`;
      const selected=active.includes(row)&&!groupFields;
      return `<div class="mock-row mock-${kind} ${selected?'marked':''}">${selected?marker:''}${kind==='check'?'<span class="mock-checkbox"></span>':''}<span>${esc(row)}</span>${kind==='nav'?icon('chevron'):''}</div>`;
    });
    let targets=targetRows.join('');
    if(groupFields) {
      const first=fieldPositions[0];
      targets=targetRows.slice(0,first).join('')+`<div class="mock-fieldgroup marked">${targetRows.slice(first,first+active.length).join('')}</div>`+targetRows.slice(first+active.length).join('');
    }
    const tabs = [['home','Start'],['chart','Din ekonomi'],['help','Hjälp'],['user','Du']];
    return `<figure class="phone-figure">
      <div class="illustration-area">
        <div class="app-phone" dir="ltr" aria-hidden="true">
          <div class="mock-status"><b>9:41</b><i class="island"></i><span><svg viewBox="0 0 47 13"><path d="M1 11h2V8H1zm4 0h2V6H5zm4 0h2V4H9zm4 0h2V2h-2z"/><path d="M20 5c4-4 9-4 13 0m-11 2.5c2-2.5 6-2.5 9 0m-7 2.5c1.6-1.6 3.5-1.6 5 0" fill="none" stroke="currentColor" stroke-width="1.15"/><rect x="35" y="3" width="10" height="6.5" rx="1" fill="none" stroke="currentColor"/><path d="M36.5 4.5h6.5v3.5h-6.5zM46 5h1v2.5h-1z"/></svg></span></div>
          <div class="mock-appbar"><span>${model.kind==='login'?'':icon('back')}</span><span>${esc(model.heading)}</span>${model.utility?'<span class="mock-utility '+(active.includes('+')?'marked':'')+'">'+icon('plus')+'</span>':'<span></span>'}</div>
          <div class="mock-body mock-body-${esc(model.kind||'plain')}">
            ${model.kind==='login'?'<img class="mock-logo" src="./swedbank-logo.jpg" alt="">':''}
            ${model.subtitle?`<p class="mock-subtitle">${esc(model.subtitle)}</p>`:''}
            ${model.kind==='cards'?'<div class="draw-card"><span>Swedbank</span><i></i><b>Mastercard</b></div>':''}
            ${model.symbol?`<div class="mock-symbol">${icon(model.symbol)}</div>`:''}
            ${targets}
          </div>
          ${model.tabs?`<div class="mock-tabs">${tabs.map(([i,l])=>`<div class="${active.includes(l)?'marked':''}">${icon(i)}<span>${esc(l)}</span></div>`).join('')}</div>`:''}
          <div class="mock-home-line"></div>
        </div>
      </div>
      <figcaption><strong>${esc(u('example'))}</strong><span>${esc(u('exampleNote'))}</span></figcaption>
    </figure>`;
  }
  window.PILOT_VISUALS = {esc,icon,oak,lift,scanScene,followScene,qr,phone};
})();

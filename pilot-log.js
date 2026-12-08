/* Uppsamlingslista på terminalen. Inga svar skickas från webbläsaren. */
(() => {
  const localKey = 'swedbankPilotRecordsV3';
  const unitKey = 'swedbankPilotUnitV3';
  const legacyKey = 'swedbankPilotFeedback';
  const readArray = key => {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(value) ? value.filter(x => x && typeof x==='object') : [];
    } catch { return []; }
  };
  const id = () => window.crypto?.randomUUID?.() || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,12)}`;
  let unit;
  function terminalId() {
    if (unit) return unit;
    try {
      unit = localStorage.getItem(unitKey) || `T-${id().slice(0,8).toUpperCase()}`;
      localStorage.setItem(unitKey,unit);
    } catch { unit ||= `T-${id().slice(0,8).toUpperCase()}`; }
    return unit;
  }
  let dbPromise;
  function database() {
    if (!dbPromise) dbPromise = new Promise((resolve,reject) => {
      if (!window.indexedDB) { reject(new Error('IndexedDB unavailable')); return; }
      const req = indexedDB.open('swedbank-selfservice-pilot',1);
      req.onupgradeneeded = () => req.result.createObjectStore('records',{keyPath:'id'});
      req.onsuccess = () => resolve(req.result);
      req.onerror = req.onblocked = () => reject(new Error('Could not open records'));
    });
    return dbPromise;
  }
  async function save(entry) {
    const row = {...entry, id:id(), when:new Date().toISOString(), terminal:terminalId()};
    try {
      const db = await database();
      await new Promise((resolve,reject) => {
        const tx = db.transaction('records','readwrite');
        tx.objectStore('records').add(row);
        tx.oncomplete = resolve;
        tx.onabort = tx.onerror = () => reject(tx.error || new Error('Could not save record'));
      });
    } catch {
      const items = readArray(localKey);
      items.push(row);
      localStorage.setItem(localKey,JSON.stringify(items));
    }
    return row;
  }
  async function list() {
    let rows = [];
    try {
      const db = await database();
      rows = await new Promise((resolve,reject) => {
        const req = db.transaction('records').objectStore('records').getAll();
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      });
    } catch {}
    const old = readArray(legacyKey).map((row,i)=>({
      id:`tidigare-${terminalId()}-${i+1}`, kind:'feedback', when:row.date, topic:row.topic,
      outcome:row.outcome==='yes'?'legacyYes':row.outcome==='no'?'no':'', rating:Number(row.rating)||'',
      comment:String(row.comment||''), terminal:terminalId()
    }));
    return [...old,...new Map([...rows,...readArray(localKey)].map(row=>[row.id,row])).values()]
      .sort((a,b)=>String(b.when||'').localeCompare(String(a.when||'')));
  }

  const outcomes = {yes:'Löst själv',assisted:'Löst med hjälp',no:'Inte löst',legacyYes:'Löst (tidigare svar)'};
  const topics = () => window.PILOT.topics;
  const topicTitle = id => topics().find(t=>t.id===id)?.title || id || '';
  const routeTitle = (topic,id) => topics().find(t=>t.id===topic)?.routes.find(r=>r.id===id)?.title || '';
  function localDate(when) {
    const date = new Date(when);
    return Number.isNaN(date.valueOf()) ? '' : new Intl.DateTimeFormat('sv-SE',{
      dateStyle:'short',timeStyle:'short',timeZone:'Europe/Stockholm'
    }).format(date);
  }
  function summarize(rows) {
    const feedback=rows.filter(x=>x.kind==='feedback'), missing=rows.filter(x=>x.kind==='missing');
    const rating=feedback.map(x=>Number(x.rating)).filter(x=>x>=1&&x<=5);
    return {
      feedback,missing,self:feedback.filter(x=>x.outcome==='yes').length,
      assisted:feedback.filter(x=>x.outcome==='assisted').length,
      unresolved:feedback.filter(x=>x.outcome==='no').length,
      legacy:feedback.filter(x=>x.outcome==='legacyYes').length,
      avg:rating.length ? rating.reduce((a,b)=>a+b,0)/rating.length : null
    };
  }
  const encoder = new TextEncoder();
  const xml = s => String(s ?? '').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f\ufffe\uffff]/g,'').replace(/[<>&"']/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&apos;'}[c]));
  const decl = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  const sheetNs = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main';
  const relNs = 'http://schemas.openxmlformats.org/package/2006/relationships';
  const docNs = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
  const col = i => i < 26 ? String.fromCharCode(65+i) : col(Math.floor(i/26)-1)+col(i%26);
  function sheet(data,widths,filter=true) {
    const dataXml = data.map((row,i)=>`<row r="${i+1}"${i===0?' ht="26" customHeight="1"':''}>${row.map((v,j)=>{
      const r=col(j)+(i+1), style=i===0?' s="1"':' s="2"';
      return typeof v==='number' && Number.isFinite(v) ? `<c r="${r}"${style}><v>${v}</v></c>` :
        `<c r="${r}" t="inlineStr"${style}><is><t xml:space="preserve">${xml(v)}</t></is></c>`;
    }).join('')}</row>`).join('');
    const range = `A1:${col(widths.length-1)}${data.length}`;
    return decl+`<worksheet xmlns="${sheetNs}"><dimension ref="${range}"/><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${dataXml}</sheetData>${filter?`<autoFilter ref="${range}"/>`:''}</worksheet>`;
  }
  const crcTable = Uint32Array.from({length:256},(_,i)=>{
    for(let b=0;b<8;b++) i=(i>>>1)^((i&1)?0xedb88320:0);
    return i>>>0;
  });
  const crc32 = b => ((b.reduce((c,v)=>(c>>>8)^crcTable[(c^v)&255],0xffffffff))^0xffffffff)>>>0;
  function zip(files) {
    let offset=0, centralSize=0;
    const entries=[], central=[];
    for(const [name,data] of Object.entries(files)) {
      const n=encoder.encode(name), b=encoder.encode(data), crc=crc32(b);
      const h=new Uint8Array(30), hv=new DataView(h.buffer);
      hv.setUint32(0,0x04034b50,true); hv.setUint16(4,20,true); hv.setUint16(12,33,true); hv.setUint32(14,crc,true);
      hv.setUint32(18,b.length,true); hv.setUint32(22,b.length,true); hv.setUint16(26,n.length,true);
      const c=new Uint8Array(46), cv=new DataView(c.buffer);
      cv.setUint32(0,0x02014b50,true); cv.setUint16(4,20,true); cv.setUint16(6,20,true); cv.setUint16(14,33,true);
      cv.setUint32(16,crc,true); cv.setUint32(20,b.length,true); cv.setUint32(24,b.length,true); cv.setUint16(28,n.length,true); cv.setUint32(42,offset,true);
      entries.push(h,n,b); central.push(c,n); offset+=h.length+n.length+b.length; centralSize+=c.length+n.length;
    }
    const end=new Uint8Array(22), ev=new DataView(end.buffer), count=central.length/2;
    ev.setUint32(0,0x06054b50,true); ev.setUint16(8,count,true); ev.setUint16(10,count,true);
    ev.setUint32(12,centralSize,true); ev.setUint32(16,offset,true);
    return new Blob([...entries,...central,end],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  }

  function workbook(rows) {
    const {feedback,missing} = summarize(rows);
    const feedbackRows = [['Tid (Sverige)','Ärende','Vägval','Resultat','Betyg 1–5','Kommentar','Språk','Startväg','Terminal','Svar-ID'],
      ...feedback.map(r=>[localDate(r.when),topicTitle(r.topic),routeTitle(r.topic,r.route),outcomes[r.outcome]||'',r.rating||'',r.comment||'',
      window.PILOT_LANG.languages[r.lang]?.name || '',r.entry==='qr'?'QR':r.entry==='manual'?'Stegvis':'',r.terminal,r.id])];
    const missingRows = [['Tid (Sverige)','Efterfrågat ärende','Språk','Terminal','Svar-ID'],
      ...missing.map(r=>[localDate(r.when),r.comment,window.PILOT_LANG.languages[r.lang]?.name || '',r.terminal,r.id])];
    const summaryRows = [['Ärende','Svar','Löst själv','Löst med hjälp','Inte löst','Löst (tidigare svar)','Medelbetyg']];
    for (const [label,subset] of [['Alla ärenden',feedback],...topics().map(t=>[t.title,feedback.filter(r=>r.topic===t.id)])]) {
      const a=summarize(subset);
      summaryRows.push([label,a.feedback.length,a.self,a.assisted,a.unresolved,a.legacy,a.avg===null?'':Math.round(a.avg*100)/100]);
    }
    summaryRows.push([],['Efterfrågade ärenden',missing.length]);
    const pages = [['Översikt',summaryRows,[41,14,18,18,15,24,16]],['Omdömen',feedbackRows,[22,32,40,25,14,58,14,14,14,38]],['Saknade ärenden',missingRows,[22,57,14,14,38]]];
    const content = {
      '[Content_Types].xml': decl+`<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${pages.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`,
      '_rels/.rels':decl+`<Relationships xmlns="${relNs}"><Relationship Id="rId1" Type="${docNs}/officeDocument" Target="xl/workbook.xml"/></Relationships>`,
      'xl/workbook.xml':decl+`<workbook xmlns="${sheetNs}" xmlns:r="${docNs}"><sheets>${pages.map(([name],i)=>`<sheet name="${xml(name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets></workbook>`,
      'xl/_rels/workbook.xml.rels':decl+`<Relationships xmlns="${relNs}">${pages.map((_,i)=>`<Relationship Id="rId${i+1}" Type="${docNs}/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId4" Type="${docNs}/styles" Target="styles.xml"/></Relationships>`,
      'xl/styles.xml':decl+`<styleSheet xmlns="${sheetNs}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF512B2B"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`
    };
    pages.forEach(([,data,widths],i)=>content[`xl/worksheets/sheet${i+1}.xml`]=sheet(data,widths,i!==0));
    return zip(content);
  }
  window.PILOT_LOG = {save,list,workbook,summarize,topicTitle,routeTitle,localDate,outcomes};
})();

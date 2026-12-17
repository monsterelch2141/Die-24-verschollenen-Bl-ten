(() => {
  'use strict';
  const answers = window.STERNEN_LOESUNGEN || {};
  const starNames = {
    "A1": "Orion",
    "B1": "Lyra",
    "C1": "Andromeda",
    "D1": "Cassiopeia",
    "E1": "Pegasus",
    "F1": "Phoenix",
    "A2": "Draco",
    "B2": "Cygnus",
    "C2": "Aquila",
    "D2": "Perseus",
    "E2": "Auriga",
    "F2": "Aries",
    "A3": "Vega",
    "B3": "Sirius",
    "C3": "Altair",
    "D3": "Deneb",
    "E3": "Rigel",
    "F3": "Antares",
    "A4": "Arcturus",
    "B4": "Capella",
    "C4": "Polaris",
    "D4": "Bellatrix",
    "E4": "Spica",
    "F4": "Regulus"
  };
  const photos = window.ADVENT_FOTOS || {};
  const testMode = window.ADVENT_TESTMODUS === true;
  const daySelect = document.getElementById('day');
  const board = document.getElementById('board');
  const feedback = document.getElementById('feedback');
  const progress = document.getElementById('progress');
  const previous = document.getElementById('previous');
  const next = document.getElementById('next');
  const overlay = document.getElementById('photo-overlay');
  const photoImage = document.getElementById('photo-image');
  const photoCaption = document.getElementById('photo-caption');
  const closePhoto = document.getElementById('close-photo');
  const unlockHint = document.getElementById('unlock-hint');
  const key = 'verschollene-blueten-geloest-v1';
  const gate = document.getElementById('password-gate');
  const page = document.getElementById('advent-page');
  // Versteckte Zahl als Tageshinweis: nur auf der Hauptseite an Tag 17.
  const day17Clue = document.createElement('span');
  day17Clue.id = 'day17-edge-clue';
  day17Clue.textContent = '21';
  day17Clue.setAttribute('aria-label', '21');
  day17Clue.hidden = true;
  document.querySelector('.game').appendChild(day17Clue);
  const passwordForm = document.getElementById('password-form');
  const passwordInput = document.getElementById('password-input');
  const passwordError = document.getElementById('password-error');
  // Nur eine spielerische Zugangssperre: In statischen GitHub-Seiten
  // sind Passwort und Dateien technisch öffentlich einsehbar.
  // Zugang gilt für diese Browser-Sitzung; bei neuer Sitzung erneut Passwort.
  function unlockPage() {
    gate.hidden = true;
    page.hidden = false;
    document.body.classList.add('access-granted');
    try { sessionStorage.setItem('advent-zugang-frei', '1'); } catch (_) {}
  }
  try { if (sessionStorage.getItem('advent-zugang-frei') === '1') unlockPage(); } catch (_) {}
  passwordForm.addEventListener('submit', event => {
    event.preventDefault();
    if (['quatsch', 'görög', 'ilgün'].includes(passwordInput.value.trim().toLocaleLowerCase('de-DE'))) {
      passwordError.textContent = '';
      unlockPage();
    } else {
      passwordError.textContent = 'Das ist leider noch nicht das richtige Geheimwort. ✧';
      passwordInput.select();
    }
  });
  let solved = {};
  try {
    const stored = JSON.parse(localStorage.getItem(key) || '{}');
    if (stored && typeof stored === 'object' && !Array.isArray(stored)) solved = stored;
  } catch (_) {}
  const dayMemoryKey = 'advent-ausgewaehlter-tag-v1';
  let day = 1;
  try { const remembered = Number(sessionStorage.getItem(dayMemoryKey)); if (Number.isInteger(remembered) && remembered >= 1 && remembered <= 24) day = remembered; } catch (_) {}
  let lastFocus = null;
  let allRevealed = false;
  const revealButton = document.getElementById('reveal-all');
  const testComplete = document.getElementById('test-complete');
  testComplete.hidden = !testMode;
  const testReset = document.getElementById('test-reset');
  if (testReset) testReset.hidden = !testMode;

  function availableDays() {
    if(window.ADVENT_ACCOUNT_ROLE==='owner')return 24;
    if(window.ADVENT_ACCOUNT_ROLE==='lena'&&window.ADVENT_PREVIEW)return sequentialLimit(24);
    return sequentialLimit(calendarDays());
  }
  function sequentialLimit(max){if(testMode)return max;let n=1;while(n<24&&solved[n]===answers[n])n++;return Math.min(max,n);}
  function calendarDays() {
    // Deutsche Zeit, unabhängig von der eingestellten Geräte-Zeitzone.
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit'
    }).formatToParts(new Date());
    const values = Object.fromEntries(parts.map(p => [p.type, p.value]));
    const year = Number(values.year), month = Number(values.month), date = Number(values.day);
    if (year > 2026 || (year === 2026 && month === 12 && date >= 24)) return 24;
    if (year === 2026 && month === 12) return Math.min(24, date);
    // Testmodus öffnet vor dem Advent die Tage 1 bis 10.
    return testMode ? 24 : 0;
  }

  function save() {
    try { localStorage.setItem(key, JSON.stringify(solved)); } catch (_) {}
  }

  function solvedFields() {
    // Bereits gelöste Felder sind auf ALLEN Tagen grün.
    return new Set(Object.keys(solved).filter(d => solved[d] === answers[d]).map(d => solved[d]));
  }

  const shell=overlay.querySelector('.reveal-shell');
  let photoRequest=0, activeRatio=0;
  function fitPhoto(ratio=activeRatio){if(!ratio)return;const w=Math.min(window.innerWidth*.86-30,460,Math.max(60,window.innerHeight-155)*ratio);shell.style.setProperty('--photo-width',Math.round(w)+'px');shell.style.setProperty('--photo-ratio',String(ratio));}
  window.addEventListener('resize',()=>fitPhoto());
  async function showPhoto(forDay, animated = true) {
    const info=photos[forDay];if(!info?.datei)return;
    const request=++photoRequest;lastFocus=document.activeElement;
    overlay.hidden=false;overlay.style.visibility='hidden';overlay.classList.remove('legendary-play');
    document.body.classList.add('photo-open');
    try{
      const img=await loadImage(info.datei);
      if(request!==photoRequest)return;
      activeRatio=img.naturalWidth/img.naturalHeight;fitPhoto();
      photoImage.src=img.src;
      if(photoImage.decode)try{await photoImage.decode()}catch(_){}
      if(request!==photoRequest)return;
      photoImage.alt='Erinnerungsfoto zum '+forDay+'. Dezember';
      photoCaption.textContent=info.text||'Unsere Erinnerung vom '+forDay+'. Dezember ♡';
      void overlay.offsetWidth;
      overlay.style.visibility='';
      if(animated)overlay.classList.add('legendary-play');
      closePhoto.focus();
    }catch(err){if(request!==photoRequest)return;hidePhoto();feedback.className='feedback error';feedback.textContent='Das Erinnerungsfoto konnte nicht geladen werden.';}
  }
  function hidePhoto(){
    ++photoRequest;overlay.hidden=true;overlay.style.visibility='';overlay.classList.remove('legendary-play');
    document.body.classList.remove('photo-open');photoImage.removeAttribute('src');
    if(lastFocus&&lastFocus.isConnected)lastFocus.focus();
  }

  function solvedPhotoFor(code) {
    const matching = Object.keys(solved)
      .map(Number)
      .sort((a, b) => a - b)
      .find(d => solved[d] === code && solved[d] === answers[d] && photos[d]?.datei);
    return matching || null;
  }

  function updateProgress() {
    const count = Object.keys(solved).filter(d => solved[d] === answers[d]).length;
    progress.textContent = localStorage.getItem('advent-language-v1') === 'en' ? `${count} of 24 secrets revealed` : `${count} von 24 Geheimnissen gelüftet`;
    document.getElementById('final-actions').hidden = count !== 24;
  }

  function refreshDays() {
    const max = availableDays();
    for (const option of daySelect.options) {
      const n = Number(option.value);
      option.disabled = n > max;
      option.textContent = localStorage.getItem('advent-language-v1') === 'en' ? `December ${n}${n >= 11 && n <= 13 ? 'th' : n % 10 === 1 ? 'st' : n % 10 === 2 ? 'nd' : n % 10 === 3 ? 'rd' : 'th'}${n > max ? ' 🔒' : ''}` : `${n}. Dezember${n > max ? ' 🔒' : ''}`;
    }
    daySelect.disabled = max === 0;
    if (max === 0) {
      unlockHint.textContent = 'Das erste Adventsrätsel öffnet sich am 1. Dezember 2026. ✧';
    } else if (testMode && new Date().getFullYear() <= 2026 && max === 24) {
      unlockHint.textContent = '✧ Testmodus: Alle 24 Tage sind zum Ausprobieren geöffnet.';
    } else {
      unlockHint.textContent = max < 24 ? `✧ Bis zum ${max}. Dezember freigeschaltet.` : '✧ Alle 24 Tage sind freigeschaltet.';
    }
    if (day > max && max > 0) day = max;
    return max;
  }

  function render() {
    const max = refreshDays();
    daySelect.value = String(day);
    day17Clue.hidden = day !== 17;
    previous.disabled = day <= 1 || max === 0;
    next.disabled = day >= max || max === 0;
    board.replaceChildren();
    const green = solvedFields();
    for (let row = 1; row <= 4; row++) {
      for (const col of ['A','B','C','D','E','F']) {
        const code = `${col}${row}`;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'cell';
        button.setAttribute('aria-label', `${starNames[code] || code}${green.has(code) ? ', bereits gelöst' : ''}`);
        const star = document.createElement('span');
        star.className = 'cell-star-name';
        star.textContent = starNames[code] || code;
        button.append(star);
        if (testMode) {
          const mappedDay = Object.keys(answers).find(d => answers[d] === code);
          if (mappedDay) {
            const hint = document.createElement('span');
            hint.className = 'cell-test-day';
            hint.textContent = '(' + mappedDay + ')';

            button.append(hint);
          }
        }
        button.disabled = max === 0;
        const photoDay = solvedPhotoFor(code);
        if (green.has(code)) {
          button.classList.add('solved');
          if (allRevealed && photoDay) {
            button.classList.add('mini-revealed');
            const thumbnail = document.createElement('img');
            thumbnail.className = 'mini-photo';
            thumbnail.src = photos[photoDay].datei;
            thumbnail.style.objectPosition = photos[photoDay].position || '50% 30%';
            thumbnail.alt = '';
            thumbnail.loading = 'lazy';
            button.appendChild(thumbnail);
            button.setAttribute('aria-label', `${starNames[code] || code}, Foto vom ${photoDay}. Dezember`);
          }
          const tick = document.createElement('span');
          tick.className = 'tick';
          tick.textContent = '✓';
          tick.setAttribute('aria-hidden', 'true');
          if (!allRevealed || !photoDay) button.appendChild(tick);
        }
        button.addEventListener('click', () => {
          if (availableDays() < day) { render(); return; }
          if(day===24&&!solved[24]&&code!==answers[24]){feedback.className='feedback error';feedback.textContent='Noch nicht ganz – folge den Sternen erneut. ✧';return;}
          // Das grüne Feld kann auf jedem Tag erneut angetippt werden.
          if (green.has(code)) {
            const matchingDay = solvedPhotoFor(code);
            if (matchingDay) showPhoto(matchingDay, !allRevealed);
            else {
              feedback.className = 'feedback success';
              feedback.textContent = '✧ Dieses Feld hast du bereits entdeckt. ✧';
            }
            return;
          }
          if (solved[day]) {
            feedback.className = 'feedback success';
            feedback.textContent = '✧ Dieses Tagesrätsel hast du bereits gelöst. ✧';
            return;
          }
          if (code === answers[day]) {
            solved[day] = code;
            save();
            feedback.className = 'feedback success';
            feedback.textContent = '✧ Richtig! Ein weiteres Geheimnis ist gelüftet. ✧';
            render();
            showPhoto(day);
            document.dispatchEvent(new CustomEvent('advent-star-solved',{detail:{day}}));
          } else {
            button.classList.add('wrong');
            feedback.className = 'feedback error';
            feedback.textContent = 'Noch nicht ganz – folge den Sternen erneut. ✧';
          }
        });
        board.appendChild(button);
      }
    }
    updateProgress();
    revealButton.setAttribute('aria-pressed', String(allRevealed));
    revealButton.textContent = allRevealed ? '✧ Wieder zudecken ✧' : '✧ Alles aufdecken ✧';
  }

  function setDay(value) {
    const max = refreshDays();
    if (!max) { render(); return; }
    day = Math.max(1, Math.min(max, Number(value) || 1));
    try { sessionStorage.setItem(dayMemoryKey, String(day)); } catch (_) {}
    feedback.className = 'feedback';
    feedback.textContent = solved[day]
      ? '✧ Dieses Geheimnis hast du bereits gelüftet. ✧'
      : '✧ Die Sterne warten auf deine Entdeckung. ✧';
    render();
  }

  for (let i = 1; i <= 24; i++) {
    const option = document.createElement('option');
    option.value = String(i);
    daySelect.appendChild(option);
  }
  revealButton.addEventListener('click', () => {
    if (!allRevealed) {
      const hasPhoto = Object.keys(solved).some(d =>
        solved[d] === answers[d] && photos[d]?.datei
      );
      if (!hasPhoto) {
        feedback.className = 'feedback';
        feedback.textContent = '✧ Es gibt noch nichts zum Aufdecken. ✧';
        return;
      }
    }
    allRevealed = !allRevealed;
    render();
    feedback.className = 'feedback success';
    feedback.textContent = allRevealed
      ? '✧ Deine bisherigen Erinnerungen sind aufgedeckt. ✧'
      : '✧ Die Erinnerungen sind wieder zugedeckt. ✧';
  });

  if(testMode) document.addEventListener('click',e=>{
    const cell=e.target.closest('#board .cell');if(!cell||availableDays()<day)return;
    e.stopImmediatePropagation();e.preventDefault();
    const index=Array.from(board.children).indexOf(cell);
    const code='ABCDEF'[index%6]+(Math.floor(index/6)+1);
    if(day===24&&!solved[24]&&code!==answers[24]){feedback.className='feedback error';feedback.textContent='Noch nicht ganz – folge den Sternen erneut. ✧';return;}
    if(solvedFields().has(code)){const d=solvedPhotoFor(code);if(d)showPhoto(d,!allRevealed);if(day===24&&code===answers[24])document.dispatchEvent(new CustomEvent('advent-star-solved',{detail:{day:24}}));return;}
    if(solved[day]){feedback.className='feedback success';feedback.textContent='✧ Dieses Tagesrätsel hast du bereits gelöst. ✧';return;}
    if(code!==answers[day]){cell.classList.add('wrong');feedback.className='feedback error';feedback.textContent='Noch nicht ganz – folge den Sternen erneut. ✧';return;}
    solved[day]=code;save();render();showPhoto(day);
    feedback.className='feedback success';feedback.textContent='✧ Richtig! Ein weiteres Geheimnis ist gelüftet. ✧';
    document.dispatchEvent(new CustomEvent('advent-star-solved',{detail:{day}}));
  },true);
  testComplete.addEventListener('click', () => {
    if (!testMode || !confirm('Alle 24 Rätsel für den Collage-Test als gelöst markieren?')) return;
    for (let i=1; i<=24; i++) solved[i] = answers[i];
    save(); allRevealed = true; render();
    feedback.className = 'feedback success';
    feedback.textContent = '✧ Alle 24 Erinnerungen sind zum Testen freigeschaltet. ✧';
  });

  if (testReset) testReset.addEventListener('click', () => {
    if (!testMode || !confirm('Testfortschritt vollständig zurücksetzen? Alle grünen Felder, die Reisekarte und die Blumenvase beginnen wieder bei null.')) return;
    solved = {};
    try {
      // Alle eigenständigen Tagesrätsel speichern ihren Fortschritt separat.
      // Auch ältere Versionsschlüssel entfernen, damit kein gelöstes Rätsel übrig bleibt.
      for (let i = localStorage.length - 1; i >= 0; i--) {
        const storedKey = localStorage.key(i);
        if (storedKey && (
          (storedKey.startsWith('advent-') && storedKey !== 'advent-language-v1') ||
          storedKey.startsWith('luminara-orakel-') ||
          storedKey === key ||
          storedKey === 'advent_blumen_gefunden'
        )) localStorage.removeItem(storedKey);
      }
    } catch (_) {}
    allRevealed = false;
    day = 1;
    try { sessionStorage.removeItem(dayMemoryKey); } catch (_) {}
    if (!overlay.hidden) hidePhoto();
    feedback.className = 'feedback';
    feedback.textContent = '✧ Zurück am Anfang unserer Reise. ✧';
    render();
    // Die Reise- und Blumenansichten lesen denselben gespeicherten Fortschritt.
    // Ein vollständiger Neustart setzt auch eventuell noch offene Ansichten zurück.
    location.reload();
  });

  previous.addEventListener('click' , () => setDay(day - 1));
  next.addEventListener('click', () => setDay(day + 1));
  daySelect.addEventListener('change', () => setDay(daySelect.value));
  closePhoto.addEventListener('click', hidePhoto);
  overlay.addEventListener('click', event => { if (event.target === overlay) hidePhoto(); });
  document.addEventListener('keydown', event => {
    if (overlay.hidden) return;
    if (event.key === 'Escape') hidePhoto();
    if (event.key === 'Tab') { event.preventDefault(); closePhoto.focus(); }
  });
  // Falls die Seite über Mitternacht geöffnet bleibt, wird die Tagesfreigabe aktualisiert.
  document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });
  window.setInterval(() => render(), 60000);
  const collageView = document.getElementById('collage-view');
  const collagePreview = document.getElementById('collage-preview');
  const collageStatus = document.getElementById('collage-status');
  const shareCollage = document.getElementById('share-collage');
  const downloadCollage = document.getElementById('download-collage');
  let collageBlob = null;
  let collageUrl = null;

  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error(`Foto konnte nicht geladen werden: ${url}`));
      img.src = url;
    });
  }

  function roundedRect(ctx,x,y,w,h,r) {
    ctx.beginPath(); ctx.roundRect(x,y,w,h,r);
  }
  function drawCover(ctx,img,x,y,w,h) {
    const ratio=Math.max(w/img.width,h/img.height);
    const sw=w/ratio,sh=h/ratio;
    ctx.drawImage(img,(img.width-sw)/2,(img.height-sh)/2,sw,sh,x,y,w,h);
  }
  function flower(ctx,x,y,scale=1) {
    ctx.save();ctx.translate(x,y);ctx.scale(scale,scale);
    ctx.fillStyle='#d5a9a1';
    for(let p=0;p<5;p++) {
      ctx.rotate(Math.PI*2/5);ctx.beginPath();ctx.ellipse(0,-16,10,18,0,0,Math.PI*2);ctx.fill();
    }
    ctx.fillStyle='#c79a4e';ctx.beginPath();ctx.arc(0,0,7,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }
  function leaf(ctx,x,y,rotation) {
    ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.fillStyle='#9aab83';
    ctx.beginPath();ctx.ellipse(0,0,9,20,.4,0,Math.PI*2);ctx.fill();ctx.restore();
  }
  // Eine zusätzliche, weiche Illustration in der Mitte und am unteren Rand:
  // Alle Ausschnitte stammen aus dem vorhandenen Reisehintergrund.
  function drawSoftMotif(ctx, source, sx, sy, sw, sh, dx, dy, dw, dh, opacity) {
    ctx.save();
    ctx.globalAlpha = opacity;
    const buffer = document.createElement('canvas');
    buffer.width = Math.round(dw);
    buffer.height = Math.round(dh);
    const b = buffer.getContext('2d');
    b.drawImage(source, sx, sy, sw, sh, 0, 0, buffer.width, buffer.height);
    b.globalCompositeOperation = 'destination-in';
    const fade = b.createRadialGradient(buffer.width/2, buffer.height/2, buffer.width*.06,
                                         buffer.width/2, buffer.height/2, Math.max(buffer.width,buffer.height)*.60);
    fade.addColorStop(0,'rgba(0,0,0,1)');
    fade.addColorStop(.55,'rgba(0,0,0,.78)');
    fade.addColorStop(1,'rgba(0,0,0,0)');
    b.fillStyle = fade;
    b.fillRect(0,0,buffer.width,buffer.height);
    ctx.drawImage(buffer,dx,dy,dw,dh);
    ctx.restore();
  }

  async function createCollage(high=false) {
    const urls = Array.from({length:24},(_,i)=>photos[i+1]?.datei);
    if(urls.some(url=>!url)) throw new Error('Noch nicht allen 24 Tagen ist ein Foto zugeordnet.');
    const unique=[...new Set(urls)];
    const loaded=await Promise.all(unique.map(loadImage));
    const images=Object.fromEntries(unique.map((url,i)=>[url,loaded[i]]));
    // Eigenständiges vollflächiges Reisebild, nicht nur dekorierte Ränder.
    const travelBackground=await loadImage('collage-reise-maerchenhaft.webp');
    await document.fonts.load('79px "Great Vibes"');
    function render(c){
      const W=1500,H=2000;
      c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';
    drawCover(c,travelBackground,0,0,W,H);
    // Der Pergamentschleier ist bereits gleichmäßig in der Bilddatei enthalten.
    // Keine zusätzliche Aufhellung, die Titel oder Zwischenräume verfälscht.

    c.textAlign='center';c.textBaseline='middle';
    c.fillStyle='#754522';c.shadowColor='rgba(255,248,233,.9)';c.shadowBlur=12;

    c.font='79px "Great Vibes",cursive';
    c.fillText('Das Geheimnis der',W/2,132);
    c.fillText('verschollenen Blüten',W/2,215);
    c.shadowBlur=0;
    c.fillStyle='#a77a43';c.font='30px Georgia,serif';
    c.fillText('❦   ✧   ❦',W/2,284);

    // Compact masonry: equal-area cards, independently staggered columns.
    const border=8,bottom=17,gap=18,top=329,margin=48;
    const entries=urls.map((url,i)=>({img:images[url],i,ratio:images[url].naturalWidth/images[url].naturalHeight}));
    // Search balanced columns of six to eight photos; fit each column tightly.
    let best=null;
    for(const n of [4,5]){
      const cols=Array.from({length:n},()=>({items:[],load:0}));
      for(const e of [...entries].sort((a,b)=>1/b.ratio-1/a.ratio)){
        const col=cols.reduce((a,b)=>a.load<b.load?a:b);
        col.items.push(e);col.load+=1/e.ratio;
      }
      for(const col of cols)col.items.sort((a,b)=>a.i-b.i);
      const width=(W-2*margin-(n-1)*gap)/n;
      const available=H-top-margin;
      const heights=cols.map(col=>col.items.reduce((sum,e)=>sum+(width-2*border)/e.ratio+border+bottom,0)+(col.items.length-1)*gap);
      const score=Math.abs(Math.log(Math.max(...heights)/available))+Math.abs(Math.log(Math.min(...heights)/available));
      if(!best||score<best.score)best={cols,width,heights,score};
    }
    const {cols,width,heights}=best;
    // All cards have a common target photo area, with a bounded size variation.
    // Fit columns to the full available height using proportional heights.
    const available=H-top-margin;
    const plans=cols.map((col,k)=>{const offset=[0,12,4,18,8][k],space=available-offset-8-col.items.length*(border+bottom)-(col.items.length-1)*gap,weights=col.items.map(e=>e.i===2?0.48:1/Math.sqrt(e.ratio)),sum=weights.reduce((a,b)=>a+b,0);return {space,weights,sum,heights:weights.map(w=>space*w/sum)}});
    const smallestOther=Math.min(...cols.flatMap((col,k)=>col.items.map((e,j)=>e.i===2?Infinity:plans[k].heights[j])));
    for(let k=0;k<cols.length;k++){
      const col=cols[k],x=margin+k*(width+gap);
      const offset=[0,12,4,18,8][k];
      const inner=available-offset-8;
      const photoHeight=inner-col.items.length*(border+bottom)-(col.items.length-1)*gap;
      const weights=col.items.map(e=>e.i===2?0.48:1/Math.sqrt(e.ratio));
      const sum=weights.reduce((a,b)=>a+b,0);
      const special=col.items.findIndex(e=>e.i===2),raw=weights.map(w=>photoHeight*w/sum);if(special>=0&&raw.length>1){const target=Math.min(raw[special],smallestOther*.78),extra=raw[special]-target;raw[special]=target;for(let j=0;j<raw.length;j++)if(j!==special)raw[j]+=extra/(raw.length-1)}
      let y=top+offset;
      for(let j=0;j<col.items.length;j++){
        const e=col.items[j],ph=raw[j],ch=ph+border+bottom;
        c.save();c.shadowColor='rgba(69,45,28,.25)';c.shadowBlur=10;c.shadowOffsetY=4;
        const cardWidth=e.i===2?width*.78:width,cardX=x+(width-cardWidth)/2;
        c.fillStyle='#fffaf1';c.fillRect(cardX,y,cardWidth,ch);
        c.shadowColor='transparent';c.shadowBlur=0;c.shadowOffsetY=0;
        // Cover fit avoids gaps and tiny images; preserve proportions.
        drawCover(c,e.img,cardX+border,y+border,cardWidth-2*border,ph);
        c.restore();y+=ch+gap;
      }
    }

    }
    // High resolution export is encoded in strips, never displayed in the page.
    if(high && typeof CompressionStream==='function') for(const [width,height] of [[6000,8000],[4000,5333]]){
      const band=128,pad=64;
      const table=Uint32Array.from({length:256},(_,i)=>{let v=i;for(let j=0;j<8;j++)v=v&1?0xedb88320^(v>>>1):v>>>1;return v>>>0});
      function chunk(name,data){const out=new Uint8Array(data.length+12),dv=new DataView(out.buffer);dv.setUint32(0,data.length);for(let i=0;i<4;i++)out[4+i]=name.charCodeAt(i);out.set(data,8);let crc=0xffffffff;for(let i=4;i<out.length-4;i++)crc=table[(crc^out[i])&255]^(crc>>>8);dv.setUint32(out.length-4,(crc^0xffffffff)>>>0);return out;}
      const header=new Uint8Array(13),dv=new DataView(header.buffer);dv.setUint32(0,width);dv.setUint32(4,height);header[8]=8;header[9]=2;
      const parts=[new Uint8Array([137,80,78,71,13,10,26,10]),chunk('IHDR',header)];
      const stream=new CompressionStream('deflate'),writer=stream.writable.getWriter(),reader=stream.readable.getReader();
      const consume=(async()=>{while(true){const {value,done}=await reader.read();if(done)break;parts.push(chunk('IDAT',value));}})();
      const tile=document.createElement('canvas');tile.width=width;tile.height=band+2*pad;
      try{const ctx=tile.getContext('2d',{willReadFrequently:true,alpha:false});if(!ctx)throw Error('Canvas unavailable');
        for(let y=0;y<height;y+=band){const n=Math.min(band,height-y);ctx.setTransform(width/1500,0,0,height/2000,0,pad-y);render(ctx);const pixels=ctx.getImageData(0,pad,width,n).data;const raw=new Uint8Array(n*(width*3+1));for(let j=0;j<n;j++){let dest=j*(width*3+1);raw[dest++]=1;let R=0,G=0,B=0;for(let x=0;x<width;x++){const i=(j*width+x)*4;raw[dest++]=pixels[i]-R;raw[dest++]=pixels[i+1]-G;raw[dest++]=pixels[i+2]-B;R=pixels[i];G=pixels[i+1];B=pixels[i+2];}}await writer.write(raw);await new Promise(resolve=>setTimeout(resolve,0));}
        await writer.close();await consume;parts.push(chunk('IEND',new Uint8Array(0)));return new Blob(parts,{type:'image/png'});
      }catch(e){await writer.abort(e).catch(()=>{});await consume.catch(()=>{});console.warn('High resolution fallback',e);}finally{tile.width=tile.height=1;}
    }
    const canvas=document.createElement('canvas');canvas.width=high?3456:1500;canvas.height=high?4608:2000;
    const c=canvas.getContext('2d');c.scale(canvas.width/1500,canvas.height/2000);render(c);
    try{return await new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(new Error('Bild konnte nicht erstellt werden.')),'image/png'));}
    finally{canvas.width=canvas.height=1;}

  }

  let exportBlob=null,exportUrl=null,exportPending=false,collageGeneration=0;
  function clearExport(){exportBlob=null;if(exportUrl)URL.revokeObjectURL(exportUrl);exportUrl=null;downloadCollage.removeAttribute('href');}
  async function prepareExport(){
    if(exportPending)return false;
    exportPending=true;const generation=collageGeneration;
    shareCollage.disabled=true;collageStatus.hidden=false;collageStatus.textContent='Dein hochauflösendes Erinnerungsbild wird erstellt …';
    try{const blob=await createCollage(true);if(generation!==collageGeneration)return false;exportBlob=blob;exportUrl=URL.createObjectURL(blob);downloadCollage.href=exportUrl;collageStatus.textContent='Dein Druckbild ist fertig. Tippe erneut auf Sichern / Teilen oder Herunterladen.';return true;}
    catch(e){if(generation===collageGeneration)collageStatus.textContent='Erstellung fehlgeschlagen. Bitte erneut versuchen.';return false;}
    finally{exportPending=false;if(generation===collageGeneration)shareCollage.disabled=false;}
  }
  downloadCollage.addEventListener('click',async e=>{if(exportBlob)return;e.preventDefault();if(collageBlob)await prepareExport();});
  document.getElementById('open-collage').addEventListener('click', async () => {
    const count=Object.keys(solved).filter(d=>solved[d]===answers[d]).length;
    if(count!==24) return;
    if(exportPending)return;collageGeneration++;clearExport();collageBlob=null;collagePreview.removeAttribute('src');if(collageUrl)URL.revokeObjectURL(collageUrl);collageUrl=null;
    page.hidden=true;collageView.hidden=false;
    collageStatus.hidden=false;collageStatus.textContent='Dein Erinnerungsbild wird vorbereitet …';
    collagePreview.hidden=true;shareCollage.disabled=true;
    window.scrollTo(0,0);
    try {
      collageBlob=await createCollage();
      if(collageUrl) URL.revokeObjectURL(collageUrl);
      collageUrl=URL.createObjectURL(collageBlob);
      collagePreview.src=collageUrl;collagePreview.hidden=false;
      downloadCollage.removeAttribute('href');
      collageStatus.hidden=true;shareCollage.disabled=false;
    } catch(error) {
      collageStatus.textContent=error.message;
    }
  });
  document.getElementById('back-collage').addEventListener('click',()=>{
    collageGeneration++;clearExport();collageBlob=null;collagePreview.removeAttribute('src');if(collageUrl)URL.revokeObjectURL(collageUrl);collageUrl=null;
    collageView.hidden=true;page.hidden=false;window.scrollTo(0,0);
  });
  shareCollage.addEventListener('click',async()=>{
    if(!collageBlob)return;
    if(!exportBlob){await prepareExport();return;}
    const file=new File([exportBlob],'Das-Geheimnis-der-verschollenen-Blueten.png',{type:'image/png'});
    try {
      if(navigator.share && navigator.canShare?.({files:[file]})) {
        await navigator.share({files:[file],title:'Das Geheimnis der verschollenen Blüten'});
      } else {
        collageStatus.hidden=false;
        collageStatus.textContent='Nutze „Bild herunterladen“ für die hochauflösende Datei.';
      }
    } catch(error) {
      if(error.name!=='AbortError') {
        collageStatus.hidden=false;
        collageStatus.textContent='Teilen nicht möglich. Verwende „Bild herunterladen“ für die hochauflösende Datei.';
      }
    }
  });

  setDay(day);
})();

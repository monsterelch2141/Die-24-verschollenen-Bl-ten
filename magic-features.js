(() => {
'use strict';
const stops=[
['Berufsschule','🏫','Hier begann alles.'],['Sterne über Hilgenroth','🌌','Ein Sternenhimmel und ein Auto mit eigenen Plänen.'],['Unsere erste Rose','🌹','Der Parkplatz, an dem aus Nähe Liebe wurde.'],['Winter in Wallmenroth','🏡','Ein warmes Zuhause mitten im Winter.'],['Monets Garten & Flora','🪷','Köln in voller Blüte.'],['Keramik in Frankfurt','🎨','Unsere selbst gestalteten Erinnerungen.'],['Zoo & Schokolade','🦒','Ein Tag voller Entdeckungen in Köln.'],['Brügge im Juni','🛶','Grachten und Sommerzauber.'],['Unser Herzanhänger','💗','Ein Herz, das uns begleitet.'],['Blumensamen-Advent','🌱','24 kleine Versprechen, die wachsen.'],['Paris im November','🗼','Lichter in der Stadt der Liebe.'],['IHK-Abschlussprüfung','📜','Ein großer Meilenstein.'],['Skifahren in Willingen','⛷️','Gemeinsam durch den Schnee.'],['FC Köln gegen Inter U19','🏟️','Fußballfieber im RheinEnergieSTADION.'],['London im April','🎡','Eine Reise über den Ärmelkanal.'],['WM 2026','🏆','Ein Sommer voller Fußball.'],['Mailand im Juni','⛪','Zwischen Dom und italienischem Leben.'],['Comer See im Juni','⛵','Ein See wie aus einem Märchen.'],['Berlin im Juli','🐻','Ein neues Kapitel in der Hauptstadt.'],['Hochzeit von Laura & Silas','💍','Ein Fest der Liebe.'],['Wandern im Allgäu','🏔️','Hand in Hand durch die Berge.'],['Zakynthos im September','🏝️','Türkisblaues Meer und Sonnenlicht.'],['Luis’ Köln-Marathon','🏅','Ein besonderer Zieleinlauf.'],['Brügger Weihnachtsmarkt','🎄','Weihnachtslichter zum Abschluss unserer 24 Stationen.']];
const intro=['Du bist mein schönster Zufall.','Mit dir wird sogar ein Umweg zum Abenteuer.','Ein kleines Geheimnis: Ich würde dich wieder wählen.','Manche Sterne leuchten nur, weil du da bist.','Unsere Geschichte ist mein Lieblingsmärchen.','Du machst aus gewöhnlichen Tagen Erinnerungen.','In deiner Nähe fühlt sich die Welt wärmer an.','Die schönsten Reisen beginnen mit einem Lächeln.','Jeder neue Tag mit dir ist ein Geschenk.','Manchmal denke ich an unser erstes Treffen und lächle.','Ich würde auch im größten Schneesturm nach dir suchen.','Dein Lachen ist mein liebster Zauberspruch.','Zwei Quatschis, tausend Geschichten.','Mit dir ist sogar Warten ein bisschen schöner.','Unsere Liebe passt in keine Schneekugel.'];
const ending=[' ✧ Und das ist erst der Anfang.',' ♡ Für immer ein bisschen Quatsch.',' ✨ Die Sterne wissen es längst.',' 🌸 Noch eine Blüte für uns.',' ❄️ Selbst im Winter blüht unser Glück.',' 💫 Ein Wunsch, der wahr geworden ist.',' ♡ Heute und an allen anderen Tagen.',' ✨ Das bleibt unser kleines Geheimnis.',' 🌹 Ich schicke dir ein unsichtbares Küsschen.',' 💛 Und irgendwo lächelt das Schicksal.'];

/* Kleine handgezeichnete Wahrzeichen im Aquarell-Stil statt Emoji-Platzhaltern. */
const motifs=['school','stars','rose','cottage','garden','pottery','zoo','canal','heart','seeds','tower','diploma','ski','stadium','clock','cup','cathedral','lake','gate','wedding','mountains','island','runner','christmas'];
function landmark(type){
 const common='<path d="M5 72Q45 65 85 72" fill="none" stroke="#a7a16f" stroke-width="2"/>';
 const parts={
 school:'<path d="M17 66V30L45 14 73 30V66Z" fill="#e5b38d"/><path d="M10 31L45 9 80 31" fill="none" stroke="#82583b" stroke-width="5"/><path d="M37 66V47H53V66" fill="#8e674c"/><path d="M23 37h10v11H23zm34 0h10v11H57" fill="#c5e1e5"/>',
 stars:'<path d="M12 64Q44 48 77 65" stroke="#5c6d91" stroke-width="4" fill="none"/><path d="M21 65V54H69V65" fill="#c9a777"/><path d="M45 17l3 8 9 1-7 6 2 9-7-5-7 5 2-9-7-6 9-1z" fill="#e8bb55"/><circle cx="19" cy="21" r="3" fill="#fff1a0"/><circle cx="68" cy="13" r="3" fill="#fff1a0"/>',
 rose:'<path d="M45 67V37" stroke="#64865a" stroke-width="4"/><path d="M44 53q-20-16-19 0 11 8 19 0m2-9q20-16 19 0-12 9-19 0" fill="#7eac75"/><path d="M44 41C19 33 31 10 45 19 60 7 73 32 44 41" fill="#cf6374"/><path d="M36 26q10-9 17 1-2 9-12 7" stroke="#8e394d" fill="none" stroke-width="3"/>',
 cottage:'<path d="M20 66V34L45 19 70 34V66Z" fill="#d8b78f"/><path d="M14 36L45 12 77 36" fill="none" stroke="#8b6b57" stroke-width="6"/><path d="M40 66V48H52V66" fill="#927457"/><path d="M24 40h12v12H24m32-12h10v12H56" fill="#dce9e7"/><path d="M12 16l-4 8m70-14-6 9" stroke="#fff" stroke-width="5"/>',
 garden:'<path d="M12 65Q45 40 78 65" fill="#9ab88b"/><path d="M45 62V29M29 58V40M62 59V38" stroke="#668956" stroke-width="3"/><g fill="#d88ca6"><circle cx="45" cy="26" r="12"/><circle cx="29" cy="37" r="9"/><circle cx="62" cy="35" r="10"/></g><g fill="#f9d07e"><circle cx="45" cy="26" r="4"/><circle cx="29" cy="37" r="3"/><circle cx="62" cy="35" r="3"/></g>',
 pottery:'<path d="M25 30h40q-4 13-8 18v16q-12 8-24 0V48q-5-5-8-18" fill="#b5d1d5" stroke="#7c8e92" stroke-width="2"/><ellipse cx="45" cy="30" rx="20" ry="5" fill="#f6e6d2"/><path d="M34 50q11-14 22 0" fill="none" stroke="#b78e9e" stroke-width="5"/>',
 zoo:'<path d="M12 63h66M17 63V24h56v39" stroke="#ad8961" stroke-width="4" fill="none"/><path d="M17 25q28-27 56 0" stroke="#ad8961" stroke-width="4" fill="none"/><path d="M33 60V44q12-12 24 0v16" fill="#c2d8b2"/><circle cx="43" cy="36" r="5" fill="#c3a16d"/><circle cx="53" cy="36" r="5" fill="#c3a16d"/>',
 canal:'<path d="M9 62h72" stroke="#86b8c3" stroke-width="8"/><path d="M17 58V30h20v28M47 58V18h25v40" fill="#d8a78c" stroke="#a57962" stroke-width="2"/><path d="M14 31l13-11 13 11M44 19l15-11 16 11" stroke="#8b5c4d" fill="none" stroke-width="4"/><path d="M25 64q20 13 42 0" stroke="#7d9eb0" fill="none" stroke-width="2"/>',
 heart:'<path d="M45 65C-5 33 23 10 45 30 67 10 95 33 45 65Z" fill="#df8fa0" stroke="#b86576" stroke-width="3"/><path d="M39 36q-10-8-15 4" stroke="#fff4ec" stroke-width="4" fill="none"/>',
 seeds:'<path d="M20 60h50V26H20Z" fill="#e5c997" stroke="#b78e5c" stroke-width="2"/><path d="M44 52V32M44 43q-13-13-16-1 8 8 16 1m0-6q14-13 17-1-9 8-17 1" fill="#91af72" stroke="#6b905e" stroke-width="2"/>',
 tower:'<path d="M45 9L28 67h34L45 9M36 43h18M32 55h26M39 30h12" fill="none" stroke="#8b7768" stroke-width="4"/><path d="M20 68h50" stroke="#8b7768" stroke-width="5"/>',
 diploma:'<rect x="15" y="20" width="60" height="44" rx="4" fill="#f4e6c9" stroke="#a78659" stroke-width="3"/><path d="M26 31h37M26 39h31" stroke="#bb9d72" stroke-width="2"/><circle cx="58" cy="53" r="8" fill="#bd6f6c"/><path d="M53 60l-4 12 9-5 8 5-3-12" fill="#bd6f6c"/>',
 ski:'<path d="M5 63l24-38 13 20 15-30 28 48" fill="#c9dfe2" stroke="#8aa7af" stroke-width="2"/><path d="M9 70h74" stroke="#e7f5f3" stroke-width="5"/><path d="M37 39l12 8-8 10" stroke="#ac665e" stroke-width="4" fill="none"/><circle cx="34" cy="34" r="5" fill="#ac665e"/>',
 stadium:'<ellipse cx="45" cy="56" rx="35" ry="16" fill="#8bb58a" stroke="#9a8974" stroke-width="6"/><path d="M10 55V30h70v25" fill="none" stroke="#a99b8a" stroke-width="5"/><path d="M26 30v-8m38 8v-8" stroke="#d5c09c" stroke-width="4"/><circle cx="45" cy="55" r="6" fill="#f5f5ef"/>',
 clock:'<path d="M32 69V15l13-8 13 8v54" fill="#d8b995" stroke="#8c6b55" stroke-width="3"/><circle cx="45" cy="32" r="11" fill="#f9f0d9" stroke="#8c6b55" stroke-width="2"/><path d="M45 24v8l6 4" stroke="#8c6b55" stroke-width="2" fill="none"/>',
 cup:'<path d="M45 17l9 7v14q-1 15-9 20-8-5-9-20V24Z" fill="#e5c16e" stroke="#a8823b" stroke-width="3"/><path d="M36 28H19q-2 17 17 17m18-17h17q2 17-17 17M45 58v10m-13 0h26" stroke="#a8823b" stroke-width="4" fill="none"/>',
 cathedral:'<path d="M15 68V25l8-17 8 17v43M59 68V25l8-17 8 17v43M30 68V37h30v31" fill="#e2c9aa" stroke="#937960" stroke-width="2"/><path d="M18 31h10m34 0h10M45 37V18M38 23h14" stroke="#937960" stroke-width="3"/><path d="M40 68V50h10v18" fill="#a18c79"/>',
 lake:'<path d="M6 52q18-23 34-3 17-30 43 3" fill="#9ab1a3"/><path d="M5 59q22-8 42 0t38 0M5 68q22-8 42 0t38 0" stroke="#7eb4c6" stroke-width="4" fill="none"/><path d="M48 49V22l18 27Z" fill="#f7e4c6" stroke="#a4a18d"/><path d="M35 51h38l-9 7H43Z" fill="#b88f70"/>',
 gate:'<path d="M14 65h62M19 64V30h52v34M15 30h60M24 29V15h42v14M35 64V40h20v24" fill="#d9b894" stroke="#98785a" stroke-width="3"/><path d="M42 42v22m7-22v22" stroke="#98785a" stroke-width="2"/>',
 wedding:'<path d="M17 69V32Q45-7 73 32v37" stroke="#b8a080" stroke-width="5" fill="none"/><path d="M17 35q14-9 17-2m39 2q-14-9-17-2" stroke="#8da778" stroke-width="6"/><path d="M45 57C20 42 37 29 45 40 53 29 70 42 45 57" fill="#d996a7"/>',
 mountains:'<path d="M5 66l23-40 12 18 15-31 31 53Z" fill="#9db8aa"/><path d="M19 42l9-16 9 15m9-10 9-18 13 22" fill="#f3f3e8"/><path d="M5 68h81" stroke="#83a3a2" stroke-width="4"/>',
 island:'<path d="M5 64q20-8 40 0t40 0" stroke="#77bdc7" stroke-width="6" fill="none"/><path d="M25 61q20-20 44 0" fill="#dfcf9c"/><path d="M47 56V21m0 8q-25-17-26 0 18 10 26 0m0-8q22-13 27 3-15 10-27-3" fill="#7ca67c" stroke="#5f865f" stroke-width="2"/>',
 runner:'<circle cx="52" cy="17" r="7" fill="#d6a17f"/><path d="M48 26l-12 19 17 5 12 18M36 45L18 64M45 31l17 5 9-10M38 35l-14-6" stroke="#ad6b5e" stroke-width="6" stroke-linecap="round" fill="none"/>',
 christmas:'<path d="M45 12L18 59h54Z" fill="#7f9e75"/><path d="M45 26L25 62h40Z" fill="#648866"/><path d="M45 7l3 7 8 1-6 5 2 8-7-4-7 4 2-8-6-5 8-1Z" fill="#d6b05a"/><path d="M42 62v10h6V62" fill="#a17b5e"/><g fill="#d98c8d"><circle cx="36" cy="44" r="4"/><circle cx="55" cy="51" r="4"/><circle cx="44" cy="57" r="4"/></g>'
 };
 return '<svg viewBox="0 0 90 80" class="landmark-svg" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">'+(parts[type]||parts.heart)+common+'</svg>';
}
/* Blumen werden aus einzelnen SVG-Blütenblättern, Stielen und Blättern gezeichnet. */
const palette=['#cf6475','#e6b64b','#df8ba9','#f3e8d2','#8e78b6','#e2a4ae','#df745b','#779fc8','#e7a254','#f0e1cb','#d88a9a','#a38cc8','#e6b84e','#d994b0','#f3ebd5','#c46e66','#e4a5bc','#d97788','#8b8ac3','#e7a6b5','#d5a33e','#f0eee1','#e8a7b9','#e47b69'];
function flowerSvg(d){
 const color=palette[(d-1)%24],petals= d%5===0?7:d%3===0?10:8;
 let petalsSvg='';for(let j=0;j<petals;j++){petalsSvg+='<ellipse cx="50" cy="22" rx="'+(d%4===0?7:10)+'" ry="'+(d%4===0?20:17)+'" fill="'+color+'" stroke="#ffffff88" stroke-width="1.2" transform="rotate('+(j*360/petals)+' 50 50)"/>';}
 return '<svg viewBox="0 0 100 160" class="real-flower" aria-hidden="true"><path d="M50 52Q38 101 50 155" stroke="#698e5a" stroke-width="5" fill="none"/><path d="M48 111Q12 73 16 110Q28 124 48 111M50 128Q84 91 86 123Q72 141 50 128" fill="#8ba979"/><g>'+petalsSvg+'<circle cx="50" cy="50" r="12" fill="'+(d%3===0?'#d5a04c':'#f0c45c')+'" stroke="#b98b4b" stroke-width="2"/><circle cx="46" cy="47" r="3" fill="#fff1c1"/></g></svg>';
}


const root=document.getElementById('advent-page'),board=document.getElementById('board');
if(!root||!board)return;
const key='verschollene-blueten-geloest-v1';
const points=Array.from({length:24},(_,i)=>{const row=Math.floor(i/4),col=i%4;return [12+(row%2?3-col:col)*25.3,20+row*12.7]});
const flowerKinds=['rose','sunflower','dahlia','hydrangea','ranunculus','daisy','lavender','lily','tulip','cosmos','peony','bluebell','orchid','poppy','marigold','lilyvalley','chrysanthemum','aster','zinnia','hyacinth','carnation','bird','anemone','forgetmenot'];
const colors=['#d73f55','#eab833','#ed86aa','#619acb','#e58d36','#fff6dc','#9974bd','#ef947e','#e66669','#e4a0d1','#ec9caf','#6588c8','#f3e8dd','#ca4d48','#d9a333','#f9f8e9','#d77c9c','#ac8fda','#e0a4bb','#7d9ec5','#d7879d','#f6a442','#e7c8e8','#6ca1d8'];
function days(){let s={};try{s=JSON.parse(localStorage.getItem(key)||'{}')}catch{}return Array.from({length:24},(_,i)=>i+1).filter(d=>s[d]===window.STERNEN_LOESUNGEN?.[d]);}
function flowerArt(d){const kind=flowerKinds[d-1],color=colors[d-1],n=kind==='daisy'?13:kind==='sunflower'?18:kind==='lavender'?24:kind==='hydrangea'?18:kind==='lilyvalley'?7:kind==='tulip'?5:kind==='rose'?12:kind==='peony'?16:kind==='ranunculus'?18:kind==='chrysanthemum'?22:kind==='aster'?16:9;let p='';
if(kind==='lilyvalley'){for(let i=0;i<7;i++){let x=42+(i%2?18:-14),y=25+i*10;p+='<path d="M49 '+y+' Q'+x+' '+(y-7)+' '+x+' '+(y+4)+'" stroke="#689665" stroke-width="2" fill="none"/><path d="M'+(x-6)+' '+(y+2)+'q6-6 12 0q-2 13-12 0" fill="#fdfaf0" stroke="#b8c9aa"/>'}}
else if(kind==='lavender'||kind==='hyacinth'||kind==='bluebell'){for(let i=0;i<n;i++){let x=48+Math.sin(i*2.4)*((i%3)+5),y=15+i*2.8;p+='<ellipse cx="'+x+'" cy="'+y+'" rx="5" ry="8" fill="'+color+'" stroke="#ffffff66" transform="rotate('+(i*29)+' '+x+' '+y+')"/>'}}
else if(kind==='hydrangea'||kind==='forgetmenot'){for(let i=0;i<n;i++){let a=i*2.4,r=8+Math.sqrt(i)*5,x=50+Math.cos(a)*r,y=49+Math.sin(a)*r;p+='<circle cx="'+x+'" cy="'+y+'" r="7" fill="'+color+'" stroke="#f7e4e688"/><circle cx="'+x+'" cy="'+y+'" r="2" fill="#f5db81"/>'}}
else{for(let i=0;i<n;i++){let a=i*360/n;let rx=kind==='sunflower'?7:kind==='chrysanthemum'?5:kind==='daisy'?6:kind==='tulip'?15:kind==='rose'?13:10;let ry=kind==='sunflower'?24:kind==='chrysanthemum'?26:kind==='daisy'?24:kind==='rose'?16:21;p+='<ellipse cx="50" cy="'+(kind==='rose'?34:27)+'" rx="'+rx+'" ry="'+ry+'" fill="'+color+'" stroke="#fff8e677" stroke-width="1" transform="rotate('+a+' 50 50)"/>'}if(kind==='rose'||kind==='peony'||kind==='ranunculus')p+='<path d="M35 48q8-20 27-8q-4 19-20 16q-10-10 7-17" fill="none" stroke="#f6cad0" stroke-width="4"/>'}
return '<svg class="botanical" viewBox="0 0 100 170" xmlns="http://www.w3.org/2000/svg" aria-label="Blüte '+d+'"><defs><linearGradient id="petal'+d+'" x2="1" y2="1"><stop stop-color="#fff8ef"/><stop offset="1" stop-color="'+color+'"/></linearGradient></defs><path d="M50 53Q44 115 51 166" stroke="#517d43" stroke-width="5" fill="none"/><path d="M50 120Q10 78 14 118Q32 137 50 120M51 137Q89 96 87 131Q70 146 51 137" fill="#6d9a64" stroke="#4f7c48" stroke-width="1"/>'+p+(kind==='lilyvalley'?'':'<circle cx="50" cy="50" r="'+(kind==='sunflower'?17:kind==='rose'?7:9)+'" fill="'+(kind==='sunflower'?'#6a402b':'#e8bd59')+'" stroke="#d49d50" stroke-width="2"/>')+'</svg>'}
function couple(){return '<svg class="travel-couple" viewBox="0 0 140 130" aria-label="Lena und Luis unterwegs" xmlns="http://www.w3.org/2000/svg"><ellipse cx="68" cy="120" rx="58" ry="7" fill="#573a2440"/><path d="M21 114L37 68 58 114Z" fill="#e8a0b7" stroke="#a96884" stroke-width="3"/><path d="M26 73Q40 56 55 72L66 92" fill="none" stroke="#e8a0b7" stroke-width="11"/><circle cx="39" cy="46" r="17" fill="#f3cba7"/><path d="M23 47Q18 16 39 19Q58 20 57 43Q52 29 40 31Q29 26 23 47M23 46Q11 71 25 93" fill="#d9ad67"/><path d="M71 113L79 78 107 78 113 113" fill="#65452e" stroke="#46301e" stroke-width="4"/><path d="M78 79L84 58 105 59 109 79" fill="#fff2dc" stroke="#98764b" stroke-width="3"/><circle cx="94" cy="43" r="17" fill="#edc3a3"/><path d="M77 44Q73 16 94 19Q115 18 112 42Q103 28 87 32Z" fill="#9d6741"/><path d="M55 78Q68 84 80 78" stroke="#edc3a3" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M35 110h21m32 0h25" stroke="#4e342b" stroke-width="6" stroke-linecap="round"/><path d="M30 35l-5-8" stroke="#f5cf75" stroke-width="3"/></svg>'}
const hub=document.createElement('div');hub.className='storybook-nav';hub.innerHTML='<button type="button" data-world="map" aria-label="Unsere gemeinsame Reise" title="Unsere gemeinsame Reise"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"><path d="M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16"/><path d="M5 14l3-3 4 3 5-5 2 1" stroke-dasharray="2 2"/></svg></button><button type="button" data-world="vase" aria-label="Die verschollenen Blüten" title="Die verschollenen Blüten"><svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12h6l-1 3q5 7-2 7t-2-7zM12 12V5M12 10L6 6M12 10l6-4"/><circle cx="12" cy="3.5" r="2"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/></svg></button>';root.querySelector('.paper').insertBefore(hub,root.querySelector('footer'));
const screen=document.createElement('section');screen.className='storybook-screen';screen.hidden=true;screen.innerHTML='<div class="storybook-inner"><button type="button" class="storybook-back">← Zur Startseite</button><h1 class="storybook-heading"></h1><p class="storybook-subtitle"></p><div class="storybook-stage"></div></div>';document.body.append(screen);
const stage=screen.querySelector('.storybook-stage'),heading=screen.querySelector('.storybook-heading'),sub=screen.querySelector('.storybook-subtitle');
function enter(title,subtitle){root.hidden=true;document.getElementById('collage-view').hidden=true;screen.hidden=false;heading.textContent=title;sub.textContent=subtitle;scrollTo(0,0)}
function home(){screen.hidden=true;root.hidden=false;scrollTo(0,0)}
screen.querySelector('.storybook-back').onclick=()=>{if(stage.querySelector('.storybook-memory'))map();else home()};
function refresh(){hub.querySelector('[data-world="map"]').hidden=false;hub.querySelector('[data-world="vase"]').hidden=!days().includes(2)}
function memory(d){enter(stops[d-1][0],'Unsere Erinnerung · Kapitel '+d);stage.innerHTML='<div class="storybook-memory"><h2>'+stops[d-1][0]+'</h2><p>'+stops[d-1][2]+'</p><div class="storybook-gallery"></div><button type="button" class="storybook-return">← Zur Startseite</button></div>';let gallery=stage.querySelector('.storybook-gallery');let list=window.ADVENT_GALERIEN?.[d]||[];list.forEach((src,i)=>{const fig=document.createElement('figure');const im=document.createElement('img');im.src=src;im.loading='lazy';im.alt='Erinnerungsfoto '+(i+1);fig.append(im);const cap=document.createElement('figcaption');cap.textContent=i===0?(window.ADVENT_FOTOS?.[d]?.text||stops[d-1][0]):stops[d-1][0];fig.append(cap);gallery.append(fig)});if(!list.length){const empty=document.createElement('p');empty.className='gallery-empty';empty.textContent='Hier wartet noch eine Erinnerung.';gallery.append(empty);}window.LUMINARA_CLOUD?.mount(gallery,d);stage.querySelector('.storybook-return').textContent='← Zur Reisekarte';stage.querySelector('.storybook-return').onclick=()=>map();screen.querySelector('.storybook-back').textContent='← Zur Reisekarte'}

const picture=d=>'blume-'+String(d).padStart(2,'0')+'.png';
const positions=[[12,19],[27,22],[48,20],[76,21],[10,32],[27,36],[45,35],[67,32],[85,39],[11,46],[28,49],[46,49],[64,48],[83,51],[12,60],[29,62],[47,62],[64,62],[83,63],[12,73],[30,75],[49,75],[67,77],[85,78]];
function map(animate=false){if(window.ADVENT_FINAL_TRIAL_PENDING?.())return;
 const backButton=screen.querySelector('.storybook-back');
 backButton.textContent='← Zur Startseite';
 // Nur auf der Reisekarte: kleiner Button direkt unter der Überschrift links über der Karte.
 const mapHeader=screen.querySelector('.storybook-subtitle');
 mapHeader.insertAdjacentElement('afterend',backButton);
 backButton.style.cssText='display:block;position:relative;inset:auto;transform:none;width:max-content;max-width:90%;margin:10px 0 12px 0;padding:6px 12px;font:normal 13px/1.3 Georgia,serif;border-radius:18px;box-shadow:0 2px 6px #3e271a22;z-index:2;';

 const done=days(),last=Math.max(0,...done);
 enter('Unsere gemeinsame Reise','24 besondere Momente – und noch so viele mehr …');
 stage.innerHTML='<div class="final-map"><img class="final-map-art" src="reise-karte-illustration.webp" alt="Märchenhafte illustrierte Karte unserer 24 gemeinsamen Erinnerungen"><div class="final-map-fog"></div><div class="final-map-hotspots"></div><img class="final-map-couple" src="reisepaar-mini.png" alt="Lena und Luis auf ihrer gemeinsamen Reise"></div><p class="final-map-note">Jedes entdeckte Wahrzeichen bewahrt eine Erinnerung. ♡</p>';
 const frame=stage.querySelector('.final-map');frame.dataset.walk=animate?'yes':'no';const hot=stage.querySelector('.final-map-hotspots'),fog=stage.querySelector('.final-map-fog'),pair=stage.querySelector('.final-map-couple');
 positions.forEach(([x,y],i)=>{const d=i+1,b=document.createElement('button');b.type='button';b.className='final-map-hotspot';b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label',stops[i][0]+' – Erinnerung öffnen');b.title=stops[i][0];b.disabled=!done.includes(d);if(!b.disabled)b.addEventListener('click',()=>memory(d));hot.append(b)});
 // Independent coordinate-based tap handler, including taps directly on printed numbers.
 frame.addEventListener('click',e=>{
   const rect=frame.getBoundingClientRect();
   const x=(e.clientX-rect.left-frame.clientLeft)/frame.clientWidth*100;
   const y=(e.clientY-rect.top-frame.clientTop)/frame.clientHeight*100;
   const coords=[[7.4,15.6],[33.1,16.1],[55.4,16.8],[85.2,16.5],[91,27.5],[58.6,28.6],[34.3,28.6],[10.7,27.6],[8,37.5],[33,39.7],[55.9,39.5],[91.8,39.5],[92.7,50.3],[60.4,51.2],[31.9,51.1],[7.4,50.6],[7.2,61.7],[31.9,63.7],[60.4,63.5],[89.7,62.7],[89.7,76.4],[61.3,77.7],[28.3,76.7],[49.8,89]];
   let best=Infinity,d=0;
   coords.forEach(([cx,cy],i)=>{const dist=((x-cx)/12)**2+((y-cy+2)/6.5)**2;if(dist<best){best=dist;d=i+1}});
   const button=e.target.closest('.final-map-hotspot');
   if(button&&e.detail===0)d=Array.from(hot.children).indexOf(button)+1;
   else if(best>1.35)return;
   if(!days().includes(d))return;
   e.preventDefault();e.stopImmediatePropagation();memory(d);
 },true);
 // Undurchsichtiger Nebel verdeckt noch nicht entdeckte Gebiete, statt sie als Kacheln anzuzeigen.
 // Eine einzige zusammenhängende Nebeldecke, mit präzise freigestellten entdeckten Stationen.
 const holes=positions.filter((_,i)=>done.includes(i+1)).map(([x,y])=>'<ellipse cx="'+x+'" cy="'+y+'" rx="12.8" ry="8.4" fill="black"/>').join('');
 const mask='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" preserveAspectRatio="none"><defs><mask id="m"><rect width="100" height="100" fill="white"/>'+holes+'</mask></defs><rect width="100" height="100" fill="#edf0eb" mask="url(#m)"/></svg>';
 fog.style.backgroundImage='url("data:image/svg+xml,'+encodeURIComponent(mask)+'")';
 fog.style.backgroundSize='100% 100%';
 // Position and optional walking are handled by reisekarte-korrektur.js.
}
function vase(newDay=0){
 const done=days();enter('Die verschollenen Blüten',done.length+' von 24 Blüten gefunden');
 stage.innerHTML='<div class="final-vase-scene"><div class="final-vase-flowers"></div><img class="final-vase-image" src="prinzessinnenvase.png" alt="Weiße Prinzessinnenvase mit goldenen Ornamenten"></div><div class="final-vase-count">'+done.length+' von 24 Blüten gefunden</div><p class="storybook-note">Jede Blume ist eine Erinnerung an uns. ♡</p>';
 const bouquet=stage.querySelector('.final-vase-flowers');
 done.forEach(d=>{
  const i=d-1,a=i*2.39996,r=Math.sqrt((i+.5)/24),x=Math.sin(a)*r*41,y=Math.cos(a)*r*23;
  const flower=document.createElement('img');flower.src=picture(d);flower.alt='Blume '+d;flower.className='final-flower'+(d===newDay?' is-arriving':'');
  flower.style.left=(50+x)+'%';flower.style.top=(50+y)+'%';flower.style.zIndex=String(40+Math.round(y));flower.style.setProperty('--tilt',((i%7)-3)*7+'deg');bouquet.append(flower);
 });

}
function reward(d){
 enter('Eine neue Blüte ist gefunden!','Herzlichen Glückwunsch, meine Quatschi!');
 stage.innerHTML='<div class="final-reward"><img src="'+picture(d)+'" alt="Deine neue Blume"><p>Du hast eine neue verschollene Blüte freigeschaltet.</p><button type="button" class="storybook-return">✧ Blüte in die Vase begleiten ✧</button></div>';
 let used=false;function continueJourney(){if(used)return;used=true;vase(d);setTimeout(()=>{if(!screen.hidden&&heading.textContent==='Die verschollenen Blüten')map(true)},4200)}
 stage.querySelector('button').onclick=continueJourney;
 setTimeout(()=>{if(!screen.hidden&&heading.textContent==='Eine neue Blüte ist gefunden!')continueJourney()},2800);
}
hub.onclick=e=>{const b=e.target.closest('[data-world]');if(!b)return;b.dataset.world==='map'?map():(location.href='blumen.html')};
let pending=0;
const overlay=document.getElementById('photo-overlay');
function continueToMap(){if(!pending||overlay&&!overlay.hidden)return;const d=pending;pending=0;if(d===24)return;if(d===1&&window.ADVENT_FIRST_HOUSE_NOTICE){window.ADVENT_FIRST_HOUSE_NOTICE(()=>map(true));return;}if(d!==4){setTimeout(()=>map(true),200);return;}const notice=document.createElement('div');notice.style.cssText='position:fixed;inset:0;z-index:2147483640;background:#20180fbb;display:grid;place-items:center;padding:18px;box-sizing:border-box';notice.innerHTML='<section role="dialog" aria-modal="true" aria-labelledby="rule-nine-title" style="box-sizing:border-box;width:min(100%,520px);max-height:85dvh;overflow:auto;background:#f6ead3;color:#65482e;border:5px double #b48c51;border-radius:15px;padding:24px;text-align:center;font:17px/1.6 Georgia,serif"><div aria-hidden="true">✧ ❦ ✧</div><h2 id="rule-nine-title" style="font-size:24px">Ein Hinweis für deine weitere Reise</h2><p><strong>Vorsicht!</strong> Gemäß Regel IX sind alle weiteren Gegenstände im Häuschen frühestens für den nächsten Rätseltag bestimmt. Du darfst ausschließlich die Blume entnehmen. Es ist ausdrücklich verboten, die übrigen Gegenstände herauszunehmen, näher anzusehen, zu öffnen oder auf irgendeine andere Weise zu untersuchen. Erst mit Beginn des folgenden Rätseltages ist dies gestattet.</p><p>Nicht jeder Gegenstand wird bereits am nächsten Tag benötigt. Sollte er für das folgende Rätsel keine Bedeutung haben, bewahre ihn gut auf. Er könnte an einem späteren Tag deiner Reise noch von großer Wichtigkeit sein.</p><button type="button" style="background:#795334;color:#fff7e6;border:1px solid #b48c51;border-radius:22px;padding:12px 20px;font:inherit">✧ Reise fortsetzen ✧</button></section>';document.body.append(notice);const btn=notice.querySelector('button');btn.textContent='Weiter ✧';btn.onclick=()=>{notice.querySelector('h2').textContent='Die Verwahrung deiner Fundstücke';const paragraphs=notice.querySelectorAll('p');paragraphs[0].textContent='Was du einem Häuschen rechtmäßig entnommen hast, musst du nicht wieder darin verwahren. Du darfst diese Gegenstände auch an einem anderen Ort sicher aufbewahren.';paragraphs[1].textContent='Verliere sie jedoch nicht aus den Augen, denn manches, dessen Bedeutung dir heute noch verborgen bleibt, könnte sich später als wertvoll erweisen.';btn.textContent='✧ Reise fortsetzen ✧';btn.onclick=()=>{notice.remove();map(true)};};btn.focus();}
document.addEventListener('advent-final-trial-complete',()=>map(true));
document.addEventListener('advent-star-solved',e=>{pending=Number(e.detail.day);refresh();continueToMap()});
if(overlay)new MutationObserver(continueToMap).observe(overlay,{attributes:true,attributeFilter:['hidden']});
board.addEventListener('click',()=>setTimeout(refresh,0),true);
document.getElementById('test-complete')?.addEventListener('click',()=>setTimeout(refresh,0));
refresh();
if(location.hash==='#reise'){const tryOpen=()=>{if(!root.hidden&&(window.ADVENT_TESTMODUS||days().length||location.hash==='#reise')){map();history.replaceState(null,'',location.pathname+location.search)}};setTimeout(tryOpen,250);document.getElementById('password-form')?.addEventListener('submit',()=>setTimeout(tryOpen,350));}
})();
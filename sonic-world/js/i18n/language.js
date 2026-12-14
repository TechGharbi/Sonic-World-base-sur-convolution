/* Sonic World - Language selection, T_(), applyLang(), setLang()
   (source: Sonic_World_v13.html, script lines 266-283) */
let LANG='en';
try {
  LANG=localStorage.getItem('sonicWorldLang')||
    ((navigator.language||'').toLowerCase().startsWith('ar')?'ar':'en');
} catch(e) {}
const T_=s=>LANG==='ar'&&AR[s]!==undefined?AR[s]:s,fmt=(s,p)=>String(s).replace(/\{(\w+)\}/g,(m,k)=>p&&p[k]!==undefined?(typeof p[k]==='string'?T_(p[k]):p[k]):m),PLATES=[];
var lastK=null,lastP=null,lastS=null;
function applyLang(){
 ['#title h1','#title p','#hint','#back','#start p','#start small','#nm','#skip','#go','#again','#bExit','#hLook','#hPip'].forEach(q=>{const e=document.querySelector(q);if(!e)return;if(!e.dataset.en)e.dataset.en=e.textContent;e.textContent=T_(e.dataset.en)});
 document.querySelectorAll('.tag').forEach(e=>{if(!e.dataset.en)e.dataset.en=e.textContent;e.textContent=T_(e.dataset.en)});
 document.querySelectorAll('.i18n').forEach(e=>{if(!e.dataset.en)e.dataset.en=e.textContent;e.textContent=T_(e.dataset.en)});$('dive').textContent=T_('ENTER THE ISLAND \u266A');$('lang').textContent=LANG==='ar'?'English':'العربية';
 $('bPlay').textContent=T_(playing?'\u275A\u275A PAUSE':'\u25B6 PLAY');$('bView').textContent=T_(over?'ZOOM IN':'PULL BACK');
 PLATES.forEach(d=>d());
 if(lastK)wsay(lastK,mood,lastP);if(lastS)say(lastS[0],lastS[1]);
 if(talking)showPage(pg);if(focus>=0&&$('card').classList.contains('on'))visit(focus)}
function setLang(l){LANG=l;try{localStorage.setItem('sonicWorldLang',l)}catch(e){}const h=document.documentElement;h.lang=l;h.dir=l==='ar'?'rtl':'ltr';
 if(l==='ar'&&document.fonts&&document.fonts.load)Promise.all(['700 24px "Aref Ruqaa"','700 20px "Reem Kufi"','400 20px Amiri','italic 400 20px Amiri','700 24px Handjet','500 24px Handjet'].map(f=>document.fonts.load(f,'\u0639\u0627'))).then(applyLang,applyLang);else applyLang()}


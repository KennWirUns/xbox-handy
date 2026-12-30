// Sprachen: Der Quelltext bleibt deutsch. Ist eine andere Sprache gewählt, werden die sichtbaren Texte beim Anzeigen übersetzt.
// Wörterbücher liegen in sprachen/xx.js. "#" steht für eine Zahl, {x} für beliebigen Text. Fehlt ein Text, bleibt er deutsch. Gilt je Gerät.
const Sprache=(()=>{const KEY='lf-sprache';
// Kürzel: Name, Schreibweise von Zahl und Datum, Flagge (h = Querstreifen, v = Längsstreifen, sonst Zeichnung auf 60 x 40)
const S='#d80027',st=(x,y,r,f,d=0)=>`<path fill="${f}" transform="translate(${x} ${y}) rotate(${d}) scale(${r})" d="M0-1 .22-.31H.95L.36.12.59.81 0 .38-.59.81-.36.12-.95-.31H-.22z"/>`,re=(x,y,w,h,f)=>`<path fill="${f}" d="M${x} ${y}h${w}v${h}h-${w}z"/>`,
LISTE={de:['Deutsch','de-DE','h','#111','#d00','#ffce00'],en:['English','en-US',Array.from({length:13},(_,i)=>re(0,i*40/13,60,40/13+.1,i%2?'#fff':'#b22234')).join('')+re(0,0,26,21.6,'#3c3b6e')+[4,10,16].map((y,i)=>[4,10,16,22].map(x=>st(x-(i%2?0:.5),y+1,1.9,'#fff')).join('')).join('')],
fr:['Français','fr-FR','v','#0055a4','#fff','#ef4135'],es:['Español','es-ES',re(0,0,60,40,'#aa151b')+re(0,10,60,20,'#f1bf00')],it:['Italiano','it-IT','v','#009246','#fff','#ce2b37'],
pt:['Português','pt-BR',re(0,0,60,40,'#009c3b')+'<path fill="#ffdf00" d="M30 5 55 20 30 35 5 20z"/><circle cx="30" cy="20" r="8.5" fill="#002776"/>'],nl:['Nederlands','nl-NL','h','#ae1c28','#fff','#21468b'],
sv:['Svenska','sv-SE',re(0,0,60,40,'#006aa7')+re(18,0,8,40,'#fecc00')+re(0,16,60,8,'#fecc00')],pl:['Polski','pl-PL','h','#fff','#dc143c'],cs:['Čeština','cs-CZ',re(0,0,60,20,'#fff')+re(0,20,60,20,'#d7141a')+'<path fill="#11457e" d="M0 0 30 20 0 40z"/>'],
hu:['Magyar','hu-HU','h','#ce2939','#fff','#477050'],ro:['Română','ro-RO','v','#002b7f','#fcd116','#ce1126'],ru:['Русский','ru-RU','h','#fff','#0039a6','#d52b1e'],uk:['Українська','uk-UA','h','#0057b7','#ffd700'],
tr:['Türkçe','tr-TR',re(0,0,60,40,'#e30a17')+'<circle cx="22" cy="20" r="10" fill="#fff"/><circle cx="24.5" cy="20" r="8" fill="#e30a17"/>'+st(36,20,5,'#fff',-90)],ja:['日本語','ja-JP',re(0,0,60,40,'#fff')+'<circle cx="30" cy="20" r="12" fill="#bc002d"/>'],
zh:['中文','zh-CN',re(0,0,60,40,'#de2910')+st(11,11,6.5,'#ffde00')+[[21,4],[25,8],[25,14],[21,18]].map(([x,y])=>st(x,y,2.2,'#ffde00')).join('')],
ko:['한국어','ko-KR',re(0,0,60,40,'#fff')+'<g transform="rotate(34 30 20)"><path fill="#cd2e3a" d="M20 20a10 10 0 0 1 20 0z"/><path fill="#0047a0" d="M20 20a10 10 0 0 0 20 0z"/><circle cx="25" cy="20" r="5" fill="#cd2e3a"/><circle cx="35" cy="20" r="5" fill="#0047a0"/></g>'+[[12,9,-56],[48,31,-56],[48,9,56],[12,31,56]].map(([x,y,d])=>`<path transform="translate(${x} ${y}) rotate(${d})" d="M-5-3H5M-5 0H5M-5 3H5" stroke="#111" stroke-width="1.8"/>`).join('')]};
const flagge=k=>{const[,,a,...f]=LISTE[k],n=f.length;return `<svg class="flg" viewBox="0 0 60 40" aria-hidden="true">${n?f.map((c,i)=>a==='h'?re(0,i*40/n,60,40/n,c):re(i*60/n,0,60/n,40,c)).join(''):a}</svg>`};
let w='';try{w=localStorage.getItem(KEY)||''}catch{}
if(!LISTE[w])w=(navigator.languages||[navigator.language||'de']).map(l=>l.slice(0,2)).find(l=>LISTE[l])||'en';
const W={},ZAHL=/\d+(?:[.,:'’\u00a0\u202f]\d+)*/g,AUS='script,style,svg,textarea,[translate=no],.ti,#dn,.am>b,.k0>button>b,.tx>h3',norm=t=>t.replace(ZAHL,'#');let D=null,MU=[],CA=new Map();
const reg=k=>new RegExp('^'+k.split(/(#|\{[xy]\})/).map((s,i)=>i%2?s==='#'?`(${ZAHL.source})`:'(.+?)':s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('')+'$','s');
const fuell=(v,Z)=>v.replace(/#/g,()=>Z.shift()??'#');
// Erst der ganze Text, dann Muster mit {x}, dann Satz für Satz und Teil für Teil
function eins(t){const v=D[norm(t)];if(v!=null)return fuell(v,t.match(ZAHL)||[]);for(const[r,p,a]of MU){const m=r.exec(t);if(!m)continue;const Z=[],X={};p.forEach((s,i)=>s==='#'?Z.push(m[i+1]):X[s]=m[i+1]);return fuell(a.replace(/\{[xy]\}|#/g,s=>s==='#'?'\u0001':s),[]).replace(/\u0001/g,()=>Z.shift()).replace(/\{[xy]\}/g,s=>teil(X[s]))}return null}
function teil(t){if(!/\p{L}/u.test(t))return t;const v=eins(t);if(v!=null)return v;for(const r of [/(?<=[.!?…]) +(?=\S)/,/ · /,/: (?=\S)/,/, /]){const T=t.split(r);if(T.length<2)continue;const f=t.match(new RegExp(r.source,r.flags+'g')),U=T.map(teil);if(U.some((u,i)=>u!==T[i]))return U.map((u,i)=>u+(f[i]||'')).join('')}for(const r of [/^([!·✓↑+,:]\s*)(.+)()$/su,/^()(.+?)( ·|:|\.)$/su,/^(\()(.+)(\))$/su,/^()(.+?)( \([^()]*\))$/su]){const m=r.exec(t);if(!m)continue;const u=teil(m[2]),e=m[3][1]==='('?' '+teil(m[3].slice(1)):m[3];if(u!==m[2]||e!==m[3])return m[1]+u+e}return t}
const wort=t=>{if(!D||!t)return t;let v=CA.get(t);if(v==null){const m=/^(\s*)(.*?)(\s*)$/s.exec(t);v=m[1]+teil(m[2].replace(/\s+/g,' '))+m[3];if(CA.size>5e3)CA.clear();CA.set(t,v)}return v};
// Zu jedem Text merken, was die Seite geschrieben hat, damit ein Wechsel der Sprache ohne Neuladen klappt
const M=new WeakMap(),neu=(o,k,ist,setz)=>{let m=M.get(o);if(!m)M.set(o,m={});const e=m[k],q=e&&e[1]===ist?e[0]:ist,z=wort(q);m[k]=[q,z];if(z!==ist)setz(z)};
const text=n=>{if(n.parentElement&&!n.parentElement.closest(AUS))neu(n,'t',n.data,z=>n.data=z)},ATT=['placeholder','aria-label'],attr=e=>{if(!e.closest('[translate=no]'))for(const a of ATT)if(e.hasAttribute(a))neu(e,a,e.getAttribute(a),z=>e.setAttribute(a,z))};
const baum=n=>{if(n.nodeType===3)return text(n);if(n.nodeType!==1)return;const g=document.createTreeWalker(n,5);for(let k=n;k;k=g.nextNode())k.nodeType===3?text(k):attr(k)};
const alles=()=>{document.documentElement.lang=w;if(document.body)baum(document.body)};let BE=null;
const an=()=>{alles();if(D&&!BE){BE=new MutationObserver(L=>{for(const m of L)if(m.type==='childList')m.addedNodes.forEach(n=>n.isConnected&&baum(n));else if(m.type==='characterData')text(m.target);else attr(m.target)});BE.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATT})}};
const los=()=>document.body?an():addEventListener('DOMContentLoaded',an,{once:true});
const nimm=()=>{D=W[w]||null;CA=new Map();MU=D?Object.entries(D).filter(([k])=>/\{[xy]\}/.test(k)).sort((a,b)=>b[0].length-a[0].length).map(([k,a])=>[reg(k),k.match(/#|\{[xy]\}/g),a]):[];los()};
const hol=()=>new Promise(f=>{if(w==='de'||W[w]){nimm();return f(true)}const l=w,s=document.createElement('script');s.src=`sprachen/${l}.js`;s.onload=()=>{if(l===w)nimm();f(true)};s.onerror=()=>f(false);document.head.append(s)});
const r={LISTE,flagge,wort,wert:()=>w,ort:()=>LISTE[w][1],da:(k,d)=>{W[k]=d},async setz(k){const alt=w;w=k;if(!await hol()){w=alt;return false}try{localStorage.setItem(KEY,k)}catch{}return true}};
self.Sprache=r;hol();return r})();

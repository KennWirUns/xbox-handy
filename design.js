// Aussehen: Helligkeit (hell, dunkel, schwarz oder wie das Gerät) und Farbwelt. Gilt je Gerät, wird vor dem ersten Bild gesetzt
const Design=(()=>{const KEY='lf-design',MODI=[['auto','Wie das Gerät'],['hell','Hell'],['dunkel','Dunkel'],['schwarz','Schwarz']],
// Name: Farbton, zweiter Farbton für den Verlauf
FARBEN={standard:['Standard'],ozean:['Ozean',240,200],minze:['Minze',172,140],wald:['Wald',148,110],sonne:['Sonnenuntergang',35,345],kirsche:['Kirschblüte',355,320],violett:['Violett',300,265],nacht:['Mitternacht',275,230],eigen:['Eigene Farbe']};
let w={modus:'auto',farbe:'standard',ton:200};try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&MODI.some(m=>m[0]===o.modus)&&FARBEN[o.farbe])w={...w,...o,ton:Math.min(360,Math.max(0,+o.ton||0))}}catch{}
const auf=(e,f)=>{const[,a,b]=f==='eigen'?[0,w.ton,(w.ton+325)%360]:FARBEN[f];e.toggleAttribute('data-farbe',f!=='standard');if(f==='standard')for(const k of ['--h','--h2'])e.style.removeProperty(k);else{e.style.setProperty('--h',a);e.style.setProperty('--h2',b)}};
const zeig=()=>{const r=document.documentElement;w.modus==='auto'?r.removeAttribute('data-modus'):r.setAttribute('data-modus',w.modus);auf(r,w.farbe);
 // Farbe der Handy-Leiste oben
 const M=[...document.querySelectorAll('meta[name=theme-color]')],q=['#ffffff','#0e1116'];M.forEach((m,i)=>m.content=w.modus==='auto'?q[i]:{hell:q[0],dunkel:q[1],schwarz:'#000000'}[w.modus])};
zeig();return{MODI,FARBEN,auf,wert:()=>({...w}),setz(o){w={...w,...o};try{localStorage.setItem(KEY,JSON.stringify(w))}catch{}zeig()}}})();

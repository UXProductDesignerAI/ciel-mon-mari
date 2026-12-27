/* Écrans d'accueil de « Ciel, mon mari ! » : ouverture, accueil, choix du niveau, meilleurs temps.
   Accueil.ouvre(ecran, ouverture) ; ecran : 'accueil', 'niveaux' ou 'temps' ; ouverture : joue l'animation du lancement.
   Accueil.pret({LV, dernier(), ouverts(), jouer(n), vignette(i, canvas), ville(canvas), coureurs(canvas, t)}) */
window.Accueil=(()=>{
let o,f,choix=0,boucle=0;
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches,$=q=>f.querySelector(q);
const css=document.createElement('style');css.textContent=`
#acc:focus{outline:none}#acc{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0;box-shadow:none;background:#120d26;color:#f3efff;overflow:hidden;font:700 16px/1.4 Nunito,system-ui,sans-serif}
#acc section{max-width:480px;height:100%;margin:auto;display:flex;flex-direction:column}
#acc section[hidden]{display:none}
#acc :is(h1,h2,h3){font-family:"Jersey 10",Impact,sans-serif;font-weight:400;margin:0;line-height:1}
#acc button{display:block;font:400 25px/1.05 "Jersey 10",sans-serif;border-radius:6px;min-height:52px;width:100%;padding:6px 10px;background:#f3efff;color:#160f2e;box-shadow:0 4px 0 #9088b8}
#acc .go{background:#e5383b;color:#fff;box-shadow:0 5px 0 #8d1522;font-size:38px;min-height:66px}
#acc .go small{display:block;font:700 15px/1.25 Nunito,sans-serif}
#acc button:active{transform:translateY(3px);box-shadow:0 1px 0 #29070f}
#acc :is(button,h2):focus-visible{outline:3px solid #fff;outline-offset:3px}
.clavier #acc .go span::after{content:"Entrée";display:inline-block;margin-left:10px;padding:1px 7px;border:2px solid;border-radius:5px;font:800 13px/1.3 Nunito,sans-serif;vertical-align:middle}
/* Accueil */
#acc .une{position:relative;flex:1;min-height:0;overflow:hidden}
#acc .une canvas{position:absolute;display:block;image-rendering:pixelated}
#acc .ciel{inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 100%}
#acc .cocu{left:50%;bottom:0;height:78%;translate:-50% 0}
#acc .sol{left:0;bottom:0;width:100%;height:auto}
#acc h1{position:absolute;left:18px;top:max(16px,env(safe-area-inset-top));font-size:clamp(58px,10vh,84px);line-height:.8;color:#fff;paint-order:stroke;-webkit-text-stroke:12px #1a0a24}
#acc h1 span{display:block}#acc h1 .m{color:#ff5a9a;margin-top:.12em}
#acc .choix{display:grid;grid-template-columns:1fr 1fr;gap:14px 12px;padding:16px 16px max(20px,env(safe-area-inset-bottom));background:#120d26;position:relative}
#acc .choix .go{grid-column:1/-1}
/* Ouverture : 1,4 s en tout, on peut la passer en touchant. Elle attend que tout soit calculé et que la hauteur de l'écran soit fixée */
#acc.attend section{visibility:hidden}#acc .ouv :is(.c,.m,.cocu,.sol,.choix,.une){will-change:transform}
#acc .ouv .c{animation:a-gauche .25s .1s backwards}
#acc .ouv .cocu{animation:a-monte .3s .5s cubic-bezier(.2,.9,.3,1.15) backwards}
#acc .ouv .m{animation:a-claque .2s .62s backwards}
#acc .ouv .une{animation:a-tremble .22s .8s}
#acc .ouv .sol,#acc .ouv .choix{animation:a-pose .28s 1.15s ease-out backwards}
@keyframes a-gauche{from{transform:translateX(-120%)}}@keyframes a-monte{from{transform:translateY(105%)}}@keyframes a-pose{from{transform:translateY(60px);opacity:0}}
@keyframes a-claque{from{transform:scale(2.4);opacity:0}}@keyframes a-tremble{25%{transform:translate(5px,-4px)}50%{transform:translate(-5px,3px)}75%{transform:translate(3px,2px)}}
@media(prefers-reduced-motion:reduce){#acc *{animation:none!important}}
/* Écrans secondaires */
#acc .tete{display:flex;align-items:center;gap:12px;padding:max(10px,env(safe-area-inset-top)) 14px 8px;flex:none}
#acc .tete button{width:auto;min-height:44px;font:700 15px Nunito,sans-serif;background:#2a2050;color:#fff;box-shadow:none;padding:0 14px}
#acc h2{font-size:32px;color:#fff}
#acc .corps{flex:1;min-height:0;overflow-y:auto;padding:4px 14px max(18px,env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:14px}
#acc fieldset{border:0;margin:0;padding:6px 0 0;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
#acc legend{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
#acc label{-webkit-tap-highlight-color:transparent;position:relative;cursor:pointer;display:grid;gap:4px;justify-items:center;padding:4px;border-radius:6px;background:#2a2050}
#acc label canvas{width:100%;aspect-ratio:120/190;display:block;image-rendering:pixelated;border-radius:3px}
#acc label b{font:400 28px/1 "Jersey 10",sans-serif}
#acc input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}
#acc label:has(:checked){background:#ffd23f;color:#29070f;translate:0 -6px}
#acc label:has(:focus-visible){outline:3px solid #fff;outline-offset:2px}
#acc label:has(:disabled){opacity:.45}
#acc .fiche{border-radius:8px;padding:12px 0 14px}
#acc .fiche h3{color:#160f2e;font-size:34px;padding:0 14px}#acc .fiche .v-tab h3{color:#b3142a;font-size:23px;padding:0}
#acc .corps .go{flex:none;margin-top:auto}
#acc table{border-collapse:separate;border-spacing:0 8px;width:100%;text-align:left}
#acc caption{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
#acc thead th{font-size:15px;color:#cfc6ee;padding:0 6px}
#acc tbody :is(th,td){background:#2a2050;padding:12px 6px}
#acc tbody th{border-radius:6px 0 0 6px;padding-left:12px;font:400 23px/1.05 "Jersey 10",sans-serif;width:36%}
#acc tbody tr>:last-child{border-radius:0 6px 6px 0}
#acc td div{display:flex;align-items:center;gap:5px;font:400 24px/1 "Jersey 10",sans-serif;white-space:nowrap}#acc td svg{width:22px;height:22px;flex:none;shape-rendering:crispEdges}
#acc .vide{color:#cfc6ee}`;
document.head.append(css);
function pret(q){o=q;f=document.createElement('dialog');f.id='acc';f.tabIndex=-1;f.setAttribute('aria-label','Ciel, mon mari !');
 f.innerHTML=`<section data-e="accueil"><div class="une"><canvas class="ciel" width="260" height="378"></canvas><canvas class="cocu"></canvas><canvas class="sol" width="260" height="84"></canvas><h1><span class="c">Ciel,</span><span class="m">mon mari\u00a0!</span></h1></div>
<div class="choix"><button class="go" data-a="jouer"><span>Jouer</span><small></small></button><button data-a="niveaux">Choisir un niveau</button><button data-a="temps">Meilleurs temps</button></div></section>
<section data-e="niveaux" hidden><div class="tete"><button data-a="accueil">Accueil</button><h2>Choisir un niveau</h2></div>
<form class="corps"><fieldset><legend>Niveau</legend>${o.LV.map((v,i)=>`<label><canvas width="120" height="190"></canvas><b aria-hidden="true">${i+1}</b><input type="radio" name="niv" value="${i}" aria-label="Niveau ${i+1}, ${v.n}"></label>`).join('')}</fieldset>
<div class="v fiche"></div><button class="go"><span>Jouer</span></button></form></section>
<section data-e="temps" hidden><div class="tete"><button data-a="accueil">Accueil</button><h2 tabindex="-1">Meilleurs temps</h2></div><div class="corps"><table><caption>Trois meilleurs temps par niveau</caption><thead><tr><th scope="col">Niveau</th><th scope="col">1er</th><th scope="col">2e</th><th scope="col">3e</th></tr></thead><tbody></tbody></table></div></section>`;
 document.body.append(f);
 f.addEventListener('cancel',e=>{e.preventDefault();if($('[data-e=accueil]').hidden)va('accueil')});
 f.addEventListener('pointerdown',finOuverture);f.addEventListener('keydown',finOuverture);
 for(const b of f.querySelectorAll('[data-a]'))b.onclick=()=>b.dataset.a==='jouer'?pars(o.dernier()):va(b.dataset.a);
 $('form').onsubmit=e=>{e.preventDefault();pars(choix)};
 $('fieldset').onchange=e=>fiche(+e.target.value);
 o.ville($('.ciel'));Victoire.portrait($('.cocu'),4);}
/* Vignettes : un décor complet par niveau, trop lourd pour le lancement. Une à la fois après l'ouverture, ou tout de suite si on va au choix du niveau */
let aFaire=null;
const vignettes=tout=>{aFaire??=[...f.querySelectorAll('label canvas')].map((v,i)=>[i,v]);do{const q=aFaire.shift();if(!q)return;o.vignette(...q)}while(tout);setTimeout(()=>{if(f.open)vignettes()},120)};
const pars=n=>{f.close();cancelAnimationFrame(boucle);o.jouer(n)};
function fiche(n){choix=n;$('.fiche').innerHTML=`<h3 aria-live="polite">${o.LV[n].n}</h3>${Victoire.tableau(n)}`}
function va(e){for(const s of f.querySelectorAll('section'))s.hidden=s.dataset.e!==e;cancelAnimationFrame(boucle);
 if(e==='accueil'){const n=o.dernier();$('.go small').textContent=`Niveau ${n+1}, ${o.LV[n].n}`;if(!f.classList.contains('attend'))course();
  // pas de contour blanc sur téléphone : le focus va au bouton seulement s'il y a un clavier ou une souris
  (matchMedia('(hover:hover)').matches?$('.go'):f).focus({preventScroll:true})}
 if(e==='niveaux'){vignettes(true);const r=[...f.querySelectorAll('input')],n=Math.min(o.dernier(),o.ouverts());r.forEach((x,i)=>{x.checked=i===n;x.disabled=i>o.ouverts()});fiche(n);r[n].focus({preventScroll:true})}
 if(e==='temps'){$('tbody').innerHTML=o.LV.map((v,i)=>{const m=Victoire.lire(i);return`<tr><th scope="row">${v.n}</th>${m.length?[0,1,2].map(j=>`<td>${m[j]?Victoire.temps(i,m[j].t):''}</td>`).join(''):'<td class="vide" colspan="3">Pas encore fini</td>'}</tr>`}).join('');$('[data-e=temps] h2').focus({preventScroll:true})}}
function course(){cancelAnimationFrame(boucle);const t0=performance.now(),k=t=>{o.coureurs($('.sol'),calme?2.6:Math.max(0,t-t0)/1000);if(!calme)boucle=requestAnimationFrame(k)};k(t0)}
let minuteur=0;
function finOuverture(){const q=f.querySelector('.ouv');if(!q)return;clearTimeout(minuteur);q.classList.remove('ouv');course();setTimeout(vignettes,300)}
// La hauteur de l'écran bouge au lancement sur iPhone : on attend 250 ms sans changement, 1 s au plus
const stable=()=>new Promise(ok=>{const t0=performance.now(),m=()=>innerHeight+'/'+$('.une').clientHeight;let h=m(),d=t0;const k=()=>{const t=performance.now();if(m()!==h){h=m();d=t}if(t-d>250||t-t0>1000)ok();else requestAnimationFrame(k)};k()});
const image=()=>new Promise(ok=>requestAnimationFrame(ok));
async function ouvre(e='accueil',ouverture){
 f.classList.toggle('attend',!!ouverture);if(!f.open)f.showModal();va(e);if(!ouverture)return;
 for(let i=0;i<40;i++){o.coureurs($('.sol'),i*.03);if(i%8===7)await image()}$('.sol').getContext('2d').clearRect(0,0,260,84);   // toutes les poses calculées d'avance
 await stable();await image();
 const q=$('section');if(!calme)q.classList.add('ouv');f.classList.remove('attend');
 if(calme){course();vignettes()}else minuteur=setTimeout(finOuverture,1500)}
return{pret,ouvre,get ouvert(){return f.open}}})();

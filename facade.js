/* La façade (progression) et la fiche de la femme (avant chaque niveau). Deux sections ajoutées dans la fenêtre d'accueil.
   Facade.monte(f, {N, haut(), gagne(i), temps(i), jouer(i), accueil()}) puis Facade.tour(depuis) et Facade.fiche(i) */
window.Facade=(()=>{
const P=Portraits,calme=matchMedia('(prefers-reduced-motion:reduce)').matches,L=44,TOIT=58;
let f,o,W=390,H=600,rh=52;const $=i=>f.querySelector('#'+i);
const css=document.createElement('style');css.textContent=`
#acc [data-e=tour]>div{position:relative;flex:1;min-height:0;overflow:hidden}
#acc :is(#mur,#lui,#po,#ma){display:block;image-rendering:pixelated}
#acc #mur{position:absolute;inset:0;width:100%;height:100%}
#acc #tt{position:absolute;left:86px;right:46px;top:10px;text-align:center;color:#fff;font-size:34px;paint-order:stroke;-webkit-text-stroke:7px #1a0a24}
#acc :is(#tt,#nom):focus{outline:none}
#acc :is(#maison,#ret){position:absolute;left:12px;top:8px;width:auto;min-height:44px;padding:0 13px;background:#160f2e;color:#fff;font:700 15px Nunito,sans-serif;box-shadow:none}
#acc #etages{list-style:none;margin:0;padding:0}
#acc #etages button{position:absolute;left:44px;right:8px;width:auto;min-height:0;display:flex;align-items:center;gap:6px;text-align:left;background:none;color:#fff;box-shadow:none;padding:0 8px 0 98px;border-radius:4px;font:700 16px/1.4 Nunito,sans-serif}
#acc #etages button:active{transform:none;box-shadow:inset 0 0 0 3px #fff}
#acc #etages button:disabled{cursor:default;color:#d6d0ea;box-shadow:none}
#acc #etages .ici{box-shadow:inset 0 0 0 3px #ffc928}
#acc #etages b{display:block;font:400 26px/.9 "Jersey 10",sans-serif}#acc #etages small{display:block;font-size:14px;line-height:1.1;white-space:nowrap}
#acc #etages .t div{position:absolute;right:8px;top:3px;display:flex;align-items:center;gap:5px;font:400 24px/1 "Jersey 10",sans-serif;white-space:nowrap}
#acc #etages svg{width:24px;height:24px;flex:none;shape-rendering:crispEdges;display:block}
#acc #lui{position:absolute;left:0;top:0;width:40px;height:52px;pointer-events:none}
#acc [data-e=tour] footer{flex:none;padding:12px 16px max(18px,env(safe-area-inset-bottom));background:#120d26}
#acc :is([data-e=tour],[data-e=fiche]) footer button{font-size:31px;min-height:56px}
#acc [data-e=fiche]{background:#f3efff;color:#160f2e;overflow-y:auto}
#acc #aff{position:relative;flex:1 1 200px;min-height:170px;overflow:hidden;background:#1a0a24}
#acc #po{width:100%;height:100%;object-fit:cover;object-position:50% 35%}
#acc #ret{top:max(12px,env(safe-area-inset-top))}
#acc #aff div{position:absolute;left:14px;bottom:10px;color:#fff}
#acc #nom{font-size:clamp(50px,10.5dvh,84px);line-height:.78;paint-order:stroke;-webkit-text-stroke:11px #1a0a24}
#acc #ou{display:inline-block;margin:12px 0 0;background:#160f2e;padding:2px 9px;border-radius:4px;font-size:15px}
#acc #txt{flex:none;padding:14px 16px 4px;display:grid;gap:12px}#acc #txt p{margin:0}
#acc [data-e=fiche] footer{flex:none;position:sticky;bottom:0;background:#f3efff;padding:10px 16px max(18px,env(safe-area-inset-bottom))}
#acc #his{font-size:17px;line-height:1.35}
#acc #ris{display:grid;grid-template-columns:84px 1fr;gap:12px;align-items:center;background:#f9d3d0;border-radius:8px;padding:8px 12px 8px 8px}
#acc #ma{width:84px;height:92px;background:#7a1424;border-radius:4px}
#acc #rt{font-size:26px;color:#8d1522;margin:0 0 3px}#acc #rp{font-size:16px;line-height:1.3}
#acc #cmd{font-size:15px;line-height:1.3;border-top:2px solid #cfc6ea;padding-top:10px}
#acc [data-e=fiche] footer button:focus-visible{outline-color:#160f2e}`;
document.head.append(css);
const Q=[
{n:'La barre',wall:'#3b4456',l:'#2c3444',edge:'#5a6a80',sky:['#060916','#2b2f55'],far:['#1a2040','#080a18'],sign:['#ff3d8a','#3de0ff']},
{n:'Le faubourg',wall:'#6c3a30',l:'#532a24',edge:'#c98a3a',sky:['#141a30','#8a4a34'],far:['#3a2a40','#14121f'],sign:['#ffb02e','#4affa0']},
{n:'Résidence Mimosa',wall:'#7a3f5c',l:'#5c2c46',edge:'#ff9a3d',sky:['#3a3560','#a8607c'],far:['#5c4a78','#2a2048'],sign:['#ff6ab0','#ff9a3d']},
{n:'Tour Platine',wall:'#47589a',l:'#364580',edge:'#f0dca0',sky:['#3f62a8','#ffb07a'],far:['#a07a9c','#4d4f82'],sign:['#ffe9a8','#5ff0ff']}];
const fr=t=>t.replace(/ ([:!?;])/g,'\u00a0$1');
const alea=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
const q=i=>o.N[i].d===4?3:3-o.N[i].d,yE=i=>Math.round(TOIT+(9-i)*rh),ferme=i=>i>o.haut()&&!o.gagne(i);
function monte(d,opt){f=d;o=opt;f.insertAdjacentHTML('beforeend',`<section data-e="tour" hidden><div><canvas id="mur" aria-hidden="true"></canvas><h2 id="tt" tabindex="-1">Tes conquêtes</h2><button id="maison">Accueil</button><ol id="etages" reversed></ol><canvas id="lui" width="40" height="52" aria-hidden="true"></canvas></div><footer><button class="go" id="monter"></button></footer></section>
<section data-e="fiche" hidden><div id="aff"><canvas id="po" width="390" height="400" role="img"></canvas><button id="ret">Retour</button><div><h2 id="nom" tabindex="-1"></h2><p id="ou"></p></div></div>
<div id="txt"><p id="his"></p><div id="ris"><canvas id="ma" width="84" height="92" aria-hidden="true"></canvas><div><h3 id="rt"></h3><p id="rp"></p></div></div><p id="cmd">Pousse un peu le joystick pour marcher, jusqu'au bord pour courir. Courir s'entend.</p></div><footer><button class="go" id="parti"><span>C'est parti</span></button></footer></section>`);
 $('maison').onclick=o.accueil;new ResizeObserver(()=>{if(!$('mur').closest('section').hidden){mur();liste()}}).observe($('mur').parentNode);amant()}
function mur(){const d=$('mur').parentNode.getBoundingClientRect(),haut=o.haut();if(!d.height)return;W=Math.round(d.width);H=Math.round(d.height);rh=(H-TOIT-8)/10;
 const v=$('mur');v.width=W;v.height=H;const x=v.getContext('2d'),R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))};
 const g=x.createLinearGradient(0,0,0,H);[[0,'#3f62a8'],[.22,'#ffb07a'],[.45,'#a8607c'],[.7,'#3a3560'],[1,'#0a0d1e']].forEach(([p,c])=>g.addColorStop(p,c));x.fillStyle=g;x.fillRect(0,0,W,H);
 for(let i=0;i<4;i++){const h=H*(.25+alea(i)*.45),bx=i*13-6;R(bx,H-h,14,h,i%2?'#14122a':'#1d1a3a');for(let y=H-h+8;y<H;y+=11)if(alea(y+i)>.5)R(bx+4,y,3,4,Q[i].sign[0])}
 for(let i=0;i<10;i++){const k=q(i),c=Q[k],y=yE(i),h=yE(i-1)-y,non=ferme(i),pris=o.gagne(i);R(L,y,W-L-6,h,c.wall);
  if(k===0)for(let a=L;a<W-6;a+=66)R(a,y,2,h,c.l);
  if(k===1)for(let b=0,j=0;b<h;b+=6,j++){R(L,y+b,W-L-6,1,c.l);for(let a=L+(j%2)*8;a<W-6;a+=16)R(a,y+b,1,6,c.l)}
  if(k===2)for(let a=L+6;a<W-6;a+=18)R(a,y,6,h,c.l);
  if(k===3)for(let a=L;a<W-6;a+=36){R(a,y,2,h,c.edge);R(a+8,y+5,3,h-10,'#6a80c4');R(a+13,y+5,1,h-10,'#6a80c4')}
  R(L+96,y+3,W-L-108,h-6,c.wall);
  if(non){x.fillStyle='rgb(14 10 30/.52)';x.fillRect(L,y,W-L-6,h)}
  R(L-3,y+h-3,W-L,3,non?c.l:c.edge);
  const wx=L+8,wy=y+4,ww=82,wh=h-10;R(wx-2,wy-2,ww+4,wh+4,'#1a0a24');
  if(non){R(wx,wy,ww,wh,'#1c1a36');const s=P.fait(ww,wh,z=>P.femme(z,i,ww/2,wh*.56,.5));x.drawImage(P.plein(s,'#0b0918'),wx,wy);for(let b=wy+3;b<wy+wh*.3;b+=5)R(wx,b,ww,3,'#454064')}
  else{R(wx,wy,ww,wh,pris?'#ffb35c':'#ff5a9a');R(wx,wy,ww,3,'#ffe9c0');x.drawImage(P.fait(ww,wh,z=>P.femme(z,i,ww/2,wh*.56,.5,pris),'#1a0a24'),wx,wy);R(wx,wy,8,wh,'#b3142a');R(wx+ww-8,wy,8,wh,'#b3142a');R(wx+3,wy,2,wh,'#e5586a');R(wx+ww-5,wy,2,wh,'#e5586a')}}
 R(L-6,TOIT-6,W-L+4,6,'#f0dca0');
 R(19,TOIT-10,6,H,'#1a0a24');R(20,TOIT-10,3,H,'#a7b2d0');for(let y=TOIT+16;y<H;y+=rh)R(17,y,28,3,'#66728c');
 $('lui').style.transform=pos(haut)}
const pos=i=>`translate(${i>9?W-52:3}px,${i>9?TOIT-54:yE(i)+rh/2-26}px)`;
function amant(){const x=$('lui').getContext('2d'),R=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)},F='#1a0a24',S='#eab891',O='#c98f67';
 // vu de dos, en caleçon, agrippé à la gouttière
 R(9,2,16,13,F);R(11,1,12,2,F);R(11,3,12,9,'#5a3018');R(11,3,4,9,'#2e160c');R(17,4,4,2,'#8a5030');R(10,8,1,3,S);R(23,8,1,3,S);R(14,12,6,3,O);
 R(7,13,20,17,F);R(9,15,16,13,S);R(9,15,4,13,O);R(16,17,2,9,O);
 R(25,5,7,14,F);R(26,7,4,10,S);R(21,3,9,6,F);R(22,4,6,3,S);R(4,14,7,12,F);R(5,15,4,9,O);R(6,22,10,5,F);R(7,23,8,3,O);
 R(8,27,18,10,F);R(10,28,14,7,'#fff');for(const[a,b]of[[12,29],[17,31],[21,29],[13,33]])R(a,b,2,2,'#e5383b');
 R(20,34,9,11,F);R(21,35,6,8,S);R(18,42,11,6,F);R(19,43,8,3,S);R(8,34,8,16,F);R(9,35,5,13,O);R(8,46,11,5,F);R(9,47,8,3,O)}
function liste(){const haut=o.haut();$('etages').innerHTML=o.N.map((n,i)=>[n,i]).reverse().map(([n,i])=>{const y=yE(i),s=`style="top:${y}px;height:${yE(i-1)-y-3}px"`;
  if(ferme(i))return`<li><button disabled ${s}><span><b>Niveau ${i+1}</b><small>${Q[q(i)].n}</small></span></button></li>`;
  return`<li><button data-i="${i}" ${s} class="${i===haut?'ici':''}"><span><b>${n.f}</b><small>Mari : ${n.m}</small></span><span class="t">${o.temps(i)}</span></button></li>`}).join('');
 for(const b of $('etages').querySelectorAll('[data-i]'))b.onclick=()=>o.fiche(+b.dataset.i);
 $('monter').textContent=haut>9?'Rejouer le niveau 1':'Monter chez '+o.N[haut].f;$('monter').onclick=()=>o.fiche(haut>9?0:haut)}
/* depuis : étage d'où il grimpe, après une victoire */
function tour(depuis){mur();liste();$('tt').focus({preventScroll:true});
 if(depuis>=0&&!calme)$('lui').animate([{transform:pos(depuis)},{transform:pos(o.haut())}],{duration:900,delay:250,fill:'backwards',easing:'steps(12)'})}
function fiche(i,retour){const n=o.N[i],c=Q[q(i)];$('nom').closest('section').scrollTop=0;
 $('nom').textContent=n.f;$('ou').textContent=`Niveau ${i+1}, ${c.n}`;$('his').textContent=fr(n.h);$('rt').textContent=fr('Le risque : un mari '+n.m);$('rp').textContent=fr(n.r);$('cmd').hidden=!!i;
 $('ret').onclick=retour;$('parti').onclick=()=>o.jouer(i);
 const v=$('po'),x=v.getContext('2d'),w=390,h=400,g=x.createLinearGradient(0,0,0,h);v.setAttribute('aria-label',`Portrait de ${n.f}, qui te fait un clin d'œil`);
 g.addColorStop(0,c.sky[0]);g.addColorStop(1,c.sky[1]);x.fillStyle=g;x.fillRect(0,0,w,h);
 for(let k=0;k<13;k++){const bx=k*31-6,t=150+alea(k+q(i)*9)*90;x.fillStyle=c.far[k%2];x.fillRect(bx,t|0,30,h);for(let y=(t|0)+9;y<h;y+=13)for(let z=0;z<2;z++)if(alea(k*31+y+z*7)>.55){x.fillStyle=c.sign[(k+z)%2];x.fillRect(bx+6+z*12,y,5,6)}}
 x.globalAlpha=.55;x.fillStyle=c.sign[0];x.beginPath();x.arc(235,150,135,0,7);x.fill();x.globalAlpha=1;
 x.drawImage(P.fait(w,h,z=>P.femme(z,i,235,172,1.95,true),'#1a0a24'),0,0);
 const coeur=(a,b,r,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(a,b+r);x.bezierCurveTo(a-r*1.9,b-r*.2,a-r*.9,b-r*1.5,a,b-r*.45);x.bezierCurveTo(a+r*.9,b-r*1.5,a+r*1.9,b-r*.2,a,b+r);x.fill()};
 for(const[a,b,r]of[[90,150,11],[62,190,7],[362,96,9],[110,108,6]]){coeur(a,b,r+3.4,'#1a0a24');coeur(a,b,r,'#ff4d7a')}
 const m=$('ma').getContext('2d');m.clearRect(0,0,84,92);m.drawImage(P.fait(84,92,z=>P.mari(z,i,41,44,1.15),'#1a0a24'),0,0);
 (matchMedia('(hover:hover)').matches?$('parti'):$('nom')).focus({preventScroll:true})}
return{monte,tour,fiche}})();

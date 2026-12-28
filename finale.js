/* Scène finale de « Ciel, mon mari ! », après le niveau 10 : les dix femmes gênées devant, les cocus en foule derrière, la façade qu'on remonte, l'amant sur le toit.
   Finale.montre(boite, {temps(), suite, revoir}) ; temps() : secondes écoulées depuis le début (l'horloge du son quand il y en a un) ; renvoie {fin()}, qui saute à l'image finale */
window.Finale=(()=>{
const Po=Portraits,W=390,calme=matchMedia('(prefers-reduced-motion:reduce)').matches,FETE=7.2727,BT=.454545,MONTE=3.6364;
let c,H=585;
const p=(col,d)=>{c.fillStyle=col;c.fill(new Path2D(d))},tr=(col,w,d)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(d))};
const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const alea=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)},cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),doux=k=>k*k*(3-2*k),rebond=k=>k>=1?1:1+2.7*(k-1)**3+1.7*(k-1)**2;
const fait=(w,h,fn,col)=>Po.fait(w,h,x=>{c=x;fn()},col);
/* Membre : un tube qui s'affine, en trois tons, lumière à droite */
const tube=(pts,t)=>{for(const[col,dx,k]of[[t[0],0,1],[t[1],1.6,.78],[t[2],4,.3]]){c.fillStyle=col;for(let i=0;i<pts.length-1;i++){const[a,b,r0]=pts[i],[d,e,s0]=pts[i+1],r=r0*k,s=s0*k,n=Math.atan2(e-b,d-a)+Math.PI/2,C=Math.cos(n),S=Math.sin(n);c.beginPath();c.moveTo(a+dx+C*r,b+S*r);c.lineTo(d+dx+C*s,e+S*s);c.lineTo(d+dx-C*s,e-S*s);c.lineTo(a+dx-C*r,b-S*r);c.fill()}for(const[a,b,r]of pts){c.beginPath();c.arc(a+dx,b,r*k,0,7);c.fill()}}};
const O='#a9744f',M='#dca47c',K='#f3c6a2',PEAU=[O,M,K];
/* La tête de l'écran de victoire, avec un sourire plus large */
function tete(x,y,s,an){c.save();c.translate(x,y);c.rotate(an);c.scale(s,s);
 p('#96623f','M-19 6C-14 24 -2 36 12 33C18 31 22 26 23 20L4 14Z');
 p('#c98f67','M-20 -6C-22 -32 4 -44 20 -34C27 -28 27 -18 27 -10L28 6C27 16 22 25 14 28C2 30 -12 22 -19 9Z');p('#eab891','M-10 -10C-12 -32 6 -42 20 -34C27 -28 27 -18 27 -10L28 6C27 16 22 24 14 26.5C4 27 -5 18 -8 6Z');p(K,'M12 -30C20 -34 25 -28 25.6 -18L20 -18C18 -24 16 -28 12 -30Z');
 p(O,'M-24 -7a6 8 0 1 0 12 0a6 8 0 1 0 -12 0Z');p(M,'M-22 -7a4.4 6.2 0 1 0 8.8 0a4.4 6.2 0 1 0 -8.8 0Z');tr('#96623f',1.4,'M-19 -9C-16 -11 -15 -7 -17 -4');
 p('#fff','M-3 -11C1 -15 8 -15 11 -10C7 -7 0 -7 -3 -11Z');p('#fff','M18 -11C20 -15 25 -15 26.6 -11C24 -8 20 -8 18 -11Z');p('#3a1c10','M4 -14h5v6h-5ZM21 -14h4v6h-4Z');p('#fff','M7 -13h1.6v1.6h-1.6ZM23.4 -13h1.4v1.6h-1.4Z');p('#c98f67','M-4 -12C1 -18 9 -17 12 -11C7 -13.6 1 -13.4 -4 -12ZM17 -12C20 -17 26 -16 27 -12C24 -13.6 20 -13.6 17 -12Z');tr('#2a1020',1.8,'M-4 -11.4C1 -14 7 -14 11.6 -10.6M17.6 -11.4C20 -14 24.6 -14 27 -11.6');
 tr('#2e160c',3.8,'M-6 -19C0 -25 7 -24 11 -19');tr('#2e160c',3.4,'M18 -20C21 -22 25 -22 27 -18');
 p('#c98f67','M14 -10L20 -2C22 1 20 3 16 3L11 2C10 0 13 -1 14 -10Z');p(K,'M16 -9L20 -3C18 -1 16 -1 15.4 -3Z');
 p('#7a1a26','M-5 6C5 10 18 9 26.6 4C28 17 20 25 11 25C2 25 -4 17 -5 6Z');p('#fff','M-3.4 7.6C6 11.6 18 10.4 25.6 6C25.6 12 22 16.4 11 16.8C2 16.4 -2.4 13 -3.4 7.6Z');p('#fff','M2 20.4C8 22.6 15 22.4 20 19.4C17 23 14 23.8 11 23.8C7 23.8 4 23 2 20.4Z');tr('#a8704c',1.8,'M-8 3C-9 6 -7 8 -5 9');
 p('#2e160c','M-22 -8C-34 -14 -36 -34 -26 -42C-24 -54 -4 -62 14 -54C28 -56 34 -44 28 -32C22 -38 12 -36 4 -32C-4 -30 -8 -24 -10 -14L-13 -4L-17 -14Z');p('#4a2616','M-20 -16C-30 -24 -28 -38 -18 -44C-8 -56 8 -56 16 -50C26 -52 30 -42 27 -35C18 -42 6 -40 -2 -34C-10 -30 -14 -24 -14 -14Z');tr('#7a4526',2.2,'M-20 -28C-14 -42 2 -50 18 -46M-17 -20C-12 -34 0 -42 12 -42');c.restore()}
/* L'amant en pied, bras levés, jambes écartées. Repère : entre ses pieds. b : balancement du bras qui agite le pantalon */
const AW=230,AH=330,AX=112,AY=318;
function amant(b){c.save();c.translate(AX,AY);
 // le pantalon, brandi comme un drapeau
 const mx=64+b*7,my=-262,w=b*8;p('#1d3450',`M${mx-6} ${my-6}L${mx+36} ${my-22+w}L${mx+44} ${my-8+w}C${mx+40} ${my+18} ${mx+46} ${my+40} ${mx+34-w} ${my+66}L${mx+17-w} ${my+62}C${mx+25} ${my+40} ${mx+22} ${my+22} ${mx+20} ${my+12}C${mx+14} ${my+30} ${mx+16} ${my+44} ${mx+4-w} ${my+60}L${mx-10-w} ${my+52}C${mx-2} ${my+34} ${mx-6} ${my+14} ${mx-6} ${my-6}Z`);
 p('#2f5a80',`M${mx+4} ${my-5}L${mx+34} ${my-17+w}L${mx+39} ${my-8+w}C${mx+36} ${my+18} ${mx+41} ${my+38} ${mx+31-w} ${my+60}L${mx+24-w} ${my+58}C${mx+30} ${my+36} ${mx+28} ${my+14} ${mx+22} ${my+4}C${mx+12} ${my+20} ${mx+11} ${my+38} ${mx+1-w} ${my+55}L${mx-4-w} ${my+51}C${mx+5} ${my+34} ${mx+2} ${my+12} ${mx+4} ${my-5}Z`);tr('#ffd98a',2.4,`M${mx-3} ${my-4}L${mx+36} ${my-19+w}`);
 // jambes et pieds
 tube([[-13,-92,17],[-30,-48,12],[-33,-10,7]],PEAU);tube([[15,-92,17],[33,-48,12],[36,-10,7]],PEAU);
 p(O,'M-42 -10L-26 -10L-25 0L-52 0C-52 -5 -46 -6 -42 -10Z');p(M,'M-38 -9L-28 -9L-27 -2L-47 -2Z');p(O,'M28 -10L44 -10C48 -6 56 -5 56 0L27 0Z');p(M,'M32 -9L43 -9L51 -2L31 -2Z');
 tr('#a8704c',1.8,'M-35 -50C-31 -46 -26 -46 -22 -49M27 -49C31 -46 36 -46 40 -50');
 // bras arrière et torse
 tube([[-38,-166,13],[-66,-200,10],[-58,-246,7]],PEAU);
 p(O,'M-48 -168C-44 -182 -20 -186 0 -186C24 -186 46 -182 50 -168C52 -148 36 -126 32 -96L-30 -96C-32 -126 -50 -148 -48 -168Z');p(M,'M-38 -170C-34 -180 -14 -183 2 -183C24 -183 44 -180 47 -167C48 -148 34 -126 30 -96L-22 -96C-22 -126 -40 -146 -38 -170Z');
 p(K,'M10 -172C26 -178 42 -174 43 -162C42 -148 30 -142 10 -148Z');p('#e8b48c','M-32 -164C-24 -174 -8 -174 4 -170L4 -148C-10 -142 -30 -146 -32 -164Z');
 tr('#a8704c',2.2,'M-36 -152C-26 -142 -6 -142 5 -149C16 -142 34 -144 43 -154M5 -172L5 -149M5 -140L5 -104');tr('#b98058',1.8,'M-15 -132L0 -131M10 -131L24 -132M-14 -119L0 -118M10 -118L23 -119');dot(-20,-153,2,'#a05a42');dot(30,-154,2,'#a05a42');dot(5,-106,1.5,'#a05a42');
 // caleçon à pois
 p('#c9c2d6','M-31 -99L33 -99L44 -58L6 -60L3 -76L-1 -60L-42 -58Z');p('#fff','M-20 -99L33 -99L42 -61L9 -63L5 -80L-2 -63L-30 -61Z');p('#e5383b','M-31 -102L33 -102L33 -95L-31 -95Z');for(const[x,y]of[[-23,-86],[-10,-78],[-30,-70],[-15,-66],[6,-88],[20,-84],[31,-74],[17,-69],[-5,-90]])dot(x,y,3,'#e5383b');
 // cou, bras avant, mains
 p(O,'M-9 -204L-12 -180C-4 -172 12 -172 19 -181L18 -204Z');p(M,'M3 -200L-2 -180C6 -174 14 -176 19 -181L17 -200Z');
 tube([[40,-166,13],[68,-202,10],[62+b*5,-250,7]],PEAU);
 dot(62+b*6,-257,10,O);dot(64+b*6,-258,7.6,M);tr(O,1.6,`M${58+b*6} -262L${70+b*6} -264M${58+b*6} -257L${71+b*6} -258`);
 // main gauche : doigts en V
 tr(O,7,'M-59 -256L-68 -276M-56 -256L-50 -278');tr(M,4.4,'M-58 -256L-67 -275M-55 -256L-49 -277');dot(-57,-254,9.4,O);dot(-55,-255,7.2,M);tr(O,1.5,'M-60 -252L-51 -254');
 tete(3,-222,.94,-.12);c.restore()}
const DENT=[AX+15,AY-212];
/* Façade : dix étages, du quartier pauvre au quartier riche, comme sur l'écran des conquêtes */
const Q=[['#3b4456','#2c3444','#5a6a80'],['#6c3a30','#532a24','#c98a3a'],['#7a3f5c','#5c2c46','#ff9a3d'],['#47589a','#364580','#f0dca0']],QU=[0,0,1,1,2,2,2,3,3,3],E=104,TX=52,TW=286;
let TOUR,VILLE,AM=[],MA=[],FE=[];
/* niveau, x, hauteur du visage au-dessus du bas, échelle. Les cocus derrière, les femmes devant ; chacun est près de la sienne */
const COCUS=[[1,58,212,.6],[3,136,216,.6],[4,214,218,.6],[6,292,216,.6],[8,362,212,.6],[0,22,170,.66],[2,98,172,.66],[5,178,174,.66],[7,256,172,.66],[9,334,170,.66]],
 FEMMES=[[1,46,112,.64],[3,122,116,.64],[5,196,118,.64],[4,270,116,.64],[6,346,112,.64],[0,36,54,.74],[2,116,54,.74],[9,196,58,.8],[7,276,54,.74],[8,354,54,.74]];
function prepare(){if(TOUR)return;
 TOUR=Po.toile(W,E*10+30);c=TOUR.getContext('2d');
 for(let i=0;i<10;i++){const[m,o,e]=Q[QU[i]],y=16+(9-i)*E,k=QU[i];box(TX,y,TW,E,m);
  if(k===0)for(let x=TX;x<TX+TW;x+=58)box(x,y,2,E,o);if(k===1)for(let b=0,j=0;b<E;b+=8,j++){box(TX,y+b,TW,1,o);for(let x=TX+(j%2)*10;x<TX+TW;x+=20)box(x,y+b,1,8,o)}if(k===2)for(let x=TX+8;x<TX+TW;x+=22)box(x,y,8,E,o);if(k===3)for(let x=TX+4;x<TX+TW;x+=30){box(x,y+8,4,E-16,'#6a80c4');box(x+10,y+8,1,E-16,'#6a80c4')}
  box(TX+TW-26,y,26,E,'rgba(10,6,40,.28)');box(TX-5,y+E-6,TW+10,6,e);box(TX-5,y+E,TW+10,4,'rgba(10,6,40,.35)');
  for(const x of[TX+26,TX+176]){box(x-5,y+13,94,72,'#1a0a24');const g=c.createLinearGradient(0,y+18,0,y+80);g.addColorStop(0,'#ffe9a8');g.addColorStop(1,'#ff9a5a');c.fillStyle=g;c.fillRect(x,y+18,84,62);
   // lit défait, lampe, rideaux ouverts
   if(x<TX+100){box(x+22,y+62,48,18,'#b3142a');box(x+22,y+56,16,8,'#fff');box(x+42,y+58,28,8,'#f3efff')}else{box(x+54,y+52,3,28,'#7a3a2a');c.fillStyle='#ff6a4a';c.beginPath();c.moveTo(x+48,y+54);c.lineTo(x+64,y+54);c.lineTo(x+60,y+42);c.lineTo(x+52,y+42);c.fill()}
   for(const[a,s]of[[x,1],[x+84,-1]]){box(s>0?a:a-15,y+18,15,62,'#b3142a');box(s>0?a+4:a-7,y+18,3,62,'#e5586a');box(s>0?a+11:a-14,y+18,2,62,'#7a0c1c')}box(x-8,y+84,100,5,e)}}
 // le toit
 box(TX-12,4,TW+24,14,'#f0dca0');box(TX-12,14,TW+24,5,'#a8843a');box(TX-12,4,TW+24,3,'#fff6d8');
 VILLE=Po.toile(W,420);c=VILLE.getContext('2d');for(const[n,min,pas,col]of[[1,90,30,'#7a4a8a'],[2,190,42,'#3a2560']])for(let j=0;j*pas<W;j++){const x=j*pas,t=min+alea(j*n+3)*130;box(x,t,pas-3,420,col);for(let y=t+8;y<420;y+=11)for(let u=5;u<pas-9;u+=8)if(alea(y*3+x+u)>.62)box(x+u,y,3,4,n>1?'#ffb35c':'#ffd0a0')}
 AM=[-1,-.5,0,.5,1].map(b=>fait(AW,AH,()=>amant(b),'#1a0a24'));
 const V='#7d46c8',VO='#4c2a7c';
 COCUS.forEach(([i,x0,,s])=>{const w=Math.ceil(116*s),h=Math.ceil(150*s);
  MA[i]=[0,1].map(q=>fait(w,h,()=>{c.save();c.translate(w*.56,h*.38);c.scale(s,s);p(VO,'M-30 50h60v60h-60Z');p(V,'M-24 50h52v60h-52Z');c.restore();Po.mari(c,i,w*.56,h*.38,s,(x0-195)/195*.32+(q?.05:-.05));c.save();c.translate(w*.56,h*.38);c.scale(s,s);
   // le poing levé, juste devant l'épaule
   const y=q?-24:-8,x=q?-40:-45;tr(VO,17,`M-27 38L${x} ${y+16}`);tr(V,10,`M-25 37L${x+2} ${y+17}`);dot(x,y,11.5,'#a8321e');dot(x+1.6,y-1,9,'#e0523a');tr('#a8321e',2,`M${x-6} ${y-4}L${x+8} ${y-5}M${x-6} ${y+1}L${x+8} ${y}`);c.restore()},'#1a0a24'))});
 FEMMES.forEach(([i,,,s])=>{const fw=Math.ceil(140*s),fh=Math.ceil(180*s);
  FE[i]=['cote','haut'].map(g=>fait(fw,fh,()=>{Po.femme(c,i,fw/2,fh*.41,s,g);if(i%3===1){const T={brun:['#7e4a30','#b0714a'],dore:['#b57a50','#e2ac7e'],clair:['#cf9474','#f3c8a8'],fonce:['#553020','#87523a']}[['clair','brun','clair','dore','clair','clair','fonce','clair','dore','brun'][i]];
    // la main devant la bouche
    c.save();c.translate(fw/2,fh*.41);c.scale(s,s);tr(T[0],13,'M34 74L16 32');tr(T[1],9,'M35 74L17 32');p(T[0],'M-9 13C-4 9 18 10 22 18C24 28 16 35 6 33C-4 32 -12 22 -9 13Z');p(T[1],'M-6 15C0 11 16 12 19 19C21 27 14 32 6 30C-2 29 -9 22 -6 15Z');tr(T[0],1.7,'M-6 19L7 18M-4 24L8 23');c.restore()}
   // goutte de gêne
   c.save();c.translate(fw/2,fh*.41);c.scale(s,s);p('#8fd8ff',`M${i%2?-27:32} -24C${i%2?-34:25} -13 ${i%2?-20:39} -13 ${i%2?-27:32} -24Z`);c.restore()},'#1a0a24'))})}
const CRIS=['HOUUU !','DESCENDS !','REMBOURSEZ !','MA FEMME !','HOUUU !','EN CALEÇON ?!','VOYOU !','MES CORNES !'],QUI=[4,3,8,1,6,3,1,6];
let bulles=[];
function foule(t,dy,fete){const bas=H+dy;bulles=[];
 for(const[i,x,h,s]of COCUS){const f=t/BT+i*.37,saut=calme?0:Math.abs(Math.sin(f*Math.PI))**.7*(fete?10:6)*s,q=calme?i%2:Math.floor(f*2)%2,y=bas-h,m=MA[i][q];
  c.drawImage(m,Math.round(x-m.width*.56),Math.round(y-m.height*.38-saut));
  // fumée des cornes
  if(!calme)for(let j=0;j<2;j++){const z=(t*1.1+j*.5+i*.23)%1;c.globalAlpha=(1-z)*.55;dot(x+(j?16:-16)*s+Math.sin(z*6+i)*3,y-38*s-saut-z*22*s,(3+z*6)*s,'#fff');c.globalAlpha=1}}
 // tomates lancées vers le toit, elles retombent toujours avant
 if(!calme)for(let k=0;k<4;k++){const u=t/(BT*4)+k*.25,z=u%1,n=Math.floor(u)*4+k,a=40+alea(n)*310,b=a+(195-a)*.7,x=a+(b-a)*z,y=bas-215-(fete?66:230)*4*z*(1-z);if(z>.03&&z<.97){dot(x,y,5.5,'#1a0a24');dot(x,y,4,'#e5383b');box(x-1,y-6,3,3,'#3c9a62')}}
 for(const[i,x,h,s]of FEMMES){const F=FE[i][calme?i%2:Math.floor(t/(BT*4)+i*.6)%3===2?1:0],d=calme?0:Math.round(Math.sin((t/BT+i)*Math.PI/4)*2);c.drawImage(F,Math.round(x-F.width/2+d),Math.round(bas-h-F.height*.41))}
 const n=Math.floor(t/(BT*3)),k=n%8,z=(t/(BT*3))%1,P=COCUS.find(q=>q[0]===QUI[k]),by=bas-P[2]-(fete?44:50)-(calme?0:rebond(cl(z*6))*4);if((calme||z<.86)&&by<H-30)bulles.push([CRIS[k],P[1],by])}
const TEINTES=['#ffd23f','#ff5a9a','#5ff0ff','#fff','#9bff8a'];
function feu(t,x,y,n,r){for(let k=0;k<n;k++){const T=3.6,u=(t+k*T/n)%T,v=Math.floor((t+k*T/n)/T)*7+k,X=x+(alea(v+2)-.5)*330,Y=y+alea(v+5)*150,col=TEINTES[v%5];
  if(u<.6){const z=u/.6;box(X-1,H-(H-Y)*z,2,10,'#fff')}else{const z=(u-.6)/1.5;if(z<1){const R=r*(1-(1-z)**3);c.globalAlpha=1-z*z;for(let j=0;j<22;j++){const a=j/22*6.283,q=j%2?1:.62;box(X+Math.cos(a)*R*q-1.5,Y+Math.sin(a)*R*q+z*z*26-1.5,3,3,j%4?col:'#fff')}c.globalAlpha=1}}}}
/* Tout est calculé à partir de t : la même image au même instant de la musique */
function scene(t){const k=doux(cl((t-MONTE)/(FETE-MONTE-.1))),fete=t>=FETE,u=t-FETE;bulles=[];
 const ech=Math.min(1.12,Math.max(.7,(H-62-228)/330)),toit=H-226|0,camBas=H-(E*10+16)-20,yT=Math.round(camBas+(toit-camBas)*k);   // position du toit à l'écran
 const g=c.createLinearGradient(0,0,0,H);[[0,'#2a1458'],[.35,'#8a3a86'],[.62,'#ff7a6a'],[.85,'#ffd08a']].forEach(([a,b])=>g.addColorStop(a,b));c.fillStyle=g;c.fillRect(0,0,W,H);
 const cx=195,cy=toit-175*ech;
 if(fete){const a0=calme?0:u*.16,e=calme?1:cl(u*3);c.globalAlpha=.3;c.fillStyle='#fff2b0';for(let i=0;i<14;i++){const a=a0+i/14*6.283;c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*800*e,cy+Math.sin(a)*800*e);c.lineTo(cx+Math.cos(a+.22)*800*e,cy+Math.sin(a+.22)*800*e);c.fill()}c.globalAlpha=.55;dot(cx,cy,118*ech*rebond(e),'#ffb03a');c.globalAlpha=1;dot(cx,cy,100*ech*rebond(e),'#ffd86a')}
 c.drawImage(VILLE,0,Math.round(H-420+80+k*60));
 if(fete&&!calme)feu(u,195,20,3,62);
 c.drawImage(TOUR,0,yT-4);
 if(fete){const e=calme?1:rebond(cl(u*3.2)),b=calme?0:Math.sin(u/BT*Math.PI),A=AM[Math.round((b+1)*2)],s=ech,sa=calme?0:Math.abs(Math.sin(u/BT*Math.PI))*5;
  c.save();c.beginPath();c.rect(0,0,W,toit+1);c.clip();c.imageSmoothingEnabled=false;const w=AW*s,h=AH*s,X=cx-AX*s-4,Y=toit+3-AY*s-sa+(1-e)*330;c.drawImage(A,Math.round(X),Math.round(Y),Math.round(w),Math.round(h));
  // l'éclat du sourire
  const z=calme?.5:((u+BT*3)%(BT*8))/(BT*2);if(z<1&&(calme||u>.35)){const r=Math.sin(z*Math.PI)*30,x=X+DENT[0]*s+7,y=Y+DENT[1]*s;c.fillStyle='#fff';c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4+z*.5,q=i%2?r*.13:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.fill()}
  c.restore();
  if(!calme){for(let i=0;i<46;i++){const v=60+alea(i)*70,y=(alea(i+70)*(H+40)+u*v)%(H+40)-20;if(u<1.6&&y>u*v+30)continue;const x=(alea(i+30)*W+Math.sin(u*2+i)*16+W)%W;box(x,y,3+i%3,Math.abs(Math.sin(u*5+i))*5+1,TEINTES[i%5])}}}
 // la foule descend avec la rue, puis revient sauter devant quand il apparaît
 const dy=fete?(calme?0:(1-rebond(cl((u-.25)*2.2)))*260):(yT-camBas);if(dy<300)foule(t,dy,fete);
 if(fete&&!calme&&u<.35){c.globalAlpha=(1-u/.35)*.7;box(0,0,W,H,'#fff');c.globalAlpha=1}}
const css=document.createElement('style');css.textContent=`
.f{display:flex;flex-direction:column;height:100%;max-width:480px;margin:auto;background:#120d26;color:#fff;font:700 16px/1.4 Nunito,system-ui,sans-serif}
.f *{box-sizing:border-box}.f-s{position:relative;flex:1;min-height:0;overflow:hidden}.f-s canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.f h2{position:absolute;left:0;right:0;top:max(10px,env(safe-area-inset-top));margin:0;text-align:center;font:400 clamp(40px,12.2vw,58px)/.95 "Jersey 10",Impact,sans-serif;color:#fff;paint-order:stroke;-webkit-text-stroke:10px #1a0a24;visibility:hidden;white-space:nowrap}
.f h2:focus{outline:none}.f.la h2{visibility:visible;animation:f-claque .22s backwards}
@keyframes f-claque{from{transform:scale(2.2);opacity:0}}
.f footer{flex:none;display:grid;grid-template-columns:1fr 1.4fr;gap:10px;padding:12px 16px max(18px,env(safe-area-inset-bottom))}
.f footer button{min-height:54px;border:0;border-radius:6px;font:400 28px/1 "Jersey 10",sans-serif;cursor:pointer;background:#ddd6f2;color:#160f2e;box-shadow:0 4px 0 #9088b8}
.f footer .f-go{background:#e5383b;color:#fff;box-shadow:0 4px 0 #8d1522}.f footer button:active{transform:translateY(3px);box-shadow:none}.f footer button:focus-visible{outline:3px solid #fff;outline-offset:3px}
.f .f-pa{grid-column:1/-1}.f.la .f-pa,.f:not(.la) :is(.f-re,.f-go){display:none}
@media(prefers-reduced-motion:reduce){.f *{animation:none!important}}`;document.head.append(css);
function montre(boite,o){prepare();boite.innerHTML=`<div class="f"><div class="f-s"><canvas role="img" aria-label="L'amant, en caleçon sur le toit, sourit et agite son pantalon. En bas, au premier plan, les dix femmes rougissent. Derrière elles, les dix maris à cornes le huent, le poing levé vers le toit."></canvas><h2 tabindex="-1">Roi de l'immeuble !</h2></div><footer><button class="f-pa">Passer</button><button class="f-re">Revoir</button><button class="f-go">Continuer</button></footer></div>`;
 const f=boite.firstChild,cv=f.querySelector('canvas'),bas=Po.toile(W,585);let la=false,vivant=true;
 const image=()=>{if(!vivant||!cv.isConnected)return;const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,3),w=Math.round(r.width*d),h=Math.round(r.height*d);if(w&&h){if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
   H=Math.max(480,Math.round(W*h/w));if(bas.height!==H)bas.height=H;const t=calme?FETE+2:Math.max(0,o.temps());c=bas.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;scene(t);
   const x=cv.getContext('2d'),s=w/W;x.setTransform(1,0,0,1,0,0);x.imageSmoothingEnabled=false;x.drawImage(bas,0,0,w,H*s);x.setTransform(s,0,0,s,0,0);
   for(const[m,bx,by]of bulles){x.font='400 21px "Jersey 10",sans-serif';const l=x.measureText(m).width+16,X=cl(bx-l/2,4,W-4-l);x.fillStyle='#1a0a24';x.fillRect(X-2,by-14,l+4,27);x.fillStyle='#fff';x.fillRect(X,by-12,l,23);x.fillRect(bx-3,by+11,6,5);x.fillStyle='#b3142a';x.textAlign='left';x.fillText(m,X+8,by+5)}
   if(!la&&t>=FETE+.3){la=true;f.classList.add('la');(matchMedia('(hover:hover)').matches?f.querySelector('.f-go'):f.querySelector('h2')).focus({preventScroll:true})}}
  if(!o.fige)requestAnimationFrame(image)};
 f.querySelector('.f-pa').onclick=()=>o.saute(FETE);f.querySelector('.f-re').onclick=o.revoir;f.querySelector('.f-go').onclick=o.suite;image();return{image,ferme(){vivant=false}}}
return{montre,prepare}})();

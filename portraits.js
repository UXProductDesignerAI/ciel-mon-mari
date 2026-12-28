/* Portraits de « Ciel, mon mari ! » : dix femmes et dix maris. Repère : centre du visage.
   Portraits.femme(ctx, i, x, y, echelle, clin) ; Portraits.mari(ctx, i, x, y, echelle) ; Portraits.net(canvas) ; Portraits.contour(canvas, couleur) */
window.Portraits=(()=>{
let c;
const p=(col,d)=>{c.fillStyle=col;c.fill(new Path2D(d))},tr=(col,w,d)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(d))},dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const PEAU={clair:['#cf9474','#f3c8a8','#f0a08c'],dore:['#b57a50','#e2ac7e','#d98468'],brun:['#7e4a30','#b0714a','#a8543c'],fonce:['#553020','#87523a','#8a3f34']};
/* cheveux [ombre, base, lumière], coiffure, haut [couleur, ombre], encolure, bijou */
const F=[
 {peau:'clair',ch:['#7c3a14','#b8622a','#e09a50'],co:'queue',ha:['#3f8fd0','#26608f'],en:'tee',bi:'creole',ye:'#3a6a3a',le:'#c8485a'},
 {peau:'brun',ch:['#140c18','#2c1c30','#5a3c5c'],co:'boucles',ha:['#e8508a','#a83060'],en:'bretelle',bi:'creole',ye:'#3a1c10',le:'#b3143a'},
 {peau:'clair',ch:['#8a5a1c','#d8a040','#ffd98a'],co:'chignon',ha:['#e07a30','#a8501c'],en:'col',bi:'puce',ye:'#2f6a94',le:'#c23a48'},
 {peau:'dore',ch:['#1a0e10','#3a2018','#6e4028'],co:'tresse',ha:['#d8283c','#8d1522'],en:'epaule',bi:'fleur',ye:'#4a2814',le:'#b3142a'},
 {peau:'clair',ch:['#5c1420','#a02838','#e06058'],co:'carre',ha:['#2f8a78','#1c5a50'],en:'V',bi:'puce',ye:'#2f7a50',le:'#c0243a'},
 {peau:'clair',ch:['#2a1a14','#54362a','#8a6048'],co:'haut',ha:['#2a2050','#160f2e'],en:'veste',bi:'perle',ye:'#5a3a1c',le:'#a81f36'},
 {peau:'fonce',ch:['#0e0a12','#241a2a','#4c3a58'],co:'lisse',ha:['#f0b030','#b0761c'],en:'bretelle',bi:'pendant',ye:'#2a140c',le:'#c0244a'},
 {peau:'clair',ch:['#b08a50','#ecd090','#fff2c8'],co:'court',ha:['#f3efff','#b9b2cc'],en:'veste',bi:'diamant',ye:'#3a78b0',le:'#c8142e'},
 {peau:'dore',ch:['#100a14','#221626','#54405c'],co:'cran',ha:['#b3142a','#6e0c1c'],en:'epaule',bi:'diamant',ye:'#3a2010',le:'#c00c28'},
 {peau:'brun',ch:['#2a140c','#5a3018','#a8683a'],co:'reine',ha:['#ffd05a','#b8842a'],en:'epaule',bi:'reine',ye:'#2f6a4a',le:'#b3142a'}];
const ARRIERE={
 queue(a,b,h){p(a,'M10 -50C34 -70 62 -50 58 -16C56 14 64 26 54 44C42 30 38 8 36 -10C34 -26 24 -36 12 -38Z');p(b,'M14 -48C34 -62 54 -46 52 -16C50 8 56 20 52 34C44 22 42 4 40 -12C36 -30 26 -38 14 -40Z');p(a,'M-26 4C-32 -40 -10 -54 4 -53C24 -53 34 -36 29 4Z')},
 boucles(a,b){for(const[x,y,r]of[[-32,-6,14],[-36,14,15],[-34,34,13],[38,-6,14],[42,14,15],[38,34,13],[-26,-28,16],[32,-28,16],[-10,-44,17],[14,-46,17]])dot(x,y,r+2,a);for(const[x,y,r]of[[-34,-6,11],[-38,14,11],[-34,34,9],[36,-8,11],[41,14,11],[38,33,9],[-26,-30,13],[31,-30,13],[-10,-46,14],[14,-48,14]])dot(x,y,r,b)},
 chignon(a,b,h){dot(4,-58,17,a);dot(3,-60,13,b);tr(h,2.4,'M-5 -62C0 -70 10 -70 13 -62');p(a,'M-27 6C-34 -38 -12 -52 4 -52C22 -52 36 -38 30 6Z')},
 tresse(a,b,h){p(a,'M-28 10C-36 -38 -14 -54 4 -54C24 -54 38 -38 32 10L34 30L18 30L-20 24Z')},
 carre(a){p(a,'M-36 24C-42 -30 -22 -56 4 -56C30 -56 46 -30 40 24C32 30 26 28 24 20L-20 20C-24 28 -30 30 -36 24Z')},
 haut(a,b){p(a,'M-28 6C-40 -40 -18 -68 8 -66C34 -64 42 -40 31 6Z');p(b,'M-22 -20C-32 -50 -10 -64 8 -62C30 -60 36 -42 30 -20Z')},
 lisse(a,b){p(a,'M-30 84C-38 40 -40 -8 -30 -34C-20 -56 26 -58 36 -34C46 -8 44 40 38 84Z');p(b,'M-26 80C-34 40 -35 -8 -26 -32C-16 -50 24 -52 32 -32C41 -8 39 40 34 80Z')},
 court(a){p(a,'M-26 8C-36 -34 -16 -54 6 -54C30 -54 38 -32 30 6L26 12L-22 14Z')},
 cran(a,b){p(a,'M-32 60C-44 34 -28 18 -34 -6C-38 -40 -12 -58 8 -56C36 -54 46 -28 38 0C34 18 52 30 44 60Z');p(b,'M-28 56C-38 34 -23 18 -29 -6C-32 -36 -10 -52 8 -51C32 -49 40 -26 33 0C29 18 46 32 39 56Z')},
 reine(a,b){p(a,'M-34 66C-50 40 -32 20 -36 -8C-40 -46 -12 -66 8 -64C40 -62 50 -30 41 0C36 20 58 40 46 66Z');p(b,'M-30 62C-44 40 -26 20 -31 -8C-34 -42 -10 -59 8 -58C36 -56 44 -28 36 0C31 20 52 40 41 62Z')}};
const AVANT={
 queue(a,b,h){p(b,'M-26 0C-32 -36 -12 -51 6 -50C24 -50 33 -36 29 0C27 -18 20 -32 6 -34C-10 -34 -22 -20 -26 0Z');tr(h,2.2,'M-18 -26C-10 -40 4 -44 16 -42');p('#ffd23f','M14 -52L24 -46L20 -40L11 -46Z')},
 boucles(a,b,h){for(const[x,y,r]of[[-22,-24,9],[-10,-34,10],[6,-37,10],[20,-32,9],[28,-18,8]])dot(x,y,r,b);for(const[x,y,r]of[[-24,-28,3],[-10,-39,3.4],[8,-42,3.4],[23,-35,3],[-38,8,3],[40,8,3],[36,28,2.6]])dot(x,y,r,h)},
 chignon(a,b,h){p(b,'M-27 2C-33 -36 -12 -50 4 -49C22 -50 34 -36 30 2C28 -14 24 -26 14 -33C0 -26 -18 -24 -22 -12C-24 -6 -24 -2 -27 2Z');tr(h,2,'M-20 -24C-10 -38 6 -44 18 -40');tr(b,2.4,'M-26 0C-28 10 -24 18 -27 26M30 0C32 10 28 16 31 24')},
 tresse(a,b,h){p(b,'M-28 6C-34 -36 -14 -52 4 -51C24 -51 36 -36 32 6C30 -14 24 -28 2 -36C-14 -30 -26 -16 -28 6Z');tr(h,2,'M-22 -20C-16 -36 -6 -42 2 -44');for(let i=0;i<6;i++){dot(-31+i*1.4,18+i*10,8-i*.7,a);dot(-32+i*1.4,17+i*10,6-i*.7,b)}p('#d8283c','M-30 70h10v5h-10Z')},
 carre(a,b,h){p(b,'M-32 20C-38 -28 -20 -51 4 -51C28 -51 42 -28 36 20C28 22 28 8 27 -12L-22 -12C-23 8 -24 22 -32 20Z');p(b,'M-24 -10C-24 -34 28 -34 29 -10C20 -14 -14 -14 -24 -10Z');tr(h,2.6,'M-22 -30C-12 -42 14 -44 26 -32')},
 haut(a,b,h){p(b,'M-27 4C-34 -34 -10 -52 10 -50C28 -48 35 -32 30 4C28 -12 24 -24 16 -32C2 -34 -20 -26 -27 4Z');tr(h,2.2,'M-14 -50C-4 -58 14 -58 22 -48M-20 -22C-12 -36 2 -42 14 -42')},
 lisse(a,b,h){p(b,'M-30 50C-36 0 -32 -34 -8 -48C2 -54 28 -50 34 -26C40 0 36 30 36 50C28 30 30 -4 26 -18C18 -28 4 -34 -6 -38C-18 -28 -24 -10 -24 10C-24 26 -26 40 -30 50Z');tr(h,2.4,'M-28 10C-30 -14 -24 -32 -12 -42M34 14C36 -8 32 -28 20 -40')},
 court(a,b,h){p(b,'M-27 6C-36 -30 -18 -53 6 -53C30 -53 37 -30 30 0C29 -10 27 -16 24 -20C10 -16 -8 -20 -18 -28C-20 -14 -23 -6 -23 4Z');p(h,'M-18 -32C-10 -48 12 -52 24 -40C10 -42 -4 -38 -18 -32Z');tr(a,1.6,'M-14 -28C-2 -22 12 -20 22 -23')},
 cran(a,b,h){p(b,'M34 22C42 0 40 -34 20 -46C4 -54 -20 -46 -28 -22C-32 -8 -28 0 -30 10C-22 0 -22 -14 -14 -24C0 -36 20 -32 24 -18C28 -4 22 6 34 22Z');tr(h,2.6,'M-24 -20C-16 -38 4 -46 18 -40C32 -32 32 -14 31 -2M-34 28C-30 36 -34 44 -30 50M40 30C44 38 38 44 41 50')},
 reine(a,b,h){p(b,'M-31 20C-40 -24 -20 -54 4 -54C10 -50 6 -42 0 -38C-14 -30 -24 -14 -23 6C-24 14 -28 18 -31 20ZM36 20C46 -20 32 -52 4 -54C2 -46 10 -40 16 -34C26 -24 28 -8 27 6C28 14 32 18 36 20Z');tr(h,2.6,'M-28 0C-30 -24 -18 -42 -4 -47M33 0C36 -22 26 -40 14 -47M-36 34C-32 42 -36 50 -32 56M42 34C46 42 42 50 44 56')}};
/* clin : true (clin d'œil), 'cote' ou 'haut' (gênée : regarde ailleurs, ou vers le toit) */
function femme(ctx,i,x,y,s,clin){const gene=clin==='cote'||clin==='haut',re=gene?clin==='haut'?[.5,-2.6]:[i%2?-3:3.2,1.6]:[0,0];if(gene)clin=false;c=ctx;const f=F[i],[ps,pb,pj]=PEAU[f.peau],[ca,cb,cl]=f.ch,[ha,ho]=f.ha;c.save();c.translate(x,y);c.scale(s,s);
 ARRIERE[f.co](ca,cb,cl);
 // cou, épaules, haut
 p(ps,'M-10 22L13 22L15 52L-14 52Z');
 const nu=f.en==='epaule'||f.en==='bretelle';
 if(nu){p(ps,'M-52 82C-50 58 -28 50 -13 45L15 45C30 50 54 58 58 82L62 170L-60 170Z');p(pb,'M-46 82C-42 60 -24 52 -10 46L14 45C30 50 50 58 54 82L58 170L-52 170Z');tr(ps,1.8,'M-24 60C-16 62 -8 62 -3 66M29 60C20 62 13 62 8 66')}
 if(f.en==='tee'){p(ho,'M-52 78C-48 52 -26 48 -14 45L3 58L17 45C30 48 52 52 58 78L62 170L-60 170Z');p(ha,'M-46 80C-40 58 -22 52 -12 48L3 62L16 47C30 50 50 54 56 78L60 170L-50 170Z');p(pb,'M-11 42L3 56L14 42Z');tr('#fff',2.4,'M-14 46L3 60L17 46')}
 if(f.en==='bretelle'){p(ho,'M-44 98C-30 88 -14 90 3 96C20 90 36 88 50 98L56 170L-54 170Z');p(ha,'M-36 98C-26 91 -12 92 3 99C20 92 36 90 49 99L54 170L-44 170Z');tr(ha,4,'M-27 54L-31 96M33 54L38 96')}
 if(f.en==='epaule'){p(ho,'M-56 88C-34 78 -14 90 3 92C20 90 40 78 62 88L66 170L-64 170Z');p(ha,'M-50 90C-32 83 -12 95 3 97C20 95 40 83 61 91L64 170L-54 170Z');tr(ho,1.6,'M-40 92C-26 92 -14 102 -4 106M46 92C34 92 22 102 12 106')}
 if(f.en==='col'){p(ho,'M-52 78C-48 52 -26 48 -14 45L3 66L17 45C30 48 52 52 58 78L62 170L-60 170Z');p(ha,'M-46 80C-40 58 -22 52 -12 48L3 68L16 47C30 50 50 54 56 78L60 170L-50 170Z');p(pb,'M-11 42L3 64L14 42Z');p('#fff1d6','M-15 42L3 66L-10 72L-24 50ZM18 42L3 66L16 72L28 50Z')}
 if(f.en==='V'){p(ho,'M-52 78C-48 52 -24 46 -12 44L3 72L16 44C30 48 52 52 58 78L62 170L-60 170Z');p(ha,'M-44 80C-40 58 -22 50 -13 47L3 76L17 46C30 50 50 54 56 78L60 170L-48 170Z');p(pb,'M-11 42L3 70L14 42Z')}
 if(f.en==='veste'){p(ho,'M-54 78C-50 52 -26 48 -14 44L17 44C32 48 54 52 60 78L64 170L-62 170Z');p(ha,'M-46 80C-42 58 -24 52 -14 47L17 47C32 52 52 56 58 78L62 170L-50 170Z');p(pb,'M-11 42L3 92L14 42Z');p(ho,'M-15 43L3 98L-6 104L-28 66L-20 62L-24 54ZM18 43L3 98L12 104L34 66L26 62L30 54Z')}
 p(ps,'M-10 24C-6 34 10 36 13 24L13 32C8 42 -4 42 -11 34Z');
 // visage
 p(ps,'M-25 -14C-26 -42 26 -44 26 -12C27 14 14 34 2 35C-10 34 -25 14 -25 -14Z');p(pb,'M-21 -14C-20 -40 26 -42 26 -12C27 14 14 33 3 34C-8 32 -21 12 -21 -14Z');
 c.globalAlpha=gene?1:.7;p(gene?'#ee5f5f':pj,'M-18 8a5.5 3.6 0 1 0 11 0a5.5 3.6 0 1 0 -11 0ZM13 8a5.5 3.6 0 1 0 11 0a5.5 3.6 0 1 0 -11 0Z');c.globalAlpha=1;
 // yeux
 for(const[d,k]of[[-10,0],[14,1]]){if(clin&&k){tr('#1f0c18',2.6,'M7 -5C11 -1 17 -1 21 -5');tr('#1f0c18',1.6,'M20 -4L24 -2M17 -2.4L20 1');continue}
  p('#fff',`M${d-7} -3C${d-4} -10 ${d+4} -10 ${d+7} -4C${d+4} 1 ${d-4} 1 ${d-7} -3Z`);dot(d+.8+re[0],-4+re[1],3.7,f.ye);dot(d+.8+re[0],-4+re[1],1.9,'#120810');dot(d+2+re[0],-5.6+re[1],1.2,'#fff');
  tr('#1f0c18',2.4,`M${d-7.6} -3.4C${d-4} -10.6 ${d+4} -10.6 ${d+7.6} -4.6`);tr('#1f0c18',1.8,k?`M${d+7} -5L${d+11} -8`:`M${d-7} -4L${d-11} -7`)}
 if(gene){tr(ca,2.8,'M-19 -13C-15 -17 -9 -21 -4 -20');tr(ca,2.8,'M8 -20C13 -21 19 -17 23 -13')}else{tr(ca,2.6,'M-18 -14C-14 -19 -8 -19 -4 -16');tr(ca,2.6,clin?'M8 -14C12 -17 18 -16 22 -13':'M8 -16C12 -20 18 -20 22 -15')}
 tr(ps,2,'M4 -2C6 4 7 8 2 9');
 // bouche : sourire en coin
 if(gene){p('#5a0c1c','M-7 18C-2 14 8 14 13 18C12 25 -5 25 -7 18Z');p('#fff','M-6 18C-1 15.4 8 15.4 12 18L11.4 20.6L-5.4 20.6Z');tr(f.le,2.6,'M-8 18.6C-3 13.6 9 13.6 14 18.6C11 25.6 -4 25.6 -8 18.6');tr('#c23a48',1.5,'M-16 5L-18 10M-11 5L-13 10M17 5L15 10M22 5L20 10')}else{p(f.le,'M-7 17C-3 13 0 13.6 3 15C6 13.6 9 13 14 15.4C11 23 7 25 3 25C-1 25 -5 22 -7 17Z');p('#fff','M-4 17C0 18 8 18 11 16.6C9 20 6 21 3 21C0 21 -3 19.6 -4 17Z');tr(ps,1.6,'M14 15.4L17 13');}
 AVANT[f.co](ca,cb,cl);
 const or='#ffc928',bl='#fff',bo=(x,y,r)=>{dot(x,y,r,'#8a7a9c');dot(x-.4,y-.4,r*.7,bl)},di=(x,y,r)=>{p('#5fb8e8',`M${x} ${y-r}L${x+r} ${y}L${x} ${y+r}L${x-r} ${y}Z`);p('#fff',`M${x} ${y-r}L${x+r*.5} ${y-r*.2}L${x} ${y+r*.3}L${x-r*.6} ${y}Z`)};
 if(f.bi==='creole')for(const x of[-25,29]){c.strokeStyle=or;c.lineWidth=2.4;c.beginPath();c.arc(x,14,6.5,0,7);c.stroke()}
 if(f.bi==='puce')for(const x of[-24,28])dot(x,9,2.4,or);
 if(f.bi==='fleur'){for(let q=0;q<5;q++)dot(27+Math.cos(q*1.257)*6,-30+Math.sin(q*1.257)*6,5,'#e5383b');dot(27,-30,3.4,or);dot(28,9,2.4,or)}
 if(f.bi==='perle'){for(const x of[-24,28])bo(x,10,3.4);for(let q=0;q<9;q++){const a=q/8*2-1;bo(2+a*16,58-a*a*12,2.9)}}
 if(f.bi==='pendant')for(const x of[-25,29]){tr(or,2,`M${x} 8L${x} 20`);p(or,`M${x} 16L${x+5} 26L${x-5} 26Z`)}
 if(f.bi==='diamant'||f.bi==='reine'){for(const x of[-25,29]){tr(or,1.6,`M${x} 6L${x} 13`);di(x,18,5.5)}tr(or,1.8,'M-15 48C-8 62 12 62 18 47');di(2,64,6.5);di(-7,58,3.6);di(11,58,3.6)}
 if(f.bi==='reine'){p('#b8842a','M-22 -42C-10 -52 18 -52 30 -42L28 -35C14 -43 -6 -43 -20 -35Z');for(const[x,y,r]of[[-14,-48,5],[-5,-54,6],[5,-59,8],[15,-54,6],[23,-47,5]])di(x,y,r)}
 c.restore()}
/* Les maris : cornes, visage rouge et violet partout, le métier se lit au couvre-chef et au col */
const M=['chauffeur','videur','chantier','boxe','petanque','juge','police','pdg','parrain','president'];
/* haut : inclinaison de la tête quand il hurle vers le toit (absent : de face) */
function mari(ctx,i,x,y,s,haut){const lv=haut!==undefined;c=ctx;const k=M[i];c.save();c.translate(x,y);c.scale(s,s);const V='#7d46c8',VO='#4c2a7c';
 p(VO,'M-30 60C-30 26 -16 17 0 17C16 17 30 26 30 60Z');p(V,'M-24 60C-24 28 -12 19 2 19C16 19 28 26 28 60Z');
 const chemise=(cr,no)=>{p('#f4f0ff','M-8 18L11 18L2 46Z');if(cr)p(cr,'M-1 23L5 23L7 44L2 50L-3 44Z');if(no)p(no,'M-6 20L1 23L10 20L10 28L1 25L-6 28Z')},revers=a=>p(a,'M-14 17L-8 17L2 46L-4 56L-20 26ZM17 17L11 17L2 46L8 56L23 26Z');
 if(k==='chauffeur'){chemise(VO);p(VO,'M-22 30h12v2h-12Z')}
 if(k==='videur'){p('#1a1226','M-9 17L12 17L10 23C4 26 -2 26 -7 23Z')}
 if(k==='chantier'){p('#ffb02e','M-20 20h8v40h-8ZM14 20h8v40h-8Z');p('#fff1d6','M-26 44h54v5h-54Z')}
 if(k==='boxe'){p('#fff1d6','M-17 16C-8 22 -8 40 -10 60L-20 60C-20 40 -22 28 -17 16ZM19 16C10 22 10 40 12 60L22 60C22 40 24 28 19 16Z')}
 if(k==='petanque'){p('#f2dfae','M-9 18L11 18L2 34Z');dot(2,41,1.8,'#f2dfae');dot(2,50,1.8,'#f2dfae')}
 if(k==='juge'){p('#1a1226','M-30 60C-30 26 -16 17 0 17C16 17 30 26 30 60Z');p(V,'M-13 19L-6 19L-2 60L-16 60ZM16 19L9 19L6 60L20 60Z');p('#fff','M-5 19L8 19L10 44L1.5 40L-7 44Z')}
 if(k==='police'){chemise('#1a1226');p('#ffc928','M-24 26h11v4h-11ZM16 26h11v4h-11Z');dot(-14,42,4,'#ffc928')}
 if(k==='pdg'){chemise('#e5383b');revers(VO)}
 if(k==='parrain'){chemise('#1a1226');revers('#2a1640');for(let q=0;q<4;q++)dot(-15+(q%2)*4,32+(q>1)*4,2.8,'#e5383b')}
 if(k==='president'){chemise('#1a1226');revers(VO);p('#2f58c8','M-28 32L-24 26L30 54L30 60L26 60Z');p('#fff','M-29 37L-28 32L26 60L18 60Z');p('#e5383b','M-30 43L-29 37L18 60L8 60Z')}
 if(lv){c.save();c.translate(0,12);c.rotate(haut);c.translate(0,-12)}
 for(const d of[-1,1]){c.save();c.scale(d,1);p('#8f7a5c','M8 -14C20 -14 25 -22 22 -36C33 -24 30 -6 11 -5Z');p('#efe2c4','M9 -14C22 -14 26 -22 23 -32C29 -22 26 -10 12 -8Z');c.restore()}
 p('#a8321e','M-17 -3C-18 -20 18 -20 17 -3C18 12 10 21 0 21C-10 21 -18 12 -17 -3Z');p('#e0523a','M-13 -3C-14 -18 18 -19 17 -3C17 11 10 19 1 19C-8 19 -13 11 -13 -3Z');
 p(k==='juge'||k==='president'?'#c9c4d8':'#2a1410','M-16 -4C-17 -19 18 -20 18 -5C14 -13 -8 -14 -16 -4Z');
 if(k==='videur')p('#a8321e','M-15 -8C-13 -21 15 -21 17 -9C8 -14 -6 -14 -15 -8Z');
 if(lv){const g=haut<0?1.6:-1.6;p('#fff','M-11 -7L-1 -4L-1 2L-10 2ZM14 -7L4 -4L4 2L13 2Z');p('#120a1c',`M${-7+g} -5.6h3.6v3.6h-3.6ZM${7+g} -5.6h3.6v3.6h-3.6Z`);tr('#1f100e',3.2,'M-13 -11L0 -6M16 -11L3 -6');
  p('#5a0c1c','M-8 7C-4 4 8 4 11 7C12 18 7 21 1.6 21C-4 21 -9 18 -8 7Z');p('#fff','M-7 7.4C-3 5.4 7 5.4 10 7.4L9 10.4L-6 10.4Z');p('#e8707a','M-4 18C-2 14.6 5 14.6 7 18C5 20.4 -2 20.4 -4 18Z');p('#1f100e','M-11 8C-9 2 0 1 1.6 3C3 1 12 2 14 8C9 5 5 5.6 1.6 5.6C-2 5.6 -6 5 -11 8Z')}else{
 p('#fff','M-10 -5L-1 -2L-2 3L-9 2ZM13 -5L4 -2L5 3L12 2Z');p('#120a1c','M-5 -2h3v3h-3ZM5 -2h3v3h-3Z');tr('#1f100e',3.2,'M-12 -9L0 -4M15 -9L3 -4');
 p('#5a0c1c','M-6 10C-3 8 6 8 9 10C9 16 6 17 1.6 17C-3 17 -6 16 -6 10Z');p('#fff','M-5 10.4L8 10.4L7 13L-4 13Z');p('#1f100e','M-10 10C-8 5 0 4 1.6 6C3 4 11 5 13 10C8 8 5 9 1.6 9C-2 9 -5 8 -10 10Z');}
 if(k==='chauffeur'){p(VO,'M-19 -11C-22 -26 24 -27 22 -11C10 -16 -8 -16 -19 -11Z');p(V,'M-17 -15C-14 -25 18 -26 20 -15C8 -19 -6 -19 -17 -15Z');p('#120a1c','M-16 -11C-6 -16 10 -16 20 -11L18 -7C10 -11 -6 -11 -14 -7Z');p('#ffc928','M-1 -20h6v5h-6Z')}
 if(k==='videur'){p('#120a1c','M-13 -7h12v8h-12ZM4 -7h12v8h-12ZM-2 -5h7v3h-7Z');p('#6a5c9c','M-11 -5h4v2h-4ZM6 -5h4v2h-4Z');tr('#fff',1.6,'M17 -2C22 2 16 8 20 14')}
 if(k==='chantier'){p('#a8701a','M-19 -10C-18 -30 22 -30 21 -10Z');p('#ffc928','M-15 -12C-13 -27 16 -28 18 -12Z');p('#fff2a0','M-1 -26h6v14h-6Z');tr('#a8701a',3.4,'M-21 -9L25 -9')}
 if(k==='boxe'){p('#fff1d6','M-17 -14C-8 -18 10 -18 18 -13L18 -8C10 -12 -8 -12 -17 -9Z');p('#e5383b','M-1 -16h5v5h-5Z');p('#fff','M-13 3h8v4h-8Z')}
 if(k==='petanque'){p('#b9a878','M-24 -7C-16 -14 -15 -25 0 -26C16 -26 18 -14 27 -7C10 -13 -8 -13 -24 -7Z');p('#f2dfae','M-19 -10C-12 -15 -12 -23 1 -23C14 -23 15 -15 22 -10C8 -15 -6 -15 -19 -10Z');tr(V,3,'M-13 -15C-4 -18 8 -18 16 -15')}
 if(k==='juge'){for(let q=0;q<4;q++){dot(-17,-6+q*7,4.6,'#a79dc6');dot(20,-6+q*7,4.6,'#a79dc6');dot(-17.6,-7+q*7,3.4,'#f3efff');dot(19.4,-7+q*7,3.4,'#f3efff')}p('#a79dc6','M-20 -8C-18 -28 20 -29 23 -8C12 -15 -8 -15 -20 -8Z');p('#f3efff','M-17 -11C-13 -26 16 -27 20 -11C10 -17 -7 -17 -17 -11Z')}
 if(k==='police'){p('#1a1640','M-18 -10L-22 -22C-10 -30 16 -30 25 -22L21 -10Z');p('#2f3f9c','M-18 -21C-8 -27 14 -27 21 -21L19 -16L-16 -16Z');p('#ffc928','M-17 -14L20 -14L20 -11L-17 -11Z');p('#120a1c','M-16 -11L20 -11L17 -6C8 -9 -4 -9 -13 -6Z');dot(2,-20,3,'#ffc928')}
 if(k==='pdg'){tr('#ffc928',1.7,'M-11 -6h10v9h-10ZM4 -6h10v9h-10ZM-1 -3h5');tr('#6e4028',1.4,'M-8 -14L12 -16')}
 if(k==='parrain'){p('#1a1226','M-27 -7C-14 -16 18 -17 30 -8C16 -11 -12 -11 -27 -7Z');p('#1a1226','M-16 -11C-18 -30 -4 -30 2 -26C8 -31 20 -29 19 -11Z');p('#3a2458','M-12 -17C-13 -27 -4 -27 2 -23C8 -28 16 -26 15 -17Z');p('#e5383b','M-15 -16C-4 -19 8 -19 18 -16L18 -12C8 -15 -4 -15 -15 -12Z')}
 if(lv)c.restore();c.restore()}
function net(v){const x=v.getContext('2d'),d=x.getImageData(0,0,v.width,v.height),D=d.data;for(let j=0;j<D.length;j+=4){D[j+3]=D[j+3]>120?255:0;for(let q=0;q<3;q++)D[j+q]=Math.min(255,(D[j+q]+4>>3)*8)}x.putImageData(d,0,0);return v}
const toile=(w,h)=>{const v=document.createElement('canvas');v.width=w;v.height=h;return v};
function plein(v,col){const r=toile(v.width,v.height),x=r.getContext('2d');x.drawImage(v,0,0);x.globalCompositeOperation='source-in';x.fillStyle=col;x.fillRect(0,0,r.width,r.height);return r}
function contour(v,col,e=2){const r=toile(v.width,v.height),x=r.getContext('2d'),s=plein(v,col);for(const[a,b]of[[e,0],[-e,0],[0,e],[0,-e],[1,1],[-1,-1],[1,-1],[-1,1]])x.drawImage(s,a,b);x.drawImage(v,0,0);return r}
/* fait(largeur, hauteur, dessin, contour) : une image nette, prête à coller */
const fait=(w,h,fn,col)=>{const v=toile(w,h);fn(v.getContext('2d'));net(v);return col?contour(v,col):v};
return{femme,mari,fait,plein,toile}})();

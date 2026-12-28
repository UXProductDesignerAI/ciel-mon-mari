/* Écran de victoire de « Ciel, mon mari ! » : affiche, temps, meilleurs temps, trophées, capacités.
   Victoire.montre(boite, {TH, lvl (décor), niv (numéro du niveau), t, vu, tenue, dernier, caps, suite, rejouer, meilleurs})
   caps (facultatif) : {rampe:2, statue:1, liste:['rampe','ext','statue','vide']} ; nombre d'utilisations, liste = capacités du niveau */
window.Victoire=(()=>{
let c,lvl=0,TH;
const W=260,H=268;
const toile=(w,h)=>{const v=document.createElement('canvas');v.width=w;v.height=h;return v};
const dans=(v,fn)=>{const o=c;c=v.getContext('2d');fn();c=o;return v};
const box=(x,y,w,h,r,col)=>{c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()};
const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const poly=(col,...p)=>{c.fillStyle=col;c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)c.lineTo(p[i],p[i+1]);c.fill()};
const alea=n=>{const v=Math.sin(n*127.1)*43758.5453;return v-Math.floor(v)};
const C=[['Bronze','#c8743a','#7c3f1c','#efa56c'],['Argent','#b9c4d8','#66728c','#f4f8ff'],['Or','#ffc928','#a8701a','#fff2a0']];
const coupe=(q,ok)=>{const[,a,b,h]=ok?C[q]:[0,'#a79dc6','#8a7fae','#bdb4d8'],R=(x,y,w,e,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${e}" fill="${f}"/>`;
 return`<svg viewBox="0 0 16 16" aria-hidden="true">${R(1,2,14,1,b)+R(1,3,1,4,b)+R(14,3,1,4,b)+R(2,7,2,1,b)+R(12,7,2,1,b)+R(3,1,10,6,a)+R(4,7,8,2,a)+R(5,9,6,1,b)+R(7,10,2,2,a)+R(5,12,6,1,a)+R(4,13,8,2,b)+R(4,2,2,4,h)+R(10,1,3,6,b)}</svg>`};
/* L'amante, en grand. Repère : centre du visage */
function amante(x,y,s){c.save();c.translate(x,y);c.scale(s,s);
 const p=(col,d)=>{c.fillStyle=col;c.fill(new Path2D(d))},tr=(col,w,d)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke(new Path2D(d))};
 p('#8a5a1c','M-34 -18C-40 -56 -6 -66 12 -58C40 -54 44 -22 40 4C38 28 50 40 44 62L-40 62C-50 40 -34 20 -34 -18Z');
 p('#b87f2c','M-30 -14C-34 -50 -4 -60 12 -54C36 -48 38 -20 34 4C33 26 42 40 38 62L-34 62C-42 40 -30 20 -30 -14Z');
 p('#c98d6c','M-10 24L12 24L14 52L-14 52Z');p('#e06a98','M-52 78C-48 52 -24 46 -12 44L2 66L14 44C28 46 50 52 56 78L62 170L-60 170Z');p('#a8406c','M-52 78C-48 52 -30 48 -22 46L-14 78L-20 170L-60 170Z');
 p('#efc0a0','M-11 42L2 66L13 42Z');tr('#fff',2.4,'M-13 44L2 67L15 44');
 p('#cf9474','M-25 -14C-26 -42 26 -44 26 -12C27 14 14 34 2 35C-10 34 -25 14 -25 -14Z');p('#f3c8a8','M-21 -14C-20 -40 26 -42 26 -12C27 14 14 33 3 34C-8 32 -21 12 -21 -14Z');
 p('#f0a08c','M-18 7a6 4 0 1 0 12 0a6 4 0 1 0 -12 0ZM12 7a6 4 0 1 0 12 0a6 4 0 1 0 -12 0Z');
 // yeux fermés de bonheur, sourcils levés
 for(const d of[0,24]){tr('#2a1020',2.8,`M${-18+d} -3C${-14+d} -11 ${-7+d} -11 ${-3+d} -3`)}
 tr('#2a1020',1.8,'M-18 -4L-22 -7M-15 -8L-18 -12M21 -4L25 -7M18 -8L21 -12');
 tr('#8a5a1c',2.6,'M-19 -19C-14 -25 -8 -25 -4 -21');tr('#8a5a1c',2.6,'M7 -21C11 -25 17 -25 22 -19');
 tr('#cf9474',2,'M4 -2C6 4 7 8 2 9');
 p('#b3142a','M-9 14C-4 12 0 14 3 14.6C6 14 11 12 16 14C14 27 8 30 3 30C-3 30 -8 25 -9 14Z');p('#5a0c1c','M-6 16C0 17.5 8 17.5 13 16C11 25 7 27 3 27C-1 27 -5 23 -6 16Z');p('#fff','M-6 16C0 17.5 8 17.5 13 16C12.6 18.6 12 20 11.6 20.6C6 21.4 0 21.4 -4.8 20.6Z');
 p('#1a0a12','M15 10h2v2h-2Z');
 // mèches
 p('#e8b24c','M-30 10C-38 -30 -20 -58 8 -56C38 -54 40 -24 34 0C32 -18 26 -32 12 -36C2 -24 -20 -22 -24 -8C-26 2 -24 26 -32 44C-38 34 -29 22 -30 10Z');
 p('#ffd98a','M-24 -20C-20 -44 0 -52 12 -50C0 -44 -12 -36 -24 -20Z');p('#e8b24c','M32 -6C40 14 30 30 40 54C28 50 28 20 28 6Z');
 p('#ffe9a8','M-28 20h5v5h-5Z');c.restore()}
const coeur=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(x,y+r);c.bezierCurveTo(x-r*1.9,y-r*.2,x-r*.9,y-r*1.5,x,y-r*.45);c.bezierCurveTo(x+r*.9,y-r*1.5,x+r*1.9,y-r*.2,x,y+r);c.fill()};
/* L'amant, trois quarts vu d'en bas : torse large et proche, menton levé. Coordonnées de l'image. k : 0 caleçon, 1 pantalon, 3 habillé */
function amant(k){const p=(col,d)=>{c.fillStyle=col;c.fill(new Path2D(d))},tr=(col,w,d)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.stroke(new Path2D(d))},hab=k===3,O='#a9744f',M='#dca47c',K='#f3c6a2';
 if(!hab){p('#0a5a54','M48 184C30 180 8 190 -4 212L-8 268L40 268L58 206Z');p('#128a80','M46 186C30 184 14 194 4 214L6 268L30 268L52 208Z');p('#1fa89c','M42 189C30 190 20 200 14 216L18 236C24 214 34 200 46 196Z')}
 // torse
 if(hab){p('#0c5c55','M74 178C52 182 28 188 18 208L6 268L152 268C150 236 146 206 134 194C124 186 112 184 104 182Z');p('#128a80','M76 180C58 184 40 192 34 210L34 268L152 268C150 236 146 206 134 194C124 186 112 184 104 182Z');p('#1fa89c','M116 187C130 191 138 202 141 222L143 246L136 246C136 220 130 202 114 194Z');
  p('#fff','M78 178L108 180L112 214L104 262L84 226Z');p('#c5c7dd','M78 178L84 226L92 206Z');p('#d8324a','M92 188L104 188L110 238L103 256L94 238Z');p('#a81f36','M90 183L106 183L103 192L94 192Z');
  p('#0a4a44','M76 178L58 190L68 206L62 212L103 268L90 224Z');p('#0c5c55','M107 181L122 190L118 206L124 212L104 268L110 224Z');p('#fff','M120 222L136 218L137 224L122 229Z')}
 else{p(O,'M74 176C54 182 30 188 24 208C24 230 40 244 42 268L146 268C141 250 154 226 147 204C138 186 118 182 104 180Z');p(M,'M78 178C62 184 46 194 44 212C46 232 54 246 54 268L146 268C141 250 154 226 147 204C138 186 118 182 104 180Z');
  p(K,'M114 184C134 188 146 200 145 216C142 228 130 232 115 229C122 216 122 200 112 185Z');p('#e8b48c','M58 206C70 196 90 200 98 214C96 228 72 234 58 226Z');
  tr('#a8704c',2.2,'M50 220C62 234 86 234 101 224C112 234 134 234 145 217M100 196L101 224M101 230L102 250');tr('#b98058',1.8,'M66 184C80 192 90 192 97 192C104 192 114 190 124 188M78 238L98 238M106 237L126 235M80 247L99 247M106 246L128 244');dot(76,222,2.2,'#a05a42');dot(130,220,2,'#a05a42');
  if(k){p('#14202e','M53 250C80 256 118 256 144 249L146 268L54 268Z');p('#2a4a68','M54 258C80 264 118 264 145 257L146 268L54 268Z');p('#ffd98a','M97 253h11v9h-11Z')}
  else{p('#d3cddc','M53 249C80 255 118 255 144 248L146 268L54 268Z');p('#fff','M66 251C86 255 118 255 144 248L146 268L64 268Z');tr('#b9b2cc',1.6,'M55 256C80 261 118 261 144 255');for(const[a,b]of[[66,264],[86,266],[106,266],[127,263],[141,264]])dot(a,b,2.8,'#d8324a')}}
 // cou, puis dessous de la mâchoire
 p(O,'M80 150L70 184C80 194 98 194 110 184L116 160Z');p(M,'M96 162L88 190C96 192 104 190 110 184L114 162Z');if(hab)p('#fff','M66 176L78 172L92 186L84 196ZM108 174L116 182L108 194L101 186Z');
 c.save();c.translate(100,144);c.rotate(-.27);c.scale(1.04,1.04);
 p('#96623f','M-19 6C-14 24 -2 36 12 33C18 31 22 26 23 20L4 14Z');
 p('#c98f67','M-20 -6C-22 -32 4 -44 20 -34C27 -28 27 -18 27 -10L28 6C27 16 22 25 14 28C2 30 -12 22 -19 9Z');p('#eab891','M-10 -10C-12 -32 6 -42 20 -34C27 -28 27 -18 27 -10L28 6C27 16 22 24 14 26.5C4 27 -5 18 -8 6Z');p(K,'M12 -30C20 -34 25 -28 25.6 -18L20 -18C18 -24 16 -28 12 -30ZM4 3C8 0 12 2 12 6C10 9 5 9 4 3Z');
 p(O,'M-24 -7a6 8 0 1 0 12 0a6 8 0 1 0 -12 0Z');p('#dca47c','M-22 -7a4.4 6.2 0 1 0 8.8 0a4.4 6.2 0 1 0 -8.8 0Z');tr('#96623f',1.4,'M-19 -9C-16 -11 -15 -7 -17 -4');
 // regard de velours
 p('#fff','M-3 -11C1 -15 8 -15 11 -10C7 -7 0 -7 -3 -11Z');p('#fff','M18 -11C20 -15 25 -15 26.6 -11C24 -8 20 -8 18 -11Z');p('#3a1c10','M4 -14h5v6h-5ZM21 -14h4v6h-4Z');p('#fff','M7 -13h1.6v1.6h-1.6ZM23.4 -13h1.4v1.6h-1.4Z');p('#c98f67','M-4 -12C1 -18 9 -17 12 -11C7 -13.6 1 -13.4 -4 -12ZM17 -12C20 -17 26 -16 27 -12C24 -13.6 20 -13.6 17 -12Z');tr('#2a1020',1.8,'M-4 -11.4C1 -14 7 -14 11.6 -10.6M17.6 -11.4C20 -14 24.6 -14 27 -11.6');
 tr('#2e160c',3.8,'M-6 -18C0 -24 7 -23 11 -18');tr('#2e160c',3.4,'M18 -19C21 -21 25 -21 27 -17');
 // nez vu d'en dessous
 p('#c98f67','M14 -10L20 -1C22 2 20 5 16 5L11 4C10 1 13 0 14 -10Z');p(K,'M16 -9L20 -2C18 0 16 0 15.4 -2Z');dot(14,3.6,1.2,'#6a3820');dot(18.6,3.4,1,'#6a3820');
 // sourire en coin
 p('#7a1a26','M-2 9C6 13 18 12 25 7C25 17 19 22 12 22C5 22 0 17 -2 9Z');p('#fff','M0 11C8 14.6 18 13.6 23.6 9.6C22.6 16 18 19 12 19C6 19 2 16 0 11Z');tr('#d2cee6',1,'M6 13L7 18M12 14L12 18.8M18 12.6L17.4 18');tr('#a8704c',1.8,'M-5 6C-6 9 -4 11 -2 12');p(O,'M8 25.5C12 27 16 26 18 24L14 24Z');
 // cheveux en arrière
 p('#2e160c','M-22 -8C-34 -14 -36 -34 -26 -42C-24 -54 -4 -62 14 -54C28 -56 34 -44 28 -32C22 -38 12 -36 4 -32C-4 -30 -8 -24 -10 -14L-13 -4L-17 -14Z');p('#4a2616','M-20 -16C-30 -24 -28 -38 -18 -44C-8 -56 8 -56 16 -50C26 -52 30 -42 27 -35C18 -42 6 -40 -2 -34C-10 -30 -14 -24 -14 -14Z');tr('#7a4526',2.2,'M-20 -28C-14 -42 2 -50 18 -46M-17 -20C-12 -34 0 -42 12 -42');tr('#7a4526',1.6,'M20 -49C25 -48 27 -44 26 -40');
 c.restore();
 // bras du premier plan
 if(hab){p('#0a4a44','M18 206C6 226 2 252 6 268L44 268L46 220Z');p('#0c5c55','M12 268C22 250 58 240 80 228L88 244C70 256 58 262 52 268Z');p('#128a80','M22 268C34 254 62 246 80 232L85 240C68 250 48 258 42 268Z');p('#fff','M78 227L84 224L93 241L87 245Z');p(O,'M84 225C92 216 104 216 108 222C112 230 106 240 94 242Z');p(M,'M87 226C94 219 103 219 106 224C108 230 102 236 94 238Z');tr(O,1.5,'M97 221L104 229M93 224L100 233')}
 else{p(O,'M26 200C10 214 4 238 8 258C12 268 26 268 32 258L48 224Z');p(M,'M30 202C18 214 12 236 16 252C20 260 28 258 32 248L46 218Z');p(O,'M10 246C12 230 30 206 44 194L58 204C50 226 36 254 24 264C14 266 8 258 10 246Z');p(M,'M18 246C20 232 34 212 46 199L55 206C46 226 34 248 24 256C18 256 17 252 18 246Z');p(O,'M40 190C42 180 54 176 61 182C66 190 62 204 54 208Z');p(M,'M43 191C46 183 54 180 59 185C62 191 59 200 53 204Z');tr(O,1.6,'M49 184L55 192M54 182L59 189');p('#0a5a54','M36 182L58 176L62 184L40 191Z')}
 const ex=124,ey=146;poly('#fff',ex,ey-14,ex+2.4,ey-2.4,ex+14,ey,ex+2.4,ey+2.4,ex,ey+14,ex-2.4,ey+2.4,ex-14,ey,ex-2.4,ey-2.4)}
/* Le cocu, enragé à sa fenêtre */
function cocu(x,y,hk=TH[lvl].k){c.save();c.translate(x,y);c.scale(.96,.96);const p=(col,d)=>{c.fillStyle=col;c.fill(new Path2D(d))},tr=(col,w,d)=>{c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.stroke(new Path2D(d))};
 p('#4c2a7c','M-26 40C-26 22 -14 17 0 17C14 17 26 22 26 40Z');p('#7d46c8','M-20 40C-20 24 -10 19 2 19C14 19 24 24 24 40Z');if(hk==='chic'){p('#22183a','M-14 17L16 17L2 40Z');p('#f4f0ff','M-7 18L9 18L2 38Z');p('#d8324a','M-6 20L1 23L8 20L8 28L1 25L-6 28Z')}
 else if(hk==='resid')p('#f2dfae','M-7 18L9 18L2 32Z');
 else if(hk==='faub'){p('#c4442f','M-26 40C-26 22 -14 17 0 17C14 17 26 22 26 40Z');p('#ddd8cc','M-10 17L12 17L12 40L-10 40Z');p('#7d46c8','M-15 18h6v22h-6ZM11 18h6v22h-6ZM-12 31h26v10h-26Z')}
 else{tr('#e8f6ff',1.6,'M2 22L2 40');tr('#ffcf4a',2.4,'M-8 18L2 30L12 18')}
 for(const d of[-1,1]){c.save();c.scale(d,1);p('#8f7a5c','M8 -14C20 -14 25 -22 22 -36C33 -24 30 -6 11 -5Z');p('#efe2c4','M9 -14C22 -14 26 -22 23 -32C29 -22 26 -10 12 -8Z');c.restore()}
 p('#a8321e','M-17 -3C-18 -20 18 -20 17 -3C18 12 10 21 0 21C-10 21 -18 12 -17 -3Z');p('#e0523a','M-13 -3C-14 -18 18 -19 17 -3C17 11 10 19 1 19C-8 19 -13 11 -13 -3Z');p('#ff8a5c','M8 -13C13 -11 15 -7 15 -3L11 -4Z');
 p('#2a1410','M-14 -10C-12 -18 12 -18 15 -9C6 -14 -6 -14 -14 -10Z');
 p('#fff','M-10 -5L-1 -2L-2 3L-9 2ZM13 -5L4 -2L5 3L12 2Z');p('#120a1c','M-5 -2h3v3h-3ZM5 -2h3v3h-3Z');tr('#1f100e',3.2,'M-12 -9L0 -4M15 -9L3 -4');
 p('#5a0c1c','M-7 9C-4 7 7 7 10 9C10 17 6 18 1.6 18C-3 18 -7 17 -7 9Z');p('#fff','M-6 9.4L9 9.4L8 12L-5 12Z');p('#1f100e','M-10 9C-8 4 0 3 1.6 5C3 3 11 4 13 9C8 7 5 8 1.6 8C-2 8 -5 7 -10 9Z');
 tr('#ffd23f',2,'M15 -18L20 -23M18 -13L25 -14');
 if(hk==='faub'){p('#4c2a7c','M-15 -9C-14 -23 18 -23 17 -9Z');p('#7d46c8','M-11 -11C-9 -20 14 -21 15 -11Z');tr('#4c2a7c',3,'M4 -9L23 -8')}
 if(hk==='barre')p('#f0f0f8','M-14 -14C-6 -17 8 -17 16 -13L16 -9C8 -12 -6 -12 -15 -9Z');
 if(hk==='resid'){tr('#ffcf8a',1.6,'M-11 -6h10v9h-10ZM4 -6h10v9h-10ZM-1 -3h5')}
 // poing levé
 p('#4c2a7c','M-26 40C-32 28 -32 16 -28 8L-17 10C-18 20 -14 28 -10 40Z');p('#a8321e','M-31 8C-34 -4 -28 -9 -21 -8C-14 -7 -13 4 -17 10Z');p('#e0523a','M-29 7C-31 -3 -27 -7 -21 -6C-15 -5 -15 3 -18 8Z');tr('#a8321e',1.4,'M-27 -2L-18 -1M-28 2L-18 3');
 c.restore()}
function decor(){const h=TH[lvl],g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,h.sky[0]);g.addColorStop(1,h.sky[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
 c.globalAlpha=.16;for(let i=0;i<18;i+=2){const a=i/18*Math.PI*2,b=(i+1)/18*Math.PI*2;poly('#fff',182,82,182+Math.cos(a)*360,82+Math.sin(a)*360,182+Math.cos(b)*360,82+Math.sin(b)*360)}c.globalAlpha=1;
 for(let i=0;i<13;i++){const x=i*21-4,t=112+alea(i+lvl*9)*60;box(x,t,20,H,0,h.far[i%2]);for(let y=t+6;y<H;y+=9)for(let q=0;q<2;q++)if(alea(i*31+y+q*7)>.55)box(x+4+q*8,y,3,4,0,h.sign[(i+q)%2])}
 c.globalAlpha=.5;dot(182,80,78,h.sign[0]);c.globalAlpha=1;
 for(const[x,y,r]of[[128,22,6],[142,40,4],[248,30,6],[250,98,8],[114,38,4]]){coeur(x,y,r+2.4,'#1a0a24');coeur(x,y,r,'#ff4d7a')}}
function net(v){const x=v.getContext('2d'),d=x.getImageData(0,0,v.width,v.height),D=d.data;for(let j=0;j<D.length;j+=4){D[j+3]=D[j+3]>120?255:0;for(let q=0;q<3;q++)D[j+q]=Math.min(255,(D[j+q]+4>>3)*8)}x.putImageData(d,0,0);return v}
const contour=(v,col)=>dans(toile(v.width,v.height),()=>{const s=dans(toile(v.width,v.height),()=>{c.drawImage(v,0,0);c.globalCompositeOperation='source-in';c.fillStyle=col;c.fillRect(0,0,999,999)});for(const[a,b]of[[2,0],[-2,0],[0,2],[0,-2],[1,1],[-1,-1],[1,-1],[-1,1]])c.drawImage(s,a,b);c.drawImage(v,0,0)});
function facade(){const h=TH[lvl];box(74,58,70,H,0,h.wall[1]);box(74,58,4,H,0,h.edge);box(70,54,78,5,0,h.edge);for(let y=150;y<H;y+=40)box(78,y,66,2,0,h.slab);
 box(80,64,60,66,0,h.df);box(83,67,54,60,0,h.neon);c.save();c.beginPath();c.rect(83,56,54,71);c.clip();c.drawImage(contour(net(dans(toile(W,H),()=>{c.translate(109,97);c.scale(-1,1);cocu(0,0)})),'#1a0a24'),0,0);c.restore();box(78,127,64,6,0,h.edge)}
/* Sens de la marche = côté de la sortie. Dessin de base vers la gauche (sortie à gauche ou au centre) ; sortie à droite : toute l'image en miroir */
let SORTIE='g';

/* Bronze, argent, or en secondes. Or = meilleur trajet connu + 20 %. Argent et bronze provisoires */
const TEMPS=[[36,24,15],[36,24,15],[40,25,13],[45,30,20],[44,29,18],[42,27,17],[42,27,17],[50,34,22],[50,34,21],[45,30,17]];
function affiche(cv,k){const plan=(fn,col)=>contour(net(dans(toile(W,H),fn)),col),x=cv.getContext('2d'),v=dans(toile(W,H),()=>{
  decor();facade();c.drawImage(plan(()=>amante(198,80,1.3),'#1a0a24'),0,0);c.drawImage(plan(()=>{c.translate(148,0);c.scale(-1,1);amant(k)},'#fff1d6'),0,0)});
 x.save();if(SORTIE==='d'){x.translate(W,0);x.scale(-1,1)}x.drawImage(v,0,0);x.restore()}
/* Dix cibles depuis le 28 décembre : nouvelles clés, les anciens temps ne sont plus comparables */
const cle=n=>'ciel-cible-temps-'+(n+1)+(n===4||n===7?'b':''),lire=n=>{try{return(JSON.parse(localStorage.getItem(cle(n)))||[]).filter(q=>q.t>0)}catch{return[]}};
const garder=(n,t)=>{const l=[...lire(n),{t,d:Date.now(),moi:1}].sort((a,b)=>a.t-b.t).slice(0,3);try{localStorage.setItem(cle(n),JSON.stringify(l.map(({t,d})=>({t,d}))))}catch{}return l};
const s=v=>v.toFixed(1).replace('.',',').replace(',0','')+'\u00a0s',rang=(v,T)=>v<=T[2]?2:v<=T[1]?1:v<=T[0]?0:-1;
const jour=d=>{const a=new Date(d).setHours(0,0,0,0),j=Math.round((new Date().setHours(0,0,0,0)-a)/864e5);return j<1?'aujourd\'hui':j<2?'hier':new Date(d).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})};
/* Capacités : pictogrammes 16 x 16, [x, y, largeur, hauteur, ton] */
const CAPS={
 rampe:['Rampe','Tu descends vite et tu renverses qui tu croises, mais impossible de t\'arrêter.',[[1,3,3,2,1],[3,5,3,2,1],[5,7,3,2,1],[7,9,3,2,1],[9,11,3,2,1],[11,13,4,2,1],[2,5,1,10,2],[6,9,1,6,2],[10,13,1,2,2],[8,1,3,3,0],[7,4,4,3,0],[10,6,4,2,0]]],
 alarme:['Alarme','Ils courent tous vers elle. L\'ascenseur, lui, marche toujours.',[[3,3,10,10,2],[5,5,6,6,0],[7,7,2,2,1],[1,1,3,2,1],[12,1,3,2,1],[7,13,2,2,1]]],
 ext:['Nuage','Vide l\'extincteur : pendant 6 secondes, on ne te voit qu\'à un pas.',[[5,5,6,10,2],[7,2,2,3,1],[4,2,5,1,1],[2,3,3,2,0],[0,5,3,2,0],[5,8,6,2,0]]],
 statue:['Statue','En caleçon sur le socle vide, tu trompes les potes. Pas le mari.',[[3,13,10,2,1],[4,11,8,2,1],[7,1,3,3,0],[6,4,5,4,0],[6,8,2,3,0],[9,8,2,3,0],[11,2,2,3,0],[4,5,2,3,0]]],
 vide:['Leurre','Envoie l\'ascenseur sans toi : ils vont voir où il s\'arrête.',[[3,1,10,14,1],[5,4,6,11,0],[7,4,2,11,2],[7,2,2,1,0]]]};
const TONS={ok:['#fff1d6','#ffc928','#e5383b'],repos:['#8d80c4','#6a5c9c','#9a8fc4']};
const picto=(k,t)=>`<svg viewBox="0 0 16 16" aria-hidden="true">${CAPS[k][2].map(([x,y,a,b,q])=>`<rect x="${x}" y="${y}" width="${a}" height="${b}" fill="${TONS[t][q]}"/>`).join('')}</svg>`;
/* Toutes les capacités du niveau, disponibles dès le début. On propose la première pas encore essayée ; toucher une case l'explique. */
function capacites(q){if(!q)return'';const l=q.liste||Object.keys(CAPS),k0=l.find(k=>!q[k])||l[0];
 return`<div class="v-caps"><h3>Tes capacités</h3><ul>${l.map(k=>{const e=q[k]?'ok':'repos';return`<li><button type="button" class="${e}" data-c="${k}" aria-pressed="${k===k0}">${picto(k,e)}<span>${CAPS[k][0]}${q[k]?' ×'+q[k]:''}</span></button></li>`}).join('')}</ul><p aria-live="polite">${phrase(k0,q)}</p></div>`}
const phrase=(k,q)=>(q[k]?'':'<b>À essayer.</b> ')+CAPS[k][1];
const css=document.createElement('style');css.textContent=`
.v{background:#f3efff;color:#160f2e;font:700 16px/1.35 Nunito,system-ui,sans-serif;text-align:left}
.v *{box-sizing:border-box;min-width:0}.v svg{shape-rendering:crispEdges;display:block;flex:none}.v ol,.v ul{list-style:none;margin:0;padding:0}
.v-aff{position:relative}.v-aff canvas{display:block;width:100%;aspect-ratio:260/268;max-height:max(300px,calc(100dvh - var(--reste,232px)));object-fit:cover;object-position:50% 100%;image-rendering:pixelated}
.v .v-aff h2{position:absolute;left:14px;top:12px;width:42%;font:400 42px/.84 "Jersey 10",Impact,sans-serif;color:#fff;margin:0;paint-order:stroke;-webkit-text-stroke:8px #1a0a24}
.v-score{position:absolute;right:12px;bottom:12px;width:44%;display:flex;align-items:center;justify-content:center;gap:8px;background:#160f2e;color:#fff;border:3px solid #fff1d6;border-radius:6px;padding:8px 6px;animation:v-pop .28s .3s backwards}
.v .v-score p{margin:0;font:400 46px/.8 "Jersey 10",Impact,sans-serif;white-space:nowrap}.v .v-score small{display:block;font:700 14px/1.2 Nunito,sans-serif;margin-top:7px}.v-score svg{width:46px;height:46px}
.v-aff.d h2{left:auto;right:14px;text-align:right}.v-aff.d .v-score{right:auto;left:12px}
@keyframes v-pop{from{transform:scale(.6);opacity:0}}
.v-tab{display:grid;grid-template-columns:1.15fr 1fr;gap:14px;padding:10px 14px 0}
.v h3{font:400 25px/1 "Jersey 10",sans-serif;color:#b3142a;margin:0 0 4px}
.v-tab li{display:flex;align-items:center;gap:7px;min-height:31px;padding:0 7px;border-radius:5px}.v-tab li svg{width:25px;height:25px}
.v-tab b{font:400 26px/1 "Jersey 10",sans-serif;white-space:nowrap}.v-tab span{font-size:14px;margin-left:auto;white-space:nowrap}
.v-tab .moi{background:#160f2e;color:#fff}.v-tab .non{color:#574d74}
.v-caps{padding:10px 14px 0}.v .v-caps p{margin:8px 0 0;font-size:15px;line-height:1.25;min-height:38px}
.v-caps ul{display:flex;gap:6px}.v-caps li{flex:1}
.v .v-caps button{display:grid;justify-items:center;align-content:center;gap:3px;width:100%;height:100%;min-height:62px;padding:5px 1px 4px;border:0;border-radius:5px;background:#ddd6f2;color:#4b4266;font:700 14px/1.2 Nunito,sans-serif;text-align:center;box-shadow:none;cursor:pointer}.v-caps svg{width:32px;height:32px}
.v .v-caps .ok{background:#160f2e;color:#fff}.v .v-caps [aria-pressed=true]{box-shadow:0 0 0 3px #e5383b}.v .v-caps button:focus-visible{outline:3px solid #160f2e;outline-offset:4px}
.clavier .v .v-bt button::after{display:inline-block;margin-left:8px;padding:1px 7px;border:2px solid;border-radius:5px;font:800 13px/1.3 Nunito,sans-serif;vertical-align:middle}
.clavier .v .v-re::after{content:"R"}.clavier .v .v-go::after{content:"Entrée"}
.v-bt{display:grid;grid-template-columns:1fr 1.4fr;gap:10px;padding:14px 14px max(16px,env(safe-area-inset-bottom))}
.v .v-bt button{width:auto;min-height:52px;border:0;border-radius:6px;font:400 27px "Jersey 10",sans-serif;cursor:pointer;background:#e5383b;color:#fff;box-shadow:0 4px 0 #8d1522}.v .v-bt .v-re{background:#ddd6f2;color:#160f2e;box-shadow:0 4px 0 #9088b8}
.v .v-bt button:focus-visible{outline:3px solid #160f2e;outline-offset:3px}
@media(prefers-reduced-motion:reduce){.v *{animation:none!important}}
#fin{padding:0;border:0;border-radius:0;box-shadow:none;width:100%;max-width:430px;max-height:100%;overflow:auto;background:#f3efff}#fin::backdrop{background:#120d26}`;
document.head.append(css);
/* Meilleurs temps et trophées d'un niveau : écran de victoire et choix du niveau */
function tableau(n,m=lire(n)){const T=TEMPS[n],top=m.length?m[0].t:Infinity;return`<div class="v-tab"><div><h3>Mes meilleurs temps</h3><ol>${[0,1,2].map(i=>{const q=m[i];return q?`<li class="${q.moi?'moi':''}">${coupe(Math.max(0,rang(q.t,T)),rang(q.t,T)>=0)}<b>${s(q.t)}</b><span>${q.moi&&!i?'record !':jour(q.d)}</span></li>`:`<li class="non">${coupe(0,0)}<span style="margin:0">${m.length||i?'à venir':'pas encore fini'}</span></li>`}).join('')}</ol></div>
<div><h3>Trophées</h3><ul>${[2,1,0].map(i=>{const g=top<=T[i];return`<li class="${g?'':'non'}">${coupe(i,g)}<b>${T[i]} s</b><span aria-label="${g?'gagné':'à gagner'}">${g?'gagné':m.length?'− '+s(top-T[i]):'à gagner'}</span></li>`}).join('')}</ul></div></div>`}
const temps=(n,t)=>{const r=rang(t,TEMPS[n]);return`<div>${coupe(Math.max(0,r),r>=0)}${s(t)}</div>`};
function portrait(cv,z){TH=null;cv.width=68*z;cv.height=78*z;const v=contour(net(dans(toile(cv.width,cv.height),()=>{c.scale(z,z);cocu(34,38,'chic')})),'#1a0a24');cv.getContext('2d').drawImage(v,0,0)}
function montre(boite,o){TH=o.TH;lvl=o.lvl;SORTIE=o.cote||'g';const n=o.niv??lvl,T=TEMPS[n],t=Math.ceil(o.t*10-1e-6)/10,m=o.meilleurs||garder(n,t),r=rang(t,T),k=o.tenue>=3?3:o.tenue>=1?1:0,d=SORTIE==='d';
 boite.classList.add('v');boite.style.setProperty('--reste',o.caps?'378px':'232px');
 boite.innerHTML=`<div class="v-aff${d?' d':''}"><canvas width="260" height="268" role="img" aria-label="Au premier plan, l'amant ${k===3?'habillé':k?'en pantalon':'en caleçon'}, menton levé, part vers la ${d?'droite':'gauche'}. Derrière lui, l'épouse est aux anges et le mari à cornes hurle à sa fenêtre."></canvas>
<h2>${['Ouf, sorti','Tu es dehors','Bien joué, chéri','Quel athlète'][r+1]}\u00a0!</h2><div class="v-score">${r>=0?coupe(r,1):''}<div><p>${s(t)}</p><small>${o.vu?'Repéré '+o.vu+' fois':'Jamais repéré'}</small></div></div></div>
${tableau(n,m)}
${capacites(o.caps)}<div class="v-bt"><button class="v-re">Rejouer</button><button class="v-go">Continuer</button></div>`;
 affiche(boite.querySelector('canvas'),k);boite.querySelector('.v-re').onclick=o.rejouer;boite.querySelector('.v-go').onclick=o.suite;
 const cs=[...boite.querySelectorAll('[data-c]')];for(const b of cs)b.onclick=()=>{for(const x of cs)x.setAttribute('aria-pressed',x===b);boite.querySelector('.v-caps p').innerHTML=phrase(b.dataset.c,o.caps)}}
/* Dans le jeu : en plein écran */
function ouvre(o){let f=document.getElementById('fin');if(!f){f=document.createElement('dialog');f.id='fin';f.setAttribute('aria-label','Partie gagnée');f.addEventListener('cancel',e=>e.preventDefault());f.addEventListener('keydown',e=>{if(e.key.toLowerCase()==='r'&&!e.repeat&&!e.ctrlKey&&!e.metaKey)f.querySelector('.v-re').click()});document.body.append(f)}
 const et=fn=>()=>{f.close();fn()};montre(f,{...o,suite:et(o.suite),rejouer:et(o.rejouer)});if(!f.open)f.showModal();f.scrollTop=0;f.querySelector('.v-go').focus({preventScroll:true})}
return{montre,ouvre,TEMPS,tableau,temps,lire,portrait}})();

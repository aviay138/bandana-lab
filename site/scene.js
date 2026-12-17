'use strict';
/* מנוע איורים: כל משחק מתואר בשורה קצרה והמנוע מצייר ממנה סצנה */
window.scene=(()=>{
const K='#1b1f4b';
const SKIN=['#ffd3ac','#eeb183','#c9845a','#8d5a3c','#f7c49a'];
const HAIR=['#2b2142','#7a4a2b','#e9a23b','#b8492f','#3d2b22','#1f1f33'];
const SHIRT=['#ff5a4e','#3b6cf6','#12a271','#ffb21c','#8b55e6','#ff7eb6','#17a8c4'];
const PANTS=['#33407a','#5b4a78','#2f6b5e','#7a4b45','#44506b'];
const BAND=['#ff3f5e','#3b6cf6','#ffb21c','#12a271','#8b55e6','#ff7a1a'];
const BG={field:['#cfe6ff','#8fd27c'],forest:['#d7f0e3','#76bd6e'],room:['#ffe9cf','#e3b27c'],night:['#2c2f6e','#3f6b5c'],sunset:['#ffcfa8','#86a860'],river:['#cfe6ff','#8fd27c']};
const L=(d,c,w)=>`<path d="${d}" fill="none" stroke="${K}" stroke-width="${w+4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const S=(d,f,w=2)=>`<path d="${d}" fill="${f}" stroke="${K}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const O=(x,y,r,f,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${K}" stroke-width="${w}"/>`;
const T=(x,y,t,s=13,f=K)=>`<text x="${x}" y="${y}" text-anchor="middle" direction="rtl" font-family="Fredoka,Assistant,sans-serif" font-weight="700" font-size="${s}" fill="${f}">${t}</text>`;

/* תנוחות: ירך, כתף, ראש, ברכיים+כפות, מרפקים+ידיים. הדמות פונה ימינה */
const POSE={
 stand:{h:[0,-42],n:[0,-72],hd:[0,-90],l:[[-7,-21,-8,0],[7,-21,8,0]],a:[[-18,-58,-19,-42],[18,-58,19,-42]]},
 walk:{h:[0,-42],n:[3,-72],hd:[5,-90],l:[[-10,-22,-18,-1],[10,-22,15,0]],a:[[-13,-58,-18,-46],[18,-59,27,-50]]},
 run:{h:[-2,-40],n:[9,-68],hd:[15,-85],l:[[-14,-24,-30,-16],[18,-30,17,-2]],a:[[-12,-62,-22,-48],[24,-52,30,-68]]},
 reach:{h:[0,-42],n:[4,-72],hd:[6,-90],l:[[-9,-21,-13,0],[9,-21,13,0]],a:[[14,-66,31,-68],[24,-64,40,-64]]},
 lead:{h:[0,-42],n:[2,-72],hd:[3,-90],l:[[-9,-21,-13,0],[9,-22,13,0]],a:[[-16,-58,-17,-42],[20,-60,35,-55]]},
 cheer:{h:[0,-42],n:[0,-72],hd:[0,-90],l:[[-9,-21,-12,0],[9,-21,12,0]],a:[[-20,-80,-24,-98],[20,-80,24,-98]]},
 point:{h:[0,-42],n:[0,-72],hd:[0,-90],l:[[-7,-21,-9,0],[7,-21,9,0]],a:[[-18,-58,-19,-43],[20,-74,38,-80]]},
 hold:{h:[0,-42],n:[0,-72],hd:[0,-90],l:[[-7,-21,-9,0],[7,-21,9,0]],a:[[-13,-55,2,-52],[18,-56,16,-52]]},
 ear:{h:[0,-42],n:[0,-72],hd:[0,-90],l:[[-7,-21,-9,0],[7,-21,9,0]],a:[[-18,-58,-19,-43],[26,-70,19,-88]]},
 sit:{h:[-4,-13],n:[-4,-43],hd:[-3,-61],l:[[18,-22,8,0],[22,-8,-6,-1]],a:[[-18,-28,4,-18],[12,-26,18,-19]]},
 chair:{h:[-6,-27],n:[-6,-57],hd:[-5,-75],l:[[13,-27,13,0],[18,-25,20,0]],a:[[-14,-40,6,-31],[10,-40,16,-31]]},
 kneel:{h:[-6,-25],n:[0,-54],hd:[3,-71],l:[[6,-3,-18,-2],[14,-23,15,0]],a:[[8,-37,23,-24],[18,-37,30,-28]]},
 sneak:{h:[-7,-30],n:[10,-52],hd:[20,-66],l:[[2,-14,-14,0],[14,-22,12,0]],a:[[22,-46,32,-48],[26,-38,37,-37]]},
 lie:{h:[-8,-12],n:[22,-13],hd:[40,-17],l:[[-24,-11,-40,-9],[-22,-6,-38,-4]],a:[[12,-4,-2,-6],[16,-2,4,-3]]},
 crawl:{h:[-20,-30],n:[10,-34],hd:[28,-44],l:[[-19,-4,-37,-3],[-10,-5,-27,-1]],a:[[12,-16,15,0],[24,-18,28,0]]}
};
function person(o){
 const p=POSE[o.pose]||POSE.stand,i=o.i,skin=SKIN[i%SKIN.length],hair=HAIR[(i*5+1)%HAIR.length],shirt=o.shirt??SHIRT[i%SHIRT.length],pants=PANTS[i%PANTS.length];
 const [hx,hy]=p.h,[nx,ny]=p.n,[x,y]=p.hd;
 const leg=(l,c)=>{const [kx,ky,fx,fy]=l;return L(`M${hx} ${hy}L${kx} ${ky}L${fx} ${fy}`,c,8)+S(`M${fx-5} ${fy+3}q-1 -9 7 -8q10 1 9 8z`,'#fff');};
 const arm=a=>{const [ex,ey,ax,ay]=a,sx=nx,sy=ny+5;return L(`M${sx} ${sy}L${ex} ${ey}L${ax} ${ay}`,skin,6)+L(`M${sx} ${sy}L${(sx+ex)/2} ${(sy+ey)/2}`,shirt,8)+O(ax,ay,4.6,skin);};
 const dx=hx-nx,dy=hy-ny,len=Math.hypot(dx,dy)||1,px=-dy/len,py=dx/len;
 const torso=S(`M${nx+px*11} ${ny+py*11}Q${nx} ${ny-5} ${nx-px*11} ${ny-py*11}L${hx-px*10} ${hy-py*10}Q${hx} ${hy+6} ${hx+px*10} ${hy+py*10}Z`,shirt,2.4);
 const style=(i*3+o.pose.length)%4;
 const back=style===1?S(`M${x-15} ${y-6}q-9 24 2 30l9 -4v-20z`,hair):style===2?O(x-15,y-8,8,hair):'';
 const top=style===3?[[-11,-13],[-3,-17],[7,-16],[13,-10],[-15,-5]].map(([a,b])=>O(x+a,y+b,6.5,hair,1.6)).join(''):S(`M${x-18} ${y+2}Q${x-21} ${y-21} ${x+1} ${y-20}Q${x+20} ${y-19} ${x+18} ${y-3}Q${x+6} ${y-4} ${x+1} ${y-11}Q${x-5} ${y-2} ${x-18} ${y+2}Z`,hair);
 const bc=BAND[(o.band??i)%BAND.length];
 const eyes=o.blind?`${S(`M${x-17} ${y-6}Q${x+1} ${y-9} ${x+18} ${y-5}L${x+17} ${y+4}Q${x+1} ${y+1} ${x-16} ${y+4}Z`,bc)}${S(`M${x-16} ${y-2}l-11 -5 3 8 -6 5 12 -1z`,bc,1.6)}<path d="M${x-8} ${y-3}h.1M${x+2} ${y-1}h.1M${x+11} ${y-2}h.1" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`
  :o.shut?`<path d="M${x-3} ${y}q3 3 6 0M${x+8} ${y}q3 3 6 0" fill="none" stroke="${K}" stroke-width="2" stroke-linecap="round"/>`
  :`<circle cx="${x+1}" cy="${y}" r="2.4" fill="${K}"/><circle cx="${x+11}" cy="${y}" r="2.4" fill="${K}"/>`;
 const fig=(hx!==null?leg(p.l[0],pants):'')+arm(p.a[0])+leg(p.l[1],pants)+torso+back+O(x,y,17,skin,2.4)+top+eyes+`<path d="M${x+2} ${y+7}q5 5 10 0" fill="none" stroke="${K}" stroke-width="2" stroke-linecap="round"/><circle cx="${x-4}" cy="${y+6}" r="3" fill="#ff6f86" opacity=".45"/>`+arm(p.a[1]);
 return `<g transform="translate(${o.x} ${o.y}) scale(${o.flip?-o.s:o.s} ${o.s})">${fig}</g>`;
}
/* אביזרים. מצוירים סביב (0,0) = נקודת המגע בקרקע */
const PROP={
 tree:()=>S('M-9 0Q-6 -30 -8 -55L8 -55Q6 -30 10 0Z','#a8663f')+S('M0 -135C-30 -135 -40 -112 -34 -100C-54 -92 -48 -60 -24 -62C-16 -46 16 -46 24 -62C50 -58 56 -92 34 -100C42 -116 28 -135 0 -135Z','#3f9e5a',2.6)+'<path d="M-20 -90q8 -8 17 0M6 -108q8 -8 17 0M4 -76q8 -8 17 0" fill="none" stroke="#bfe8a8" stroke-width="3" stroke-linecap="round"/>',
 bush:()=>S('M-26 0C-40 -16 -20 -30 -10 -22C-8 -42 20 -38 16 -22C32 -30 40 -8 26 0Z','#4fae62'),
 chair:()=>L('M-17 -52V0M-17 -26H10V0','#c4813f',5)+S('M-21 -30h35v7h-35z','#e7a45c'),
 table:()=>L('M-32 -34V0M32 -34V0','#a8663f',6)+S('M-44 -42h88v10h-88z','#d99a5b'),
 cone:()=>S('M-10 0L-3 -28H3L10 0Z','#ff7a1a')+S('M-14 0h28v4h-28z','#ff7a1a')+'<path d="M-6 -12h12" stroke="#fff" stroke-width="4"/>',
 ball:(c)=>O(0,-9,9,c||'#ff5a4e')+'<path d="M-6 -12q6 4 12 0" fill="none" stroke="#fff" stroke-width="2"/>',
 balloon:(c)=>'<path d="M0 -20q8 10 0 20" fill="none" stroke="#1b1f4b" stroke-width="1.6"/>'+O(0,-34,14,c||'#ff7eb6'),
 plank:()=>S('M-24 -8h48l6 9h-60z','#d99a5b')+'<path d="M-18 -4h20M6 -2h12" stroke="#a8663f" stroke-width="2"/>',
 rock:()=>S('M-20 0Q-22 -18 -4 -20Q18 -24 22 0Z','#b9bfd6'),
 fire:()=>L('M-22 -2L20 -10M-20 -10L22 -2','#8a5334',6)+S('M0 -52C16 -34 20 -24 13 -12C8 -4 -10 -4 -15 -14C-20 -26 -8 -30 -10 -42C-2 -38 0 -44 0 -52Z','#ff7a1a')+S('M1 -32C9 -22 10 -14 4 -10C-2 -7 -8 -12 -7 -18C-6 -24 1 -24 1 -32Z','#ffd23f',1.4),
 drum:()=>S('M-18 -30v24q18 10 36 0v-24z','#ff5a4e')+'<ellipse cx="0" cy="-30" rx="18" ry="7" fill="#ffe9c7" stroke="#1b1f4b" stroke-width="2"/><path d="M-18 -24l9 20 9 -20 9 20 9 -20" fill="none" stroke="#fff" stroke-width="2"/>',
 shofar:()=>S('M-22 -8Q-4 -6 6 -16Q14 -26 26 -34L34 -20Q18 -16 10 -8Q-4 6 -22 -2Z','#e9b86a'),
 spray:()=>S('M-9 -28h18v28h-18z','#6fd3f0')+S('M-5 -36h10v8h-10z','#fff')+S('M-5 -44h18v8h-18z','#ff5a4e'),
 shoes:()=>[[-20,-2,'#ff5a4e'],[2,-8,'#3b6cf6'],[18,0,'#12a271'],[-4,2,'#ffb21c']].map(([x,y,c])=>S(`M${x-8} ${y}q-2 -12 8 -10q12 2 10 10z`,c)).join(''),
 flag:(c)=>L('M0 0V-54','#a8663f',4)+S('M2 -54Q18 -62 34 -50Q22 -40 2 -32Z',c||'#ff5a4e'),
 bandana:(c)=>S('M-24 -18Q0 -10 24 -18L4 2Q0 6 -4 2Z',c||'#ff3f5e')+'<path d="M-8 -9h.1M4 -5h.1M10 -12h.1" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/>',
 keys:()=>O(-5,-10,7,'none',3)+L('M0 -8L18 -3M13 -4v7M18 -3v6','#ffd23f',3),
 jar:(c)=>S('M-10 -22q-4 4 -3 18q0 4 4 4h18q4 0 4 -4q1 -14 -3 -18z',c||'#bfe8a8')+S('M-9 -28h18v6h-18z','#c4813f'),
 cup:()=>S('M-9 -18h18l-3 18h-12z','#fff'),
 plant:()=>L('M0 -6q-2 -16 0 -26','#2f8f4e',3)+S('M0 -20q-16 -2 -16 -14q14 -2 16 14zM0 -26q14 -2 16 -14q-14 -2 -16 14z','#5cc16b')+S('M-10 -10h20l-4 10h-12z','#d9734a'),
 paper:()=>S('M-14 -28h22l6 6v22h-28z','#fff')+'<path d="M-8 -18h14M-8 -12h16M-8 -6h10" stroke="#3b6cf6" stroke-width="2"/>',
 box:()=>S('M-22 -26h44v26h-44z','#e0ac6e')+S('M-22 -26l8 -9h44l-8 9z','#f0c48a')+T(0,-7,'?',18),
 bell:()=>S('M-10 -6q2 -20 10 -20q8 0 10 20z','#ffd23f')+O(0,-3,3,K),
 bucket:()=>S('M-16 -26h32l-5 26h-22z','#3b6cf6')+'<path d="M-16 -26q16 -18 32 0" fill="none" stroke="#1b1f4b" stroke-width="2"/>',
 pot:()=>S('M-20 -22h40q-2 22 -20 22t-20 -22z','#4a4f7a')+S('M-24 -26h48v5h-48z','#6a70a0'),
 bread:()=>S('M-18 -4q-6 -14 18 -14q24 0 18 14q-18 8 -36 0z','#e8b566')+'<path d="M-8 -12l4 4M4 -13l4 4" stroke="#a8663f" stroke-width="2"/>',
 yarn:()=>O(0,-10,10,'#ff5a4e')+'<path d="M-8 -14q10 2 16 10M-9 -8q8 -2 12 8M-2 -19q10 6 10 14" fill="none" stroke="#ffd0cc" stroke-width="1.6"/>',
 bench:()=>L('M-40 -22V0M40 -22V0','#a8663f',5)+S('M-50 -28h100v8h-100z','#e7a45c'),
 scarf:()=>S('M-30 -36Q0 -44 30 -36L26 0Q0 -8 -26 0Z','#8b55e6')+'<path d="M-16 -24h.1M2 -18h.1M16 -26h.1M-8 -10h.1" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
 moon:()=>S('M8 -30a18 18 0 1 0 0 30a14 14 0 1 1 0 -30z','#ffe79a'),
 sun:()=>O(0,-14,15,'#ffd23f',2.4),
 bird:()=>S('M-10 -10q4 -12 14 -8l10 2l-8 4q-4 12 -16 2z','#3b6cf6'),
 menorah:()=>L('M-44 -34Q-44 0 0 0Q44 0 44 -34M0 0V-48','#e0a93a',5)+[-44,-33,-22,-11,11,22,33,44].map(x=>S(`M${x-3} -34v-14h6v14z`,'#fff',1.4)).join('')+S('M-3 -48v-16h6v16z','#fff',1.4)+[-44,-33,11].map(x=>S(`M${x} -66q6 8 0 14q-6 -6 0 -14z`,'#ffd23f',1.2)).join(''),
 ribbon:()=>L('M-14 -4q8 -14 14 0t14 0','#ff3f5e',4)
};
const POS={x:400,y:240};
function parse(spec){
 const [bg,...tok]=spec.trim().split(/\s+/);let n=0;const items=[],fx=[],under=[],labels=[];
 const figure=(x,y,pose,flags='')=>{const [fl,label]=flags.split('=');const i=fl.match(/\d/)?+fl.match(/\d/)[0]:n;n++;
  const s=(0.72+(y-120)/520)*(fl.includes('k')?.82:1);
  items.push({y,svg:person({x,y,s,pose,i,blind:fl.includes('b'),shut:fl.includes('z'),flip:fl.includes('f')})});
  if(label){const p=POSE[pose]||POSE.stand,w=label.length*7.5+14,lx=x+p.hd[0]*(fl.includes('f')?-s:s),ly=y+p.hd[1]*s-30*s;labels.push(`<rect x="${lx-w/2}" y="${ly-12}" width="${w}" height="18" rx="9" fill="#fff" stroke="${K}" stroke-width="1.6"/>`+T(lx,ly+1,label.replace(/_/g,' '),12));}};
 for(const t of tok){const [kind,...rest]=t.split(':'),a=rest.join(':').split(',');const num=a.map(Number);
  if(kind==='p')figure(num[0],num[1],a[2]||'stand',a[3]);
  else if(kind==='ring'){const [cx,cy,c]=num,pose=a[3]||'stand',blind=a[4]||'';for(let i=0;i<c;i++){const an=Math.PI/2+Math.PI*2*(i+.5)/c,x=cx+Math.cos(an)*138,y=cy+Math.sin(an)*44;figure(x,y,pose,(x>cx?'f':'')+(blind==='all'||blind.split('.').includes(String(i))?'b':''));}}
  else if(kind==='row'){const [x1,x2,y,c]=num,pose=a[4]||'stand',fl=a[5]||'';for(let i=0;i<c;i++)figure(x1+(x2-x1)*(c<2?0:i/(c-1)),y,pose,fl);}
  else if(kind==='rope'){const [x1,y1,x2,y2,sag=14]=num;fx.push(L(`M${x1} ${y1}Q${(x1+x2)/2} ${(y1+y2)/2+sag} ${x2} ${y2}`,'#f2c14e',4));}
  else if(kind==='yarn'){const d=[];for(let i=0;i<num.length;i+=2)d.push(num[i]+' '+num[i+1]);fx.push(`<path d="M${d.join('L')}" fill="none" stroke="#ff3f5e" stroke-width="2.6" stroke-linejoin="round"/>`);}
  else if(kind==='arrow'){const [x1,y1,x2,y2,bend=-24]=num,mx=(x1+x2)/2,my=(y1+y2)/2+bend,an=Math.atan2(y2-my,x2-mx),h=(d)=>`${x2-11*Math.cos(an+d)} ${y2-11*Math.sin(an+d)}`;fx.push(`<path d="M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M${x1} ${y1}Q${mx} ${my} ${x2} ${y2}" fill="none" stroke="${K}" stroke-width="3" stroke-dasharray="7 6" stroke-linecap="round"/><path d="M${h(.55)}L${x2} ${y2}L${h(-.55)}" fill="none" stroke="${K}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`);}
  else if(kind==='wave'){const [x,y,d=1]=num;fx.push([9,17,25].map(r=>`<path d="M${x} ${y-r}q${r*.9*d} ${r} 0 ${r*2}" fill="none" stroke="#ff3f5e" stroke-width="3" stroke-linecap="round"/>`).join(''));}
  else if(kind==='say'){const x=num[0],y=num[1],s=a[2].replace(/_/g,' '),w=s.length*8+22;fx.push(S(`M${x-w/2+10} ${y-16}h${w-20}q10 0 10 10v6q0 10 -10 10h${-(w/2-14)}l-8 9 v-9h${-(w/2-18)}q-10 0 -10 -10v-6q0 -10 10 -10z`,'#fff')+T(x,y+2,s,13));}
  else if(kind==='water'){const [x1,x2]=num;under.push(S(`M${x1} 150Q${x1+14} 195 ${x1-10} 240H${x2+10}Q${x2-14} 195 ${x2} 150Z`,'#52b9ee')+[0,1,2].map(i=>`<path d="M${x1+25+i*((x2-x1)/3)} ${170+i*22}q10 -8 20 0t20 0" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/>`).join(''));}
  else if(kind==='zone'){const [x,y,rx,ry]=num;under.push(`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" fill-opacity=".28" stroke="#fff" stroke-width="3.5" stroke-dasharray="9 8"/>`);}
  else if(kind==='line'){const [x]=num;under.push(`<path d="M${x} 150L${x-24} 240" stroke="#fff" stroke-width="5" stroke-dasharray="12 8" stroke-linecap="round"/>`);}
  else if(kind==='sheet'){const [x,y,w=40,h=110]=num;items.push({y,svg:L(`M${x-w/2} ${y}V${y-h-8}M${x+w/2} ${y}V${y-h-8}`,'#a8663f',4)+S(`M${x-w/2} ${y-h}H${x+w/2}V${y-14}q${-w/4} 8 ${-w/2} 0t${-w/2} 0Z`,'#8b55e6')});}
  else if(kind==='drops'){const [x,y,d=1]=num;fx.push([[0,0],[14,-7],[16,8],[30,-12],[32,3],[34,16]].map(([dx,dy])=>`<path d="M${x+dx*d} ${y+dy}q4 6 0 8q-4 -2 0 -8z" fill="#52b9ee" stroke="${K}" stroke-width="1.4"/>`).join(''));}
  else if(kind==='notes'){const [x,y]=num;fx.push(T(x,y,'♪',26,'#8b55e6')+T(x+22,y-14,'♫',22,'#ff3f5e'));}
  else if(kind==='q'){fx.push(T(num[0],num[1],'?',34,'#ff3f5e'));}
  else if(kind==='txt'){fx.push(T(num[0],num[1],a[2].replace(/_/g,' '),+a[3]||16));}
  else if(PROP[kind]){const [x,y]=num,bare=a[2]?.length===6,s=bare?1:+(a[2]||1),col=bare?a[2]:a[3],c=col?'#'+col:undefined;items.push({y:y-(['shoes','bandana','keys','plank'].includes(kind)?30:0),svg:`<g transform="translate(${x} ${y}) scale(${s})">${PROP[kind](c)}</g>`});}
 }
 items.sort((a,b)=>a.y-b.y);return {bg,under,items,fx,labels};
}
function draw(spec,label=''){
 const {bg,under,items,fx,labels}=parse(spec),[sky,ground]=BG[bg]||BG.field;
 let back='';
 if(bg==='forest')back=[[30,150,.75],[105,142,.5],[300,144,.55],[372,152,.8],[200,138,.4]].map(([x,y,s])=>`<g transform="translate(${x} ${y}) scale(${s})" opacity=".55">${PROP.tree()}</g>`).join('');
 else if(bg==='room')back=`<rect x="34" y="34" width="76" height="62" rx="8" fill="#bfe0ff" stroke="${K}" stroke-width="2.4"/><path d="M72 34v62M34 65h76" stroke="${K}" stroke-width="2"/><rect x="300" y="46" width="56" height="42" rx="6" fill="#fff" stroke="${K}" stroke-width="2.4"/><path d="M308 80l14 -18 10 12 8 -8 10 14z" fill="#12a271"/>`;
 else if(bg==='night')back=[[40,30],[110,58],[180,22],[250,50],[345,66],[300,26]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#ffe79a"/>`).join('')+`<g transform="translate(362 52)">${PROP.moon()}</g>`;
 else back=`<g fill="#fff" opacity=".85"><path d="M46 52q4 -18 24 -12q10 -16 28 -2q18 -2 18 14z"/><path d="M276 40q4 -14 20 -10q12 -12 26 2q14 0 14 8z"/></g>`;
 const hills=bg==='room'?`<path d="M0 140H400V240H0Z" fill="${ground}"/><path d="M0 140H400M50 140L10 240M150 140L130 240M250 140L270 240M350 140L390 240" stroke="#c99560" stroke-width="2"/>`:`<path d="M0 146Q90 112 190 140T400 132V240H0Z" fill="${ground}"/><path d="M28 210l4 -8 4 8M352 224l4 -8 4 8M196 232l4 -8 4 8M110 166l3 -6 3 6M300 160l3 -6 3 6" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none"/>`;
 return `<svg class="scene" viewBox="0 0 400 240" role="img" aria-label="איור: ${label}" preserveAspectRatio="xMidYMid slice"><rect width="400" height="240" fill="${sky}"/>${back}${hills}${under.join('')}${items.map(i=>i.svg).join('')}${fx.join('')}${labels.join('')}</svg>`;
}
return {draw};
})();

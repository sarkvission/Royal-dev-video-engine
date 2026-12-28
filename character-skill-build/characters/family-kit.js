// family-kit.js — Larry IP FAMILY characters (2026-12-28): 50 alag desi characters.
// Har character alag naam/face/hair/body/kapde, lekin same boy/girl rig system —
// 624 actions + 110 expressions + prop grip sab auto apply. Emoji design bilkul nahi.
// Base drawing prof-kit se aati hai (outfit/hat/emblem/pattern/prop+grip), upar se
// ye kit face/hair/body/skin/shoes badal kar har character ko alag pehchan deta hai.
import profKit from './larry-prof-kit.js';

const shade=(hex,f)=>{const n=parseInt(hex.slice(1),16);const r=Math.min(255,Math.round((n>>16&255)*f)),g=Math.min(255,Math.round((n>>8&255)*f)),b=Math.min(255,Math.round((n&255)*f));return '#'+[r,g,b].map(v=>v.toString(16).padStart(2,'0')).join('');};
const G=(p,body)=>`<g id="${p}-hair-front">${body}</g>`;
const shine=(c,d,w=3,o=.7)=>c.hairHighlight?`<path d="${d}" stroke="${c.hairHighlight}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="${o}"/>`:'';

// ---- Professional natural hair (2026-12-28): layered strands + volume shading.
// Shading baal ke APNE rang ke dark-light tone se hoti hai — gray marker bilkul
// nahi. Kala baal = gehra kala + halka warm-brown highlight, brown = dark/light
// brown. Gray sirf safed/buddhe baalon me (wo unka apna rang hai).
// Head space: skull x -50..50, top y~-56, chin y~+56.
const hsl=(hex,dl,ds=0,warm=0)=>{const n=parseInt(hex.slice(1),16);let r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255;
 const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0,l=(mx+mn)/2;
 if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);
  h=mx===r?((g-b)/d+(g<b?6:0)):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;}
 if(warm){h=h+(28-h)*warm;s=Math.max(s,.38*warm+.12);}
 l=Math.max(.03,Math.min(.97,l+dl));s=Math.max(0,Math.min(1,s+ds));
 const f=x=>{const k=(x+h/30)%12,a=s*Math.min(l,1-l);return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0');};
 return '#'+f(0)+f(8)+f(4);};
const T=c=>({b:c.hair,d:hsl(c.hair,-.09,.04),dd:hsl(c.hair,-.17,.05),
 l:hsl(c.hair,.1,.02,.35),h:hsl(c.hair,.19,0,.55)});
// tapered strand clump: base (x,y), tip direction ang (deg, 0=up), len, width
const clump=(x,y,len,wid,ang,col,o=1)=>`<path d="M ${-wid} 0 Q ${-wid*.9} ${-len*.55} 0 ${-len} Q ${wid*.9} ${-len*.55} ${wid} 0 Q 0 ${wid*.7} ${-wid} 0 Z" fill="${col}" opacity="${o}" transform="translate(${x} ${y}) rotate(${ang})"/>`;
const strand=(d,col,w=2.2,o=.65)=>`<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="${o}"/>`;
// silhouette + clipped inner detail (strands/volume) — flat patch look khatam
const shape=(p,c,sil,inner,extra='')=>{const t=T(c);return G(p,
 `<clipPath id="${p}-hc"><path d="${sil}"/></clipPath>`+
 `<path d="${sil}" fill="${t.b}"/>`+
 `<g clip-path="url(#${p}-hc)">${inner(t)}</g>${extra}`);};
// dome strand arcs following skull flow, alternating dark/light tone
const dome=(t,top=-74,base=-16,n=5,sw=0)=>{let s='';
 for(let i=0;i<n;i++){const k=i/(n-1),y=top+ (base-top)*k*.55,rx=46-14*k;
  s+=strand(`M ${-rx} ${base+6-k*4} Q ${sw} ${y} ${rx} ${base+6-k*4}`,i%2?t.l:t.d,2.1,.3);}
 s+=strand(`M -30 ${top+16} Q 0 ${top+2} 30 ${top+16}`,t.h,4.6,.38);
 s+=strand(`M -22 ${top+10} Q 2 ${top-1} 24 ${top+9}`,t.h,2,.55);return s;};
// vertical falling strands for long hair
const fall=(t,xs,y0,y1,wave=5)=>xs.map((x,i)=>strand(
 `M ${x} ${y0} Q ${x+(i%2?wave:-wave)} ${(y0+y1)/2} ${x+(i%2?-3:3)} ${y1}`,i%2?t.l:t.d,2.2,.36)).join('');
// fringe: pointed clumps along hairline, natural girna (tips alag-alag lambai)
const fringe=(t,tips,ang=180)=>tips.map(([x,y,len,wid])=>
 clump(x,y-7,len*.72+6,wid*1.45,ang+(x*.4),t.b)).join('')+
 tips.map(([x,y,len],i)=>i%2?strand(`M ${x} ${y-5} Q ${x+x*.05} ${y+len*.32} ${x+x*.08} ${y+len*.58}`,t.l,1.6,.4):'').join('');
const sideburn=(t,side,y=18,len=22)=>clump(side*47,y-len*.4,len,5.2,180-side*7,t.d)+
 strand(`M ${side*47} ${y-len*.7} Q ${side*48} ${y-len*.2} ${side*46} ${y+2}`,t.l,1.6,.55);
// bun with wrapped-strand spiral
const bun=(p,c,cx,cy,rx,ry)=>{const t=T(c);return `<g id="${p}-hair-bun">`+
 `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${t.b}"/>`+
 `<clipPath id="${p}-bc${cx}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>`+
 `<g clip-path="url(#${p}-bc${cx})">`+
 [0,1,2,3].map(i=>strand(`M ${cx-rx} ${cy-ry+6+i*ry*.55} Q ${cx} ${cy-ry-4+i*ry*.8} ${cx+rx} ${cy-ry+8+i*ry*.5}`,i%2?t.l:t.d,2.4,.38)).join('')+
 strand(`M ${cx-rx*.6} ${cy-ry*.72} Q ${cx} ${cy-ry*1.05} ${cx+rx*.55} ${cy-ry*.66}`,t.h,3.4,.5)+
 `<ellipse cx="${cx}" cy="${cy+ry*.82}" rx="${rx*.92}" ry="${ry*.4}" fill="${t.dd}" opacity=".45"/></g></g>`;};
// curl cluster: har curl me apni shading (dark kinara + light arc)
const curls=(t,list)=>list.map(([x,y,r],i)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${i%3?t.b:t.d}"/>`+
 strand(`M ${x-r*.62} ${y-r*.25} Q ${x-r*.15} ${y-r*.85} ${x+r*.45} ${y-r*.6}`,t.l,2.5,.5)+
 strand(`M ${x-r*.5} ${y+r*.55} Q ${x} ${y+r*.9} ${x+r*.55} ${y+r*.45}`,t.dd,2.3,.42)).join('');
// braid: alternating chevron segments, do tone
const braidSeg=(t,x,y0,n,dir=1)=>{let s='';for(let i=0;i<n;i++){const y=y0+i*15,dx=(i%2?4:-3)*dir;
 s+=`<ellipse cx="${x+dx}" cy="${y}" rx="11.5" ry="10.5" fill="${i%2?t.d:t.b}" transform="rotate(${(i%2?-24:24)*dir} ${x+dx} ${y})"/>`+
 strand(`M ${x+dx-7} ${y-4} Q ${x+dx} ${y+2} ${x+dx+7} ${y-4}`,t.l,2,.65);}return s;};

const HAIR={
 mohawk:(p,c)=>{const t=T(c);return G(p,
  clump(0,-32,64,21,0,t.dd)+clump(-8,-34,58,16,-12,t.d)+clump(8,-34,58,16,12,t.d)+
  clump(0,-36,56,15,0,t.b)+clump(-5,-40,48,11,-8,t.l,.9)+clump(5,-42,44,10,7,t.b)+
  strand('M -3 -88 Q 1 -66 -1 -46',t.h,3,.8)+strand('M -12 -78 Q -9 -58 -8 -44 M 11 -76 Q 9 -56 8 -44',t.l,2.2,.7)+
  sideburn(t,-1,8,17)+sideburn(t,1,8,17));},
 quiff:(p,c)=>shape(p,c,
  'M -50 8 Q -58 -30 -40 -50 Q -34 -78 4 -82 Q 40 -84 50 -58 Q 56 -32 50 8 Q 44 -22 28 -32 Q 4 -42 -20 -34 Q -44 -26 -50 8 Z',
  t=>dome(t,-80,-14,6,6)+clump(-16,-40,34,10,-38,t.l,.8)+clump(14,-44,32,9,30,t.d,.75),
  fringe(T(c),[[-34,-30,15,8],[-16,-36,17,9],[4,-38,16,9],[24,-34,14,8]],168)+sideburn(T(c),-1,14)+sideburn(T(c),1,14)),
 messy:(p,c)=>{const t=T(c);return G(p,
  shape(p,c,'M -52 12 Q -60 -28 -44 -48 Q -56 -64 -36 -56 Q -40 -78 -20 -62 Q -14 -84 0 -64 Q 12 -84 20 -60 Q 38 -76 40 -52 Q 58 -60 50 -38 Q 60 -14 52 14 Q 44 -16 26 -24 Q 0 -32 -26 -24 Q -44 -16 -52 12 Z',
   tt=>dome(tt,-70,-12,5)+clump(-24,-34,26,8,-30,tt.d,.8)+clump(20,-36,24,8,26,tt.l,.7)).slice(G(p,'').length-4,-4)+
  fringe(t,[[-36,-24,19,8],[-18,-30,23,9],[0,-32,20,9],[18,-30,24,9],[36,-24,18,8]])+
  sideburn(t,-1,16,26)+sideburn(t,1,16,26));},
 undercut:(p,c)=>shape(p,c,
  'M -49 2 Q -56 -44 -30 -60 Q 8 -80 38 -58 Q 58 -42 49 2 Q 42 -26 20 -35 Q -10 -44 -32 -31 Q -45 -20 -49 2 Z',
  t=>dome(t,-74,-12,6,10)+clump(-8,-40,30,10,-24,t.l,.75),
  fringe(T(c),[[-30,-30,13,8],[-10,-36,15,9],[12,-36,14,9],[30,-30,12,8]],172)+
  // faded sides: chhote baal texture, tone se
  [-1,1].map(s=>clump(s*47,-2,24,5.4,180-s*6,T(c).d)+
   [0,1,2,3].map(i=>strand(`M ${s*44} ${-12+i*6} l ${s*5} 2`,T(c).l,1.5,.6)).join('')).join('')),
 twoBuns:(p,c)=>{const t=T(c);return G(p,bun(p,c,-43,-54,20,19)+bun(p,c,43,-54,20,19)+
  shape(p,c,'M -50 24 Q -62 -28 -28 -57 Q 0 -74 28 -57 Q 62 -28 50 24 Q 47 -6 40 -18 Q 20 -38 0 -33 Q -20 -38 -40 -18 Q -47 -6 -50 24 Z',
   tt=>dome(tt,-68,-14,5)+strand('M 0 -66 Q -2 -50 0 -34',tt.dd,2.6,.7)).slice(G(p,'').length-4,-4)+
  `<circle cx="-43" cy="-37" r="5.4" fill="${c.accent}"/><circle cx="43" cy="-37" r="5.4" fill="${c.accent}"/>`+
  clump(-44,8,20,5.6,186,t.d)+clump(44,8,20,5.6,174,t.d));},
 braid:(p,c)=>{const t=T(c);return G(p,
  shape(p,c,'M -50 26 Q -62 -28 -28 -57 Q 0 -74 28 -57 Q 62 -28 50 26 Q 47 -4 40 -18 Q 20 -38 0 -33 Q -20 -38 -40 -18 Q -47 -4 -50 26 Z',
   tt=>dome(tt,-68,-14,5)+strand('M -2 -66 Q 22 -52 40 -22',tt.d,2.4,.6)).slice(G(p,'').length-4,-4)+
  braidSeg(t,47,26,5)+`<circle cx="48" cy="104" r="6" fill="${c.accent}"/>`+
  clump(-44,10,22,5.6,186,t.d));},
 centreLong:(p,c)=>shape(p,c,
  'M -57 98 Q -74 -26 -31 -61 Q 0 -79 31 -61 Q 74 -26 57 98 Q 48 106 39 92 Q 49 14 43 -9 Q 34 -31 9 -37 L 0 -21 L -9 -37 Q -34 -31 -43 -9 Q -49 14 -39 92 Q -48 106 -57 98 Z',
  t=>dome(t,-72,-16,4)+fall(t,[-58,-50,50,58],-20,92)+fall(t,[-44,44],-6,86,3)+
     strand('M 0 -70 Q -1 -52 0 -34',t.dd,2.8,.75)),
 wavyLong:(p,c)=>shape(p,c,
  'M -59 86 Q -78 28 -63 -16 Q -72 -52 -31 -66 Q 0 -79 31 -66 Q 72 -52 63 -16 Q 78 28 59 86 Q 49 68 55 40 Q 45 16 47 -10 Q 41 -32 14 -37 Q -15 -41 -35 -26 Q -47 -12 -45 14 Q -43 44 -51 63 Q -57 78 -59 86 Z',
  t=>dome(t,-72,-16,4)+[-60,-52,52,60].map((x,i)=>strand(
   `M ${x} -24 Q ${x+(i%2?9:-9)} 8 ${x} 34 Q ${x+(i%2?-8:8)} 58 ${x+(i<2?4:-4)} 80`,i%2?t.l:t.d,2.6,.6)).join('')),
 halfUp:(p,c)=>{const t=T(c);return G(p,bun(p,c,0,-71,22,16)+
  shape(p,c,'M -55 60 Q -70 -24 -31 -57 Q 0 -75 31 -57 Q 70 -24 55 60 Q 46 67 39 53 Q 48 8 43 -12 Q 35 -32 12 -37 Q -15 -41 -35 -25 Q -46 -9 -43 20 Q -41 43 -47 55 Q -52 64 -55 60 Z',
   tt=>dome(tt,-68,-15,4)+fall(tt,[-56,-48,48,56],-16,54)).slice(G(p,'').length-4,-4)+
  `<circle cx="0" cy="-57" r="6.2" fill="${c.accent}"/>`);},
 fringeBob:(p,c)=>shape(p,c,
  'M -55 40 Q -68 -34 -29 -61 Q 0 -77 29 -61 Q 68 -34 55 40 Q 45 47 40 33 Q 46 -4 39 -20 L -39 -20 Q -46 -4 -40 33 Q -45 47 -55 40 Z',
  t=>dome(t,-70,-18,4)+fall(t,[-52,-45,45,52],-22,34,3),
  fringe(T(c),[[-32,-24,15,9],[-16,-27,17,9],[0,-28,16,9],[16,-27,17,9],[32,-24,15,9]])),
 pixie:(p,c)=>shape(p,c,
  'M -50 18 Q -59 -32 -27 -56 Q 4 -73 34 -55 Q 57 -40 50 16 Q 46 -12 37 -22 Q 22 -40 -3 -36 Q -31 -32 -43 -12 Q -48 0 -50 18 Z',
  t=>dome(t,-66,-14,5,8)+clump(6,-38,30,11,42,t.l,.8)+clump(-18,-34,24,9,-34,t.d,.8),
  fringe(T(c),[[-28,-24,14,8],[-8,-31,17,9],[14,-31,15,9],[30,-24,12,8]],164)+sideburn(T(c),-1,16,20)+sideburn(T(c),1,16,20)),
 baldSides:(p,c)=>{const t=T(c);return G(p,[-1,1].map(s=>
  clump(s*47,-14,34,7,180-s*10,t.b)+clump(s*45,-16,28,5.4,180-s*16,t.d)+
  [0,1,2].map(i=>strand(`M ${s*(43+i*3)} ${-30+i*4} Q ${s*50} ${-8+i*5} ${s*46} ${12+i*4}`,i?t.l:t.h,1.8,.65)).join('')).join(''));},
 greyBun:(p,c)=>{const t=T(c);return G(p,bun(p,c,0,-67,25,18)+
  shape(p,c,'M -50 32 Q -65 -26 -31 -59 Q 0 -77 31 -59 Q 65 -26 50 32 Q 46 15 44 0 Q 46 -33 0 -41 Q -46 -33 -44 0 Q -46 15 -50 32 Z',
   tt=>dome(tt,-70,-18,6)+fall(tt,[-50,50],-18,26,3)).slice(G(p,'').length-4,-4)+
  clump(-45,14,20,5.4,186,t.d)+clump(45,14,20,5.4,174,t.d));},
 buzz:(p,c)=>shape(p,c,
  'M -50 4 Q -55 -36 -29 -51 Q 0 -62 29 -51 Q 55 -36 50 4 Q 44 -24 22 -32 Q 0 -38 -22 -32 Q -44 -24 -50 4 Z',
  t=>{let s=dome(t,-56,-16,4);for(let i=0;i<26;i++){const x=-42+i*3.4,y=-44+Math.abs(x)*.28;
   s+=strand(`M ${x} ${y} l ${x*.04} -4.6`,i%2?t.l:t.dd,1.7,.75);}return s;},
  sideburn(T(c),-1,10,14)+sideburn(T(c),1,10,14)),
 flatTop:(p,c)=>shape(p,c,
  'M -48 10 L -46 -50 Q -44 -67 -29 -67 L 29 -67 Q 44 -67 46 -50 L 48 10 Q 42 -20 20 -28 Q 0 -34 -20 -28 Q -42 -20 -48 10 Z',
  t=>{let s=strand('M -36 -60 H 36',t.h,4,.7)+strand('M -40 -50 H 40',t.l,2.4,.55);
   for(let i=0;i<13;i++){const x=-39+i*6.5;s+=strand(`M ${x} -62 Q ${x+x*.05} -44 ${x} -30`,i%2?t.d:t.l,2,.34);}return s;},
  sideburn(T(c),-1,14,18)+sideburn(T(c),1,14,18)),
 afro:(p,c)=>{const t=T(c);return G(p,
  curls(t,[[-40,-30,23],[40,-30,23],[-22,-56,26],[22,-56,26],[0,-66,27],[-48,-4,18],[48,-4,18],[-34,-44,22],[34,-44,22],[0,-48,24]])+
  fringe(t,[[-30,-26,13,8],[-12,-31,15,9],[8,-31,14,9],[26,-26,12,8]]));},
 curtain:(p,c)=>shape(p,c,
  'M -53 28 Q -61 -34 -29 -57 Q 0 -73 29 -57 Q 61 -34 53 28 Q 45 33 41 17 Q 45 -21 25 -33 Q 11 -41 3 -29 L 0 -44 L -3 -29 Q -11 -41 -25 -33 Q -45 -21 -41 17 Q -45 33 -53 28 Z',
  t=>dome(t,-66,-16,4)+fall(t,[-50,-44,44,50],-24,22,3)+
     strand('M -38 -34 Q -20 -46 -4 -40 M 38 -34 Q 20 -46 4 -40',t.l,2.4,.65)+
     strand('M 0 -64 Q 0 -52 0 -42',t.dd,2.6,.7)),
 mullet:(p,c)=>shape(p,c,
  'M -53 46 Q -61 -30 -29 -55 Q 0 -71 29 -55 Q 61 -30 53 46 Q 45 51 41 31 Q 45 -13 35 -25 Q 12 -39 -14 -33 Q -39 -27 -43 7 Q -45 31 -53 46 Z',
  t=>dome(t,-64,-14,5)+fall(t,[-50,-44,44,50],-18,42,4),
  fringe(T(c),[[-30,-26,14,8],[-10,-32,16,9],[12,-32,15,9],[30,-26,13,8]],174)),
 bowlCut:(p,c)=>shape(p,c,
  'M -55 26 Q -64 -40 -27 -61 Q 0 -75 27 -61 Q 64 -40 55 26 Q 47 31 43 15 L 41 -15 Q 0 -25 -41 -15 L -43 15 Q -47 31 -55 26 Z',
  t=>dome(t,-68,-20,5)+fall(t,[-52,-46,46,52],-26,20,2.5),
  fringe(T(c),[[-32,-19,13,9],[-16,-22,15,9],[0,-23,14,9],[16,-22,15,9],[32,-19,13,9]])),
 shaggy:(p,c)=>{const t=T(c);return G(p,
  shape(p,c,'M -55 36 Q -62 8 -54 -14 Q -60 -38 -40 -48 Q -42 -68 -24 -56 Q -18 -76 -4 -60 Q 6 -78 14 -56 Q 32 -72 36 -48 Q 56 -54 48 -30 Q 60 -12 50 8 Q 58 28 45 36 Q 44 -6 28 -21 Q 0 -35 -28 -21 Q -44 -6 -45 36 Z',
   tt=>dome(tt,-62,-12,5)+clump(-26,-30,24,8,-26,tt.d,.8)+clump(24,-32,22,8,24,tt.l,.7)).slice(G(p,'').length-4,-4)+
  fringe(t,[[-36,-20,22,8],[-18,-27,26,9],[0,-29,22,9],[18,-27,27,9],[36,-20,21,8]])+
  clump(-48,16,26,6,188,t.d)+clump(48,16,26,6,172,t.d));},
 slickBack:(p,c)=>shape(p,c,
  'M -50 16 Q -57 -40 -25 -58 Q 8 -73 36 -55 Q 57 -40 50 16 Q 46 -19 30 -31 Q 4 -43 -22 -35 Q -45 -27 -50 16 Z',
  t=>[-38,-26,-13,0,13,26,38].map((x,i)=>strand(
   `M ${x} -30 Q ${x*1.06} -52 ${x*.72} -64`,i%2?t.l:t.d,2.3,.4)).join('')+
   strand('M -30 -58 Q 0 -70 30 -58',t.h,3.6,.65),
  sideburn(T(c),-1,16,20)+sideburn(T(c),1,16,20)),
 topKnot:(p,c)=>{const t=T(c);return G(p,bun(p,c,0,-75,16,14)+
  shape(p,c,'M -50 12 Q -57 -38 -27 -55 Q 0 -69 27 -55 Q 57 -38 50 12 Q 44 -21 22 -31 Q 0 -37 -22 -31 Q -44 -21 -50 12 Z',
   tt=>[-34,-20,-7,7,20,34].map((x,i)=>strand(`M ${x} -28 Q ${x*.8} -48 ${x*.35} -60`,i%2?tt.l:tt.d,2.2,.4)).join('')+
   strand('M -24 -54 Q 0 -64 24 -54',tt.h,3,.7)).slice(G(p,'').length-4,-4)+
  sideburn(t,-1,14,18)+sideburn(t,1,14,18));},
 lowBun:(p,c)=>{const t=T(c);return G(p,bun(p,c,43,47,15,14)+
  shape(p,c,'M -52 36 Q -65 -28 -31 -57 Q 0 -75 31 -57 Q 65 -28 52 36 Q 46 20 43 2 Q 44 -30 8 -38 Q -20 -43 -37 -26 Q -47 -12 -43 24 Q -41 42 -35 54 Q -49 52 -52 36 Z',
   tt=>dome(tt,-68,-16,4)+fall(tt,[-52,-46],-20,48,3)).slice(G(p,'').length-4,-4)+
  `<circle cx="34" cy="38" r="5" fill="${c.accent}"/>`);},
 twinBraids:(p,c)=>{const t=T(c);return G(p,
  shape(p,c,'M -50 26 Q -63 -30 -29 -57 Q 0 -75 29 -57 Q 63 -30 50 26 Q 46 -8 40 -20 Q 20 -40 0 -34 Q -20 -40 -40 -20 Q -46 -8 -50 26 Z',
   tt=>dome(tt,-68,-15,5)+strand('M 0 -66 Q 0 -50 0 -36',tt.dd,2.6,.7)).slice(G(p,'').length-4,-4)+
  braidSeg(t,-47,28,4,-1)+braidSeg(t,47,28,4,1)+
  `<circle cx="-47" cy="94" r="5.6" fill="${c.accent}"/><circle cx="47" cy="94" r="5.6" fill="${c.accent}"/>`);},
 asymBob:(p,c)=>shape(p,c,
  'M -55 54 Q -68 -32 -29 -59 Q 4 -77 34 -56 Q 63 -36 55 22 Q 47 29 41 13 Q 47 -17 35 -29 Q 8 -45 -20 -35 Q -43 -25 -43 19 Q -43 45 -47 56 Q -51 60 -55 54 Z',
  t=>dome(t,-68,-16,4,6)+fall(t,[-52,-45,46,52],-24,46,3)+
     clump(2,-36,30,11,48,t.l,.8),
  fringe(T(c),[[-30,-26,15,8],[-8,-33,17,9],[16,-32,14,8]],166)),
 curlyBob:(p,c)=>{const t=T(c);return G(p,
  curls(t,[[-45,-28,20],[45,-28,20],[-25,-52,22],[25,-52,22],[0,-61,23],[-51,2,17],[51,2,17],[-49,30,15],[49,30,15],[-38,-42,20],[38,-42,20]])+
  fringe(t,[[-28,-24,14,8],[-9,-29,16,9],[11,-29,15,9],[28,-24,13,8]]));},
 hime:(p,c)=>shape(p,c,
  'M -57 86 L -59 -30 Q -57 -62 -27 -70 Q 0 -79 27 -70 Q 57 -62 59 -30 L 57 86 L 41 86 L 43 -13 L -43 -13 L -41 86 Z',
  t=>dome(t,-70,-22,4)+fall(t,[-53,-47,47,53],-28,80,1.6)+
     [-30,-15,0,15,30].map((x,i)=>strand(`M ${x} -24 Q ${x} -18 ${x} -13`,i%2?t.l:t.d,1.8,.4)).join('')),
 sideSwept:(p,c)=>shape(p,c,
  'M -52 22 Q -61 -36 -25 -57 Q 16 -75 42 -49 Q 59 -30 50 18 Q 48 -15 30 -27 Q 2 -41 -28 -29 Q -47 -19 -52 22 Z',
  t=>dome(t,-68,-14,5,9)+clump(-2,-36,36,12,52,t.l,.85)+clump(-24,-30,24,9,34,t.d,.8),
  fringe(T(c),[[-32,-22,16,8],[-10,-30,18,9],[14,-30,15,8],[30,-23,12,8]],158)+sideburn(T(c),-1,16,20)+sideburn(T(c),1,16,20)),
 waveShort:(p,c)=>{const t=T(c);return G(p,
  shape(p,c,'M -53 18 Q -62 -26 -44 -44 Q -54 -62 -32 -60 Q -30 -77 -10 -66 Q 2 -82 17 -66 Q 38 -76 41 -55 Q 60 -50 51 -29 Q 62 -8 51 18 Q 45 -17 27 -27 Q 0 -39 -27 -27 Q -45 -17 -53 18 Z',
   tt=>dome(tt,-68,-13,5)+[-30,-10,12,30].map((x,i)=>strand(
    `M ${x} -58 Q ${x+9} -46 ${x} -32`,i%2?tt.l:tt.d,2.6,.65)).join('')).slice(G(p,'').length-4,-4)+
  fringe(t,[[-34,-22,16,8],[-15,-29,19,9],[6,-30,17,9],[26,-25,15,8]])+
  sideburn(t,-1,16,20)+sideburn(t,1,16,20));},
 bunSide:(p,c)=>{const t=T(c);return G(p,bun(p,c,47,-45,18,17)+
  shape(p,c,'M -52 42 Q -65 -28 -31 -57 Q 0 -75 31 -57 Q 59 -42 53 12 Q 47 -17 35 -27 Q 12 -41 -16 -35 Q -41 -27 -45 9 Q -47 31 -52 42 Z',
   tt=>dome(tt,-68,-15,4,5)+fall(tt,[-52,-46],-20,36,3)+
   strand('M 6 -62 Q 30 -58 44 -40',tt.d,2.4,.65)).slice(G(p,'').length-4,-4)+
  `<circle cx="39" cy="-31" r="5.2" fill="${c.accent}"/>`);},
 ponyHigh:(p,c)=>{const t=T(c);return G(p,
  // ponytail: layered falling clumps, ek flat blob nahi
  clump(36,-36,98,22,166,t.dd)+clump(45,-38,94,18,175,t.d)+clump(33,-40,90,15,158,t.b)+
  clump(43,-42,82,12,171,t.l,.9)+strand('M 50 -66 Q 62 -20 52 34',t.h,2.8,.7)+
  shape(p,c,'M -50 24 Q -61 -32 -29 -57 Q 0 -75 29 -57 Q 57 -40 50 18 Q 44 -15 34 -25 Q 14 -41 -16 -35 Q -41 -27 -47 5 Q -49 19 -50 24 Z',
   tt=>[-32,-18,-4,10,24].map((x,i)=>strand(`M ${x} -30 Q ${x*.7+8} -52 14 -62`,i%2?tt.l:tt.d,2.4,.65)).join('')+
   strand('M -26 -56 Q 0 -67 26 -56',tt.h,3,.7)).slice(G(p,'').length-4,-4)+
  `<circle cx="15" cy="-63" r="7" fill="${c.accent}"/>`);},
 dreadShort:(p,c)=>{const t=T(c);const lock=(x,y,len,ang,col)=>clump(x,y,len,7.4,ang,col)+
   [0.3,0.55,0.8].map(k=>strand(`M ${x-5} ${y-len*k} Q ${x} ${y-len*k+4} ${x+5} ${y-len*k}`,t.l,1.9,.6)).join('');
  return G(p,shape(p,c,'M -52 30 Q -59 -34 -29 -55 Q 0 -71 29 -55 Q 59 -34 52 30 Q 44 35 42 17 Q 44 -19 30 -31 Q 0 -43 -30 -31 Q -44 -19 -42 17 Q -44 35 -52 30 Z',
   tt=>dome(tt,-62,-14,4)).slice(G(p,'').length-4,-4)+
   lock(-46,30,58,184,t.d)+lock(46,30,58,176,t.d)+lock(-35,14,52,188,t.b)+lock(35,14,52,172,t.b)+
   lock(-24,-18,34,192,t.d)+lock(24,-18,34,168,t.d));},
 // ---- kit styles override (family ke liye yahi natural version) ----
 crop:(p,c)=>shape(p,c,
  'M -50 10 Q -57 -34 -32 -52 Q 0 -68 32 -52 Q 57 -34 50 10 Q 44 -20 24 -29 Q 0 -37 -24 -29 Q -44 -20 -50 10 Z',
  t=>dome(t,-62,-13,6)+clump(-14,-34,24,9,-26,t.d,.75)+clump(16,-36,22,8,22,t.l,.7),
  fringe(T(c),[[-33,-24,13,8],[-16,-30,15,9],[2,-32,14,9],[20,-30,15,9],[34,-24,12,8]])+
  sideburn(T(c),-1,13)+sideburn(T(c),1,13)),
 sidePart:(p,c)=>shape(p,c,
  'M -50 12 Q -57 -36 -30 -54 Q 6 -70 36 -52 Q 56 -38 50 12 Q 45 -19 28 -29 Q 0 -40 -26 -31 Q -45 -23 -50 12 Z',
  t=>[-36,-24,-12,2,16,30].map((x,i)=>strand(`M ${x} -28 Q ${x+7} -48 ${x+13} -58`,i%2?t.l:t.d,2.3,.4)).join('')+
     strand('M -20 -34 Q -16 -50 -12 -60',t.dd,3,.8)+strand('M -26 -56 Q 4 -67 30 -54',t.h,3.4,.65),
  fringe(T(c),[[-30,-25,12,8],[-8,-32,14,9],[14,-31,13,8],[30,-25,11,8]],170)+
  sideburn(T(c),-1,14)+sideburn(T(c),1,14)),
 bob:(p,c)=>shape(p,c,
  'M -55 44 Q -67 -32 -29 -59 Q 0 -76 29 -59 Q 67 -32 55 44 Q 46 51 41 36 Q 47 -2 40 -18 Q 22 -37 0 -34 Q -22 -37 -40 -18 Q -47 -2 -41 36 Q -46 51 -55 44 Z',
  t=>dome(t,-68,-16,4)+fall(t,[-52,-45,45,52],-24,38,3)+
     strand('M -30 -40 Q 0 -50 30 -40',t.l,2.4,.6)),
 bun:(p,c)=>{const t=T(c);return G(p,bun(p,c,0,-68,23,17)+
  shape(p,c,'M -51 34 Q -64 -27 -31 -58 Q 0 -76 31 -58 Q 64 -27 51 34 Q 47 16 44 1 Q 45 -32 0 -40 Q -45 -32 -44 1 Q -47 16 -51 34 Z',
   tt=>[-32,-18,-5,8,21,33].map((x,i)=>strand(`M ${x} -30 Q ${x*.75} -50 ${x*.3} -60`,i%2?tt.l:tt.d,2.2,.4)).join('')+
   strand('M -26 -58 Q 0 -69 26 -58',tt.h,3.2,.7)+fall(tt,[-50,50],-16,28,3)).slice(G(p,'').length-4,-4)+
  clump(-45,16,20,5.4,186,t.d)+clump(45,16,20,5.4,174,t.d));},
 curly:(p,c)=>{const t=T(c);return G(p,
  curls(t,[[-42,-26,20],[42,-26,20],[-26,-50,23],[26,-50,23],[0,-59,24],[-50,4,16],[50,4,16],[-36,-40,21],[36,-40,21],[0,-42,22]])+
  fringe(t,[[-30,-22,15,8],[-11,-28,17,9],[10,-28,16,9],[29,-22,14,8]]));},
 tufts:(p,c)=>{const t=T(c);return G(p,
  clump(-16,-40,34,10,-24,t.d)+clump(2,-44,40,11,4,t.b)+clump(18,-40,32,9,26,t.d)+
  clump(-4,-46,34,8,-8,t.l)+strand('M 0 -80 Q 3 -62 1 -48',t.h,2.8,.8)+
  shape(p,c,'M -50 8 Q -56 -30 -34 -46 Q 0 -60 34 -46 Q 56 -30 50 8 Q 43 -18 24 -26 Q 0 -33 -24 -26 Q -43 -18 -50 8 Z',
   tt=>dome(tt,-54,-12,4)).slice(G(p,'').length-4,-4)+
  fringe(t,[[-32,-21,12,8],[-14,-27,14,9],[5,-28,13,9],[23,-25,12,8]])+
  sideburn(t,-1,11,16)+sideburn(t,1,11,16));},
 bald:(p,c)=>{const t=T(c);return G(p,
  strand('M -34 -40 Q 0 -56 34 -40',hsl(c.skin,.07),5,.5)+
  [-1,1].map(s=>clump(s*47,-12,26,5.6,180-s*9,t.d)+
   strand(`M ${s*45} -24 Q ${s*50} -6 ${s*46} 8`,t.l,1.7,.6)).join(''));},
};

// ---- HAIR V3 (2026-12-28 sample): painterly cartoon hair.
// Marker look ki jad: flat ek-rang blob + smooth gol kinara + bahar nikalti
// strand lines. V3: gradient mass, bade sweeping lock shapes (asymmetric,
// lambi lat), har lock ke neeche soft shadow ribbon + upar highlight ribbon,
// bareek strands sirf mass ke clip ke andar (bahar ek bhi nahi), outline nahi,
// fringe tips jagged chhote, gap se maathe ki skin halki dikhti hai.
// Shading baal ke apne rang ke saturated tone se — gray bilkul nahi.
const hueOf=hex=>{const n=parseInt(hex.slice(1),16),r=(n>>16&255)/255,g=(n>>8&255)/255,b=(n&255)/255;
 const mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx===mn)return 0;const d=mx-mn;
 return ((mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4)*60);};
const tone=(hex,dl,ds=0)=>{const h=hueOf(hex);return hsl(hex,dl,ds,(h<75||h>335)?.3:0);};
const T2=c=>({deep:tone(c.hair,-.13,.06),dark:tone(c.hair,-.065,.04),base:c.hair,
 mid:tone(c.hair,.055,.03),light:tone(c.hair,.115,.05),hi:tone(c.hair,.17,.07)});
const hairDefs=(p,c)=>{const t=T2(c);return `<defs>`+
 `<linearGradient id="${p}-hg" x1="0" y1="0" x2=".22" y2="1">`+
 `<stop offset="0" stop-color="${t.light}"/><stop offset=".36" stop-color="${t.mid}"/>`+
 `<stop offset=".7" stop-color="${t.base}"/><stop offset="1" stop-color="${t.deep}"/></linearGradient>`+
 `<radialGradient id="${p}-hs" cx=".36" cy=".13" r=".8">`+
 `<stop offset="0" stop-color="${t.hi}" stop-opacity=".42"/>`+
 `<stop offset=".5" stop-color="${t.light}" stop-opacity=".12"/>`+
 `<stop offset="1" stop-color="${t.light}" stop-opacity="0"/></radialGradient></defs>`;};
// asymmetric sweeping lock: ek side convex lambi, dusri concave — patta nahi lagta
const lock=(x,y,len,wid,ang,bend,col,o=1)=>`<path d="M ${-wid/2} 0 C ${-wid*.78} ${len*.3} ${bend-wid*.44} ${len*.68} ${bend} ${len} C ${bend+wid*.14} ${len*.64} ${wid*.44} ${len*.28} ${wid/2} 0 Q 0 ${-wid*.3} ${-wid/2} 0 Z" fill="${col}" opacity="${o}" transform="translate(${x} ${y}) rotate(${ang})"/>`;
const fine=(d,col,w=.75,o=.3)=>`<path d="${d}" stroke="${col}" stroke-width="${w}" fill="none" stroke-linecap="round" opacity="${o}"/>`;
const rib=(d,col,o=.5)=>`<path d="${d}" fill="${col}" opacity="${o}"/>`;
// mass + clip ke andar inner detail; extra (fringe tips) clip ke bahar
const mass=(p,c,d,inner='',extra='')=>G(p,hairDefs(p,c)+
 `<clipPath id="${p}-hclip"><path d="${d}"/></clipPath>`+
 `<path d="${d}" fill="url(#${p}-hg)"/><path d="${d}" fill="url(#${p}-hs)"/>`+
 `<g clip-path="url(#${p}-hclip)">${inner}</g>${extra}`);
const locks=(t,list)=>list.map(([x,y,len,wid,ang,bend,k,o])=>lock(x,y,len,wid,ang,bend,t[k||'base'],o==null?1:o)).join('');
const jit=i=>Math.sin(i*127.1)*.5;
// ---- FINAL V3 helpers (2026-12-28): approved lock technique sab styles par.
// Bade sweeping locks, gradient mass, nukile tips, gray shading nahi,
// baal par outline nahi, strands sirf clip ke andar.
const fan=(t,cy=-56,len=56,wid=19)=>{let s='';
 [-38,-24,-10,4,18,32].forEach((x,i)=>{s+=lock(x,cy+Math.abs(x)*.18,len-Math.abs(x)*.25,wid,-x*.85,x*.22,t[i%2?'dark':'base']);});
 [-30,-15,0,15,30].forEach((x,i)=>{s+=lock(x,cy-5+Math.abs(x)*.15,len*.84,wid*.8,-x*.8,x*.2,t[i%2?'mid':'base'],.92);});
 s+=lock(-14,cy-8,len*.62,wid*.62,14,7,t.light,.75)+lock(14,cy-8,len*.62,wid*.62,-14,-7,t.light,.7);return s;};
const backFan=(t,cy=-26,len=52,wid=18)=>{let s='';
 [-38,-24,-10,4,18,32].forEach((x,i)=>{s+=lock(x,cy+Math.abs(x)*.1,len-Math.abs(x)*.3,wid,180+x*.75,-x*.2,t[i%2?'dark':'base']);});
 [-30,-15,0,15,30].forEach((x,i)=>{s+=lock(x,cy-4,len*.84,wid*.8,180+x*.7,-x*.18,t[i%2?'mid':'base'],.92);});
 s+=lock(-12,cy-6,len*.6,wid*.6,168,6,t.light,.7)+lock(12,cy-6,len*.6,wid*.6,192,-6,t.light,.65);return s;};
const fringeL=(t,y=-32,ls=[25,31,27,33,28,24],xs=[-40,-24,-8,8,24,40],wid=16)=>
 xs.map((x,i)=>lock(x,y-5+Math.abs(x)*.12,ls[i%ls.length]*.6,wid,-x*.34,-x*.13,t[i%2?'base':'dark'])).join('')+
 xs.filter((x,i)=>i%2).map(x=>lock(x-3,y-7,ls[1]*.4,wid*.62,-x*.3,-x*.1,t.mid,.85)).join('');
const sideL=(t,len=44,y=-28,wid=15)=>locks(t,[[-47,y,len,wid,10,5,'dark'],[47,y,len,wid,-10,-5,'dark'],
 [-44,y+9,len*.8,wid*.78,7,4,'base'],[44,y+9,len*.8,wid*.78,-7,-4,'base']]);
const longInner=(t,bottom=94,wave=6)=>{let s='';
 [-1,1].forEach(sd=>{
  s+=rib(`M ${sd*37} -46 Q ${sd*61} -30 ${sd*59} 16 Q ${sd*63} ${bottom*.62} ${sd*49} ${bottom+6} L ${sd*43} ${bottom-12} Q ${sd*51} 36 ${sd*45} -8 Q ${sd*41} -31 ${sd*37} -46 Z`,t.dark,.72);
  s+=rib(`M ${sd*42} -38 Q ${sd*55} -18 ${sd*52} 24 Q ${sd*55} ${bottom*.68} ${sd*44} ${bottom+2} L ${sd*40} ${bottom-16} Q ${sd*46} 32 ${sd*42} -9 Q ${sd*40} -27 ${sd*42} -38 Z`,t.mid,.78);
  s+=rib(`M ${sd*46} -29 Q ${sd*53} 2 ${sd*50} 38 Q ${sd*52} ${bottom*.72} ${sd*45} ${bottom-4} L ${sd*43} ${bottom-20} Q ${sd*47} 34 ${sd*45} -1 Q ${sd*44} -19 ${sd*46} -29 Z`,t.light,.5);
  for(let i=0;i<9;i++){const x=sd*(41+i*1.9),y=-38+((i*11)%24);
   s+=fine(`M ${x} ${y} C ${x+sd*wave} ${y+34} ${x-sd*wave*.8} ${y+66} ${x+sd*2.5} ${bottom-4+((i*13)%18)}`,
    i%3?t.light:t.deep,.72,i%3?.32:.26);}
 });
 s+=locks(t,[[-4,-64,50,16,62,10,'mid',.5],[4,-64,50,16,-62,-10,'mid',.5],
  [-10,-57,42,14,84,9,'dark',.45],[10,-57,42,14,-84,-9,'dark',.45]]);
 s+=fine('M -32 -62 Q -13 -72 4 -66 M 32 -62 Q 13 -72 -4 -66',t.hi,1.5,.48);
 return s;};
const bunV3=(p,c,cx,cy,rx,ry)=>{const t=T2(c);let inner='';
 [-.62,-.3,0,.3,.62].forEach((k,i)=>{
  inner+=lock(cx-rx*.72,cy+k*ry,rx*1.5,ry*.62,-88+k*26,ry*.34,t[i%2?'mid':'dark'],.88);});
 inner+=lock(cx-rx*.5,cy-ry*.66,rx*1.05,ry*.44,-80,ry*.26,t.light,.8);
 return hairDefs(p,c)+`<clipPath id="${p}-bunclip${cx}"><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}"/></clipPath>`+
 `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${p}-hg)"/>`+
 `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${p}-hs)"/>`+
 `<g clip-path="url(#${p}-bunclip${cx})">${inner}</g>`;};
const braidV3=(t,x,y0,n,dir=1)=>{let s='';
 for(let i=0;i<n;i++){const y=y0+i*15,dx=(i%2?4:-3)*dir;
  s+=`<ellipse cx="${x+dx}" cy="${y+7}" rx="10.5" ry="10" fill="${i%2?t.dark:t.base}" transform="rotate(${(i%2?-24:24)*dir} ${x+dx} ${y+7})"/>`;
  s+=`<ellipse cx="${x+dx-2*dir}" cy="${y+3}" rx="5.5" ry="3.6" fill="${t.mid}" opacity=".8" transform="rotate(${(i%2?-24:24)*dir} ${x+dx-2*dir} ${y+3})"/>`;}
 s+=lock(x,y0+n*15-4,16,10,4*dir,2*dir,t.dark);
 return s;};
const curlLocks=(t,sideLen=30)=>{let s='';
 s+=locks(t,[[-42,-36,42,18,16,9,'dark'],[42,-36,42,18,-16,-9,'dark'],
  [-30,-56,40,19,34,11,'base'],[30,-56,40,19,-34,-11,'base'],
  [-10,-66,38,20,14,11,'base'],[12,-64,36,19,-18,-11,'base'],
  [-47,-16,sideLen,16,10,7,'dark'],[47,-16,sideLen,16,-10,-7,'dark'],
  [-24,-62,28,14,28,9,'mid',.9],[20,-64,27,14,-26,-9,'mid',.9],[0,-68,25,14,4,9,'light',.85]]);
 return s;};

Object.assign(HAIR,{
 // Golu — curly V4: topi-dome nahi; bade overlapping curl-locks har disha me,
 // nukile hook tips, fringe latki hui laton me gap ke saath, side locks kaan tak.
 afro:(p,c)=>{const t=T2(c);let inner='',extra='';
  // peeche gehri parat: side + upar ke bade locks
  inner+=locks(t,[[-44,-40,46,19,14,9,'dark'],[44,-40,46,19,-14,-9,'dark'],
   [-34,-58,42,20,34,11,'base'],[34,-58,42,20,-34,-11,'base'],
   [-14,-68,40,21,16,12,'base'],[14,-68,40,21,-16,-12,'base'],[0,-72,42,22,2,13,'base']]);
  // beech ki parat: swirl direction alag-alag, har lock nukila hook tip
  inner+=locks(t,[[-40,-34,38,18,22,10,'base'],[40,-34,38,18,-22,-10,'base'],
   [-26,-52,38,19,40,12,'base'],[26,-52,38,19,-40,-12,'base'],
   [-8,-62,36,19,18,12,'base'],[10,-60,34,18,-24,-12,'base'],
   [-46,-18,34,16,10,8,'dark'],[46,-18,34,16,-10,-8,'dark']]);
  // upar highlight locks (halki parat, volume)
  inner+=locks(t,[[-20,-66,30,15,30,10,'mid',.95],[16,-68,28,14,-28,-10,'mid',.9],
   [-38,-46,28,14,36,9,'base',.9],[38,-46,28,14,-36,-9,'base',.9],[0,-70,26,14,6,9,'light',.9]]);
  // fringe: latki curl-latein, lambai alag, beech me maathe ki skin gap
  extra+=locks(t,[[-42,-32,26,16,16,8,'dark'],[-27,-36,30,17,8,9,'base'],
   [-11,-38,27,16,-4,-8,'base'],[4,-38,31,17,-10,-9,'base'],
   [19,-36,27,16,-16,-8,'base'],[33,-33,29,16,-22,-8,'dark'],[45,-28,24,15,-18,-7,'base']]);
  extra+=locks(t,[[-20,-40,20,12,14,7,'mid',.9],[12,-41,19,12,-14,-7,'mid',.9]]);
  // upar ki curl-latein mass ke upar overlapping (clip ke bahar) — dome patch nahi
  extra+=locks(t,[[-36,-62,34,17,38,11,'base'],[36,-62,34,17,-38,-11,'base'],
   [-16,-74,34,18,18,12,'base'],[16,-74,34,18,-18,-12,'base'],[0,-78,32,18,0,12,'base'],
   [-44,-44,32,16,26,10,'base'],[44,-44,32,16,-26,-10,'base']]);
  return mass(p,c,'M -55 4 Q -62 -26 -50 -44 Q -58 -64 -38 -72 Q -34 -88 -14 -86 Q 0 -94 16 -87 Q 36 -90 42 -74 Q 59 -66 52 -46 Q 62 -26 55 4 Q 44 -16 28 -24 Q 0 -32 -28 -24 Q -45 -16 -55 4 Z',inner,extra);},
 // Zara — lambe wavy: gradient mass, side me bade wavy lock ribbons shadow/
 // highlight ke saath, upar parting se sweep, strands clip ke andar.
 wavyLong:(p,c)=>{const t=T2(c);let inner='';
  [-1,1].forEach(s=>{
   // bade side lock ribbons (peeche gehra, aage halka)
   inner+=rib(`M ${s*38} -44 Q ${s*62} -30 ${s*60} 18 Q ${s*64} 62 ${s*50} 100 L ${s*44} 84 Q ${s*52} 40 ${s*46} -6 Q ${s*42} -30 ${s*38} -44 Z`,t.dark,.75);
   inner+=rib(`M ${s*43} -36 Q ${s*56} -18 ${s*53} 26 Q ${s*56} 66 ${s*45} 96 L ${s*41} 80 Q ${s*47} 34 ${s*43} -8 Q ${s*41} -26 ${s*43} -36 Z`,t.mid,.8);
   inner+=rib(`M ${s*47} -28 Q ${s*54} 4 ${s*51} 40 Q ${s*53} 70 ${s*46} 90 L ${s*44} 76 Q ${s*48} 36 ${s*46} 0 Q ${s*45} -18 ${s*47} -28 Z`,t.light,.55);
   // bareek leher strands
   for(let i=0;i<10;i++){const x=s*(42+i*1.9),y=-38+((i*11)%26);
    inner+=fine(`M ${x} ${y} C ${x+s*6} ${y+36} ${x-s*5} ${y+70} ${x+s*2.5} ${y+104+((i*13)%22)}`,
     i%3?t.light:t.deep,.72,i%3?.34:.28);}
  });
  // upar sweep locks parting se dono taraf
  inner+=locks(t,[[-4,-64,52,17,64,10,'mid',.55],[4,-64,52,17,-64,-10,'mid',.55],
   [-10,-58,44,15,84,9,'dark',.5],[10,-58,44,15,-84,-9,'dark',.5]]);
  inner+=fine('M -34 -62 Q -14 -72 4 -66 M 34 -62 Q 14 -72 -4 -66',t.hi,1.5,.5);
  inner+=fine('M 0 -70 Q -1 -56 0 -44',t.deep,1.7,.65);
  return mass(p,c,'M -52 102 L -49 82 L -57 62 Q -65 8 -57 -34 Q -61 -61 -34 -71 Q 0 -83 34 -71 Q 61 -61 57 -34 Q 65 8 57 62 L 49 82 L 52 102 L 45 103 L 39 87 Q 46 18 41 -9 Q 35 -34 11 -40 Q -14 -44 -31 -28 Q -43 -14 -41 16 Q -39 52 -45 87 L -39 103 Z',inner);},
 // Arjun — hero quiff V4: crown-zigzag cap nahi; bade locks upar-peeche sweep,
 // saamne ek bada swoop lock maathe par diagonal, nukile tips, side tapered.
 quiff:(p,c)=>{const t=T2(c);let inner='',extra='';
  // peeche gehri parat upar ki taraf
  inner+=locks(t,[[-38,-24,58,20,138,-12,'dark'],[-18,-30,66,22,152,-10,'dark'],
   [4,-32,68,23,166,8,'dark'],[26,-28,60,20,-178,11,'dark'],[42,-20,48,17,-158,10,'dark']]);
  // beech ki parat sweep locks
  inner+=locks(t,[[-30,-28,56,20,146,-11,'base'],[-8,-34,64,22,160,-6,'mid'],
   [14,-32,62,21,-186,9,'base'],[34,-24,50,18,-166,10,'mid']]);
  // upar highlight locks
  inner+=locks(t,[[-16,-36,50,16,156,-9,'light',.9],[8,-38,52,16,-192,7,'light',.85],
   [28,-30,42,14,-172,8,'light',.7]]);
  // side tapered locks neeche
  inner+=locks(t,[[-47,-30,44,15,8,4,'dark'],[47,-30,44,15,-8,-4,'dark'],
   [-45,-18,34,12,6,3,'base'],[45,-18,34,12,-6,-3,'base']]);
  // saamne bada swoop: maathe par diagonal lat, nukila tip dahine
  extra+=locks(t,[[-42,-44,76,19,-72,-12,'mid'],[-40,-50,66,15,-76,-10,'base'],
   [-32,-54,52,12,-80,-8,'light',.9]]);
  extra+=locks(t,[[-47,-6,22,8,6,2,'dark'],[47,-6,22,8,-6,-2,'dark']]);
  return mass(p,c,'M -51 14 Q -57 -28 -42 -52 Q -26 -80 10 -86 Q 42 -88 52 -60 Q 56 -28 50 14 Q 42 -16 24 -27 Q -6 -38 -32 -31 Q -46 -24 -51 14 Z',inner,extra);},
 // Papa — side part V4: helmet dome + comb lines nahi; parting se bade sweep
 // locks dahine taraf overlapping, fringe swoop diagonal, side locks natural.
 sidePart:(p,c)=>{const t=T2(c);let inner='',extra='';
  // parting (baayein) se sweep hoti gehri parat
  inner+=locks(t,[[-34,-52,74,19,-74,-10,'dark'],[-36,-42,78,20,-78,-9,'dark'],
   [-34,-32,72,18,-82,-8,'dark']]);
  // beech ki parat
  inner+=locks(t,[[-30,-56,68,18,-70,-9,'base'],[-32,-45,72,19,-76,-8,'mid'],
   [-30,-35,66,17,-80,-7,'base']]);
  // upar highlight sweep
  inner+=locks(t,[[-26,-58,56,14,-66,-8,'light',.95],[-28,-48,58,13,-72,-7,'light',.8],[-24,-38,52,12,-76,-6,'dark',.85]]);
  // baayein chhoti latein parting ke neeche, dahine side locks
  inner+=locks(t,[[-46,-34,42,15,10,4,'dark'],[-44,-20,34,12,8,3,'base'],
   [46,-34,44,15,-10,-4,'dark'],[44,-20,34,12,-8,-3,'base']]);
  // fringe swoop: maathe par halki diagonal lat
  extra+=locks(t,[[-38,-34,66,17,-80,-9,'mid'],[-36,-40,58,13,-84,-7,'light',.8]]);
  extra+=locks(t,[[-47,-6,22,8,6,2,'dark'],[47,-6,22,8,-6,-2,'dark']]);
  // upar sweep latein mass ke upar — helmet smooth nahi, band dikhe
  extra+=locks(t,[[-32,-62,74,17,-66,-9,'light'],[-34,-52,78,18,-73,-8,'dark'],
   [-34,-42,74,16,-79,-7,'mid'],[-28,-68,60,13,-60,-7,'light']]);
  // parting skin line
  return mass(p,c,'M -51 14 Q -56 -30 -42 -52 Q -24 -70 8 -71 Q 38 -70 48 -50 Q 55 -28 51 14 Q 43 -15 26 -25 Q -4 -36 -30 -29 Q -45 -22 -51 14 Z',inner,extra);},
 // Tinku — mohawk: jagged crest mass gradient, andar vertical lock ribbons,
 // strands clip ke andar, shaved side halki stubble dots.
 mohawk:(p,c)=>{const t=T2(c);
  const crest='M -18 -28 Q -21 -58 -15 -78 L -9 -66 L -5 -92 L 0 -72 L 5 -96 L 9 -70 L 15 -86 Q 21 -58 18 -28 Q 0 -37 -18 -28 Z';
  let inner='';
  inner+=rib('M -13 -34 Q -15 -66 -8 -84 Q -4 -60 -5 -36 Z',t.dark,.8);
  inner+=rib('M 13 -34 Q 15 -64 9 -82 Q 5 -58 6 -36 Z',t.dark,.8);
  inner+=rib('M -4 -38 Q -3 -72 2 -90 Q 5 -64 4 -38 Z',t.light,.65);
  inner+=rib('M -1 -40 Q 0 -68 3 -84 Q 4 -60 3 -40 Z',t.hi,.5);
  for(let i=0;i<13;i++){const x=-13+i*2.2;
   inner+=fine(`M ${x} -36 C ${x+jit(i)*4} -58 ${x+jit(i*3)*5} -76 ${x+jit(i*5)*6} ${-88-((i*9)%10)}`,
    i%3?t.light:t.deep,.72,i%3?.36:.3);}
  let side='';
  [-1,1].forEach(sd=>{for(let i=0;i<30;i++){const a=i/29,x=sd*(33+a*17),y=-38+Math.sin(a*Math.PI*.6)*36+jit(i*7)*3;
    side+=`<circle cx="${x}" cy="${y}" r="1.05" fill="${t.dark}" opacity=".3"/>`;}
   side+=lock(sd*47,-10,18,6.5,sd*5,sd*1,t.dark);});
  return G(p,hairDefs(p,c)+`<clipPath id="${p}-hclip"><path d="${crest}"/></clipPath>`+
   `<path d="${crest}" fill="url(#${p}-hg)"/><path d="${crest}" fill="url(#${p}-hs)"/>`+
   `<g clip-path="url(#${p}-hclip)">${inner}</g>`+side);},
});

// ---- FINAL V3: baaki saare hair styles approved lock technique par ----
Object.assign(HAIR,{
 bowlCut:(p,c)=>{const t=T2(c);return mass(p,c,
  'M -55 26 Q -64 -40 -27 -61 Q 0 -76 27 -61 Q 64 -40 55 26 Q 47 32 43 14 L 41 -14 Q 0 -25 -41 -14 L -43 14 Q -47 32 -55 26 Z',
  fan(t,-58,54,20)+sideL(t,40,-24,16),
  fringeL(t,-26,[22,26,23,27,24,21],[-38,-23,-8,8,23,38],17));},
 crop:(p,c)=>{const t=T2(c);return mass(p,c,
  'M -51 12 Q -58 -32 -34 -52 Q -8 -70 22 -64 Q 50 -56 52 -24 Q 53 -4 50 12 Q 43 -17 24 -27 Q -4 -37 -30 -29 Q -46 -21 -51 12 Z',
  fan(t,-56,50,19)+sideL(t,34,-22,14),
  fringeL(t,-37,[18,22,19,23,18],[-36,-18,0,18,36],16)+
  locks(t,[[-47,-4,20,8,6,2,'dark'],[47,-4,20,8,-6,-2,'dark']]));},
 buzz:(p,c)=>{const t=T2(c);let inner=fan(t,-50,42,17);
  for(let i=0;i<34;i++){const x=-43+i*2.6,y=-46+Math.abs(x)*.3;
   inner+=fine(`M ${x} ${y} l ${x*.05} -5`,i%2?t.light:t.deep,.95,.55);}
  return mass(p,c,'M -50 2 Q -55 -34 -30 -49 Q 0 -60 30 -49 Q 55 -34 50 2 Q 43 -22 22 -30 Q 0 -36 -22 -30 Q -43 -22 -50 2 Z',
  inner,fringeL(t,-34,[11,14,12,15,12,10],[-38,-23,-8,8,23,38],14));},
 flatTop:(p,c)=>{const t=T2(c);let inner='';
  [-40,-28,-16,-4,8,20,32,42].forEach((x,i)=>{
   inner+=lock(x,-24,44,15,180+x*.45,-x*.16,t[i%2?'dark':'base']);
   inner+=lock(x-3,-26,36,9,180+x*.4,-x*.14,t.mid,.75);});
  inner+=rib('M -42 -62 Q 0 -70 42 -62 L 42 -54 Q 0 -62 -42 -54 Z',t.light,.55);
  return mass(p,c,'M -48 10 L -47 -48 Q -46 -66 -30 -67 L 30 -67 Q 46 -66 47 -48 L 48 10 Q 42 -19 20 -27 Q 0 -33 -20 -27 Q -42 -19 -48 10 Z',
  inner,fringeL(t,-35,[12,15,13,16,13,11],[-38,-23,-8,8,23,38],15)+sideL(t,30,-18,13));},
 undercut:(p,c)=>{const t=T2(c);let inner=backFan(t,-30,58,19);
  inner+=locks(t,[[-30,-44,64,17,-62,-9,'mid',.9],[-28,-52,56,13,-58,-8,'light',.85]]);
  let extra=locks(t,[[-38,-44,56,14,-80,-9,'mid'],[-36,-51,47,11,-82,-7,'light',.9]]);
  [-1,1].forEach(sd=>{for(let i=0;i<26;i++){const a=i/25,x=sd*(36+a*14),y=-34+Math.sin(a*Math.PI*.62)*34+jit(i*7)*3;
    extra+=`<circle cx="${x}" cy="${y}" r="1.05" fill="${t.dark}" opacity=".32"/>`;}
   extra+=lock(sd*47,-8,19,7,sd*5,sd*1,t.dark);});
  return mass(p,c,'M -50 8 Q -56 -36 -34 -56 Q -6 -74 28 -64 Q 52 -54 51 -22 Q 51 -4 49 8 Q 42 -20 22 -30 Q -8 -40 -32 -31 Q -46 -22 -50 8 Z',inner,extra);},
 slickBack:(p,c)=>{const t=T2(c);let inner=backFan(t,-28,56,19);
  inner+=locks(t,[[-34,-40,58,15,128,-9,'mid',.85],[34,-40,58,15,232,9,'mid',.85],
   [-16,-46,52,13,158,-7,'light',.8],[16,-46,52,13,202,7,'light',.8]]);
  return mass(p,c,'M -51 14 Q -57 -36 -30 -56 Q 2 -72 34 -57 Q 56 -42 50 14 Q 45 -18 28 -29 Q -2 -40 -28 -32 Q -46 -24 -51 14 Z',
  inner,sideL(t,34,-20,14));},
 sideSwept:(p,c)=>{const t=T2(c);let inner='';
  inner+=locks(t,[[-36,-50,76,19,-72,-10,'dark'],[-34,-40,78,20,-78,-9,'dark'],
   [-30,-54,68,17,-66,-9,'base'],[-32,-44,70,18,-74,-8,'mid'],
   [-24,-57,54,13,-60,-7,'light',.9],[-46,-32,42,15,10,4,'dark'],[46,-32,44,15,-10,-4,'dark']]);
  return mass(p,c,'M -52 20 Q -61 -34 -27 -56 Q 12 -74 40 -50 Q 58 -31 50 18 Q 47 -15 29 -27 Q 0 -40 -28 -29 Q -47 -19 -52 20 Z',
  inner,locks(t,[[-42,-40,64,15,-84,-9,'mid'],[-40,-47,54,11,-86,-7,'light',.85],
   [-47,-4,21,8,6,2,'dark'],[47,-4,21,8,-6,-2,'dark']]));},
 curtain:(p,c)=>{const t=T2(c);let inner=fan(t,-58,58,19);
  inner+=locks(t,[[-6,-58,54,16,58,10,'mid',.9],[6,-58,54,16,-58,-10,'mid',.9],
   [-12,-50,46,13,74,9,'dark',.8],[12,-50,46,13,-74,-9,'dark',.8]]);
  inner+=fine('M 0 -68 Q 0 -54 0 -42',t.deep,1.7,.65);
  return mass(p,c,'M -53 28 Q -62 -32 -30 -56 Q 0 -72 30 -56 Q 62 -32 53 28 Q 45 34 41 16 Q 45 -20 26 -32 Q 12 -40 3 -28 L 0 -43 L -3 -28 Q -12 -40 -26 -32 Q -45 -20 -41 16 Q -45 34 -53 28 Z',
  inner,locks(t,[[-30,-36,38,15,30,8,'base'],[30,-36,38,15,-30,-8,'base'],
   [-16,-40,32,13,18,7,'mid',.9],[16,-40,32,13,-18,-7,'mid',.9]])+sideL(t,40,-16,14));},
 mullet:(p,c)=>{const t=T2(c);let inner=fan(t,-56,54,19)+sideL(t,66,-24,17);
  inner+=locks(t,[[-50,-6,58,14,8,5,'dark'],[50,-6,58,14,-8,-5,'dark']]);
  return mass(p,c,'M -54 48 Q -62 -28 -30 -54 Q 0 -70 30 -54 Q 62 -28 54 48 Q 46 54 42 30 Q 45 -12 35 -25 Q 12 -39 -14 -33 Q -39 -27 -43 8 Q -45 32 -54 48 Z',
  inner,fringeL(t,-31,[21,26,23,27,22],[-36,-18,0,18,36],16));},
 shaggy:(p,c)=>{const t=T2(c);let inner=fan(t,-54,56,19)+sideL(t,52,-22,16);
  let extra=fringeL(t,-28,[28,35,30,37,31,27],[-42,-26,-9,9,26,42],16);
  extra+=locks(t,[[-34,-58,36,15,42,10,'base'],[34,-58,36,15,-42,-10,'base'],
   [-14,-66,34,15,20,10,'mid'],[14,-66,34,15,-20,-10,'mid'],[0,-70,32,15,2,10,'base'],
   [-48,-30,38,15,22,8,'dark'],[48,-30,38,15,-22,-8,'dark']]);
  return mass(p,c,'M -55 38 Q -63 6 -54 -16 Q -61 -40 -41 -50 Q -43 -70 -24 -58 Q -17 -78 -3 -61 Q 7 -80 15 -57 Q 33 -74 37 -50 Q 57 -55 49 -31 Q 61 -11 51 9 Q 59 30 45 38 Q 44 -6 28 -21 Q 0 -35 -28 -21 Q -44 -6 -45 38 Z',inner,extra);},
 tufts:(p,c)=>{const t=T2(c);let inner=fan(t,-50,44,18);
  let extra=locks(t,[[-22,-52,42,16,34,11,'dark'],[-6,-58,48,17,12,12,'base'],
   [10,-58,46,16,-14,-12,'base'],[24,-50,38,15,-36,-10,'dark'],
   [-14,-62,34,12,24,9,'mid',.9],[4,-66,36,12,-4,-9,'light',.9]]);
  extra+=fringeL(t,-28,[17,21,18,22,18],[-36,-18,0,18,36],15);
  return mass(p,c,'M -51 10 Q -57 -28 -34 -46 Q 0 -60 34 -46 Q 57 -28 51 10 Q 44 -17 24 -26 Q 0 -33 -24 -26 Q -44 -17 -51 10 Z',inner,extra);},
 asymBob:(p,c)=>{const t=T2(c);let inner=fan(t,-58,60,20)+longInner(t,52,4);
  return mass(p,c,'M -56 56 Q -69 -30 -30 -58 Q 4 -77 34 -56 Q 64 -35 56 24 Q 48 31 42 13 Q 47 -16 35 -29 Q 8 -45 -20 -35 Q -43 -25 -43 20 Q -43 46 -48 58 Q -52 62 -56 56 Z',
  inner,locks(t,[[-40,-42,62,14,-82,-9,'mid'],[-38,-49,52,11,-85,-7,'light',.85]])+sideL(t,58,-18,16));},
 centreLong:(p,c)=>{const t=T2(c);let inner=longInner(t,96,2.5);
  inner+=fine('M 0 -72 Q -1 -54 0 -38',t.deep,1.8,.7);
  return mass(p,c,'M -56 100 L -48 84 L -57 64 Q -66 6 -57 -34 Q -60 -60 -33 -71 Q 0 -83 33 -71 Q 60 -60 57 -34 Q 66 6 57 64 L 48 84 L 56 100 L 44 102 L 38 86 Q 45 16 41 -10 Q 34 -33 9 -38 L 0 -22 L -9 -38 Q -34 -33 -41 -10 Q -45 16 -38 86 L -44 102 Z',inner);},
 topKnot:(p,c)=>{const t=T2(c);
  return G(p,bunV3(p,c,0,-76,17,15)+
  mass(p,c,'M -51 12 Q -57 -36 -28 -55 Q 0 -69 28 -55 Q 57 -36 51 12 Q 44 -20 22 -30 Q 0 -36 -22 -30 Q -44 -20 -51 12 Z',
   backFan(t,-28,48,18)).slice(G(p,'').length-4,-4)+sideL(t,32,-18,13));},
 twinBraids:(p,c)=>{const t=T2(c);
  return G(p,mass(p,c,'M -51 26 Q -63 -28 -30 -56 Q 0 -74 30 -56 Q 63 -28 51 26 Q 46 -8 40 -20 Q 20 -39 0 -34 Q -20 -39 -40 -20 Q -46 -8 -51 26 Z',
   fan(t,-58,54,19)+fine('M 0 -68 Q 0 -52 0 -38',t.deep,1.7,.65)).slice(G(p,'').length-4,-4)+
  braidV3(t,-48,24,4,-1)+braidV3(t,48,24,4,1)+
  `<circle cx="-48" cy="96" r="5.6" fill="${c.accent}"/><circle cx="48" cy="96" r="5.6" fill="${c.accent}"/>`);},
 braid:(p,c)=>{const t=T2(c);
  return G(p,mass(p,c,'M -51 26 Q -63 -28 -30 -56 Q 0 -74 30 -56 Q 63 -28 51 26 Q 46 -7 40 -19 Q 20 -38 0 -33 Q -20 -38 -40 -19 Q -46 -7 -51 26 Z',
   fan(t,-58,54,19)+locks(t,[[8,-60,52,15,-58,-9,'mid',.85],[18,-52,46,13,-72,-8,'dark',.8]])).slice(G(p,'').length-4,-4)+
  braidV3(t,48,24,5,1)+`<circle cx="49" cy="108" r="6" fill="${c.accent}"/>`+sideL(t,36,-14,13));},
 curlyBob:(p,c)=>{const t=T2(c);let inner=curlLocks(t,58);
  inner+=locks(t,[[-49,4,36,16,9,6,'dark'],[49,4,36,16,-9,-6,'dark'],
   [-46,24,34,14,7,5,'base'],[46,24,34,14,-7,-5,'base']]);
  let extra=fringeL(t,-30,[23,28,25,29,24],[-38,-19,0,19,38],16);
  extra+=locks(t,[[-36,-60,34,17,38,11,'base'],[36,-60,34,17,-38,-11,'base'],
   [-15,-72,33,17,18,11,'base'],[15,-72,33,17,-18,-11,'base'],[0,-75,30,17,0,11,'base']]);
  return mass(p,c,'M -56 44 Q -66 10 -54 -22 Q -62 -52 -38 -64 Q -30 -82 -8 -76 Q 4 -86 20 -76 Q 42 -80 47 -58 Q 63 -44 54 -18 Q 64 16 50 44 Q 42 20 34 -2 Q 20 -26 -2 -28 Q -26 -28 -38 -4 Q -46 20 -56 44 Z',inner,extra);},
 curly:(p,c)=>{const t=T2(c);let inner=curlLocks(t,40);
  let extra=fringeL(t,-29,[22,27,24,28,23],[-38,-19,0,19,38],16);
  extra+=locks(t,[[-37,-58,33,16,38,10,'base'],[37,-58,33,16,-38,-10,'base'],
   [-15,-70,32,16,18,10,'base'],[15,-70,32,16,-18,-10,'base'],[0,-73,29,16,0,10,'base'],
   [-49,-24,32,15,24,9,'dark'],[49,-24,32,15,-24,-9,'dark']]);
  return mass(p,c,'M -55 18 Q -64 -14 -52 -38 Q -59 -62 -37 -70 Q -29 -86 -8 -79 Q 4 -89 19 -79 Q 40 -82 45 -61 Q 60 -48 52 -24 Q 60 2 48 18 Q 41 -8 28 -20 Q 0 -30 -28 -20 Q -44 -8 -55 18 Z',inner,extra);},
 bob:(p,c)=>{const t=T2(c);let inner=fan(t,-58,58,20)+longInner(t,42,3.5);
  return mass(p,c,'M -56 46 Q -68 -30 -30 -58 Q 0 -76 30 -58 Q 68 -30 56 46 Q 47 53 41 37 Q 47 -2 40 -18 Q 22 -37 0 -34 Q -22 -37 -40 -18 Q -47 -2 -41 37 Q -47 53 -56 46 Z',
  inner,sideL(t,52,-16,16));},
 fringeBob:(p,c)=>{const t=T2(c);let inner=fan(t,-58,56,20)+longInner(t,40,3);
  return mass(p,c,'M -56 42 Q -68 -32 -30 -60 Q 0 -77 30 -60 Q 68 -32 56 42 Q 46 49 41 34 Q 46 -3 40 -19 L -40 -19 Q -46 -3 -41 34 Q -46 49 -56 42 Z',
  inner,fringeL(t,-25,[21,25,22,26,22,20],[-39,-24,-8,8,24,39],16)+sideL(t,48,-14,15));},
 halfUp:(p,c)=>{const t=T2(c);
  return G(p,bunV3(p,c,0,-72,23,16)+
  mass(p,c,'M -55 62 Q -70 -22 -32 -56 Q 0 -74 32 -56 Q 70 -22 55 62 Q 46 69 39 54 Q 48 8 43 -12 Q 35 -32 12 -37 Q -15 -41 -35 -25 Q -46 -9 -43 20 Q -41 44 -47 56 Q -52 66 -55 62 Z',
   longInner(t,58,5)+backFan(t,-30,44,16)).slice(G(p,'').length-4,-4)+
  `<circle cx="0" cy="-57" r="6.2" fill="${c.accent}"/>`);},
 greyBun:(p,c)=>{const t=T2(c);
  return G(p,bunV3(p,c,0,-68,26,19)+
  mass(p,c,'M -51 34 Q -65 -24 -32 -58 Q 0 -76 32 -58 Q 65 -24 51 34 Q 46 16 44 0 Q 45 -32 0 -41 Q -45 -32 -44 0 Q -46 16 -51 34 Z',
   backFan(t,-30,50,18)+sideL(t,44,-16,15)).slice(G(p,'').length-4,-4));},
 bun:(p,c)=>{const t=T2(c);
  return G(p,bunV3(p,c,0,-69,24,18)+
  mass(p,c,'M -52 36 Q -64 -25 -32 -57 Q 0 -75 32 -57 Q 64 -25 52 36 Q 47 17 44 1 Q 45 -31 0 -40 Q -45 -31 -44 1 Q -47 17 -52 36 Z',
   backFan(t,-30,50,18)+sideL(t,46,-16,15)).slice(G(p,'').length-4,-4));},
 bunSide:(p,c)=>{const t=T2(c);
  return G(p,bunV3(p,c,48,-46,19,18)+
  mass(p,c,'M -53 44 Q -65 -26 -32 -56 Q 0 -74 32 -56 Q 60 -41 54 12 Q 47 -16 35 -27 Q 12 -41 -16 -35 Q -41 -27 -45 10 Q -47 32 -53 44 Z',
   fan(t,-58,56,19)+locks(t,[[10,-60,52,15,-56,-9,'mid',.85],[22,-52,44,13,-70,-8,'dark',.8]])+sideL(t,50,-14,15)).slice(G(p,'').length-4,-4)+
  `<circle cx="40" cy="-31" r="5.2" fill="${c.accent}"/>`);},
 ponyHigh:(p,c)=>{const t=T2(c);let tail='';
  tail+=locks(t,[[26,-62,104,23,-14,-8,'dark'],[36,-64,102,20,-20,-8,'base'],
   [45,-60,94,17,-26,-7,'base'],[32,-66,92,14,-17,-6,'mid',.92],[42,-64,84,11,-23,-6,'light',.85]]);
  return G(p,tail+
  mass(p,c,'M -51 24 Q -61 -30 -30 -56 Q 0 -74 30 -56 Q 58 -39 51 18 Q 44 -14 34 -25 Q 14 -41 -16 -35 Q -41 -27 -47 6 Q -49 19 -51 24 Z',
   backFan(t,-30,50,18)).slice(G(p,'').length-4,-4)+
  `<circle cx="16" cy="-64" r="7" fill="${c.accent}"/>`+sideL(t,34,-14,13));},
 hime:(p,c)=>{const t=T2(c);let inner=longInner(t,84,1.2);
  inner+=locks(t,[[-48,-34,104,17,4,2,'dark'],[48,-34,104,17,-4,-2,'dark'],
   [-44,-30,96,13,3,2,'mid',.85],[44,-30,96,13,-3,-2,'mid',.85]]);
  return mass(p,c,'M -57 88 L -59 -28 Q -57 -61 -28 -70 Q 0 -79 28 -70 Q 57 -61 59 -28 L 57 88 L 41 88 L 43 -13 L -43 -13 L -41 88 Z',
  inner,fringeL(t,-22,[20,22,21,22,20],[-34,-17,0,17,34],17));},
 dreadShort:(p,c)=>{const t=T2(c);
  const dread=(x,y,len,ang,k)=>{let s=lock(x,y,len,13,ang,4,t[k]);
   [.3,.55,.8].forEach(f=>{s+=`<ellipse cx="${x}" cy="${y+len*f}" rx="6.4" ry="3.4" fill="${t.mid}" opacity=".45" transform="rotate(${ang} ${x} ${y+len*f})"/>`;});
   return s;};
  let inner=fan(t,-54,52,19);
  let extra=dread(-48,-22,62,10,'dark')+dread(48,-22,62,-10,'dark')+
   dread(-38,-30,54,16,'base')+dread(38,-30,54,-16,'base')+
   dread(-24,-40,42,24,'dark')+dread(24,-40,42,-24,'dark')+
   dread(-8,-46,38,8,'base')+dread(9,-46,38,-8,'base');
  extra+=fringeL(t,-37,[18,21,19,22,18],[-34,-17,0,17,34],14);
  return mass(p,c,'M -53 32 Q -60 -32 -30 -54 Q 0 -70 30 -54 Q 60 -32 53 32 Q 45 37 42 18 Q 44 -18 30 -30 Q 0 -42 -30 -30 Q -44 -18 -42 18 Q -45 37 -53 32 Z',inner,extra);},
 baldSides:(p,c)=>{const t=T2(c);let s='';
  [-1,1].forEach(sd=>{
   s+=locks(t,[[sd*46,-36,56,12,sd*9,sd*5,'base'],[sd*49,-28,48,10,sd*13,sd*5,'dark'],
    [sd*43,-30,46,11,sd*6,sd*4,'mid',.9],[sd*47,-14,36,10,sd*8,sd*4,'base']]);
   for(let i=0;i<7;i++){s+=fine(`M ${sd*(40+i*1.7)} ${-38+i*3} Q ${sd*51} ${-12+i*4} ${sd*46} ${14+i*3}`,i%2?t.light:t.dark,.85,.5);}
  });
  s+=rib('M -30 -48 Q 0 -60 30 -48 Q 0 -54 -30 -48 Z',hsl(c.skin,.06),.55);
  return G(p,s);},
 bald:(p,c)=>{const t=T2(c);let s='';
  s+=rib('M -34 -42 Q -6 -58 28 -48 Q -4 -50 -34 -42 Z',hsl(c.skin,.08),.6);
  [-1,1].forEach(sd=>{
   s+=locks(t,[[sd*47,-24,34,11,sd*8,sd*4,'dark'],[sd*45,-16,26,8,sd*6,sd*3,'base']]);
  });
  return G(p,s);},
});

// ---- IDENTITY: har character ki apni aankh/naak (Larry/Karry ki badi gol aankh
// + rosy gaal wala pattern yahan bilkul nahi). Pupil group id zaroor rakho —
// rig look/blink isi se chalata hai, isliye 110 expressions sab par chalte hain.
const EYE=(p,side,inner)=>`<g id="${p}-eye-${side}">${inner}</g>`;
const PUP=(p,side,inner)=>`<g id="${p}-pupil-${side}">${inner}</g>`;
const EYES={
 dot:(p,side,c,ip)=>EYE(p,side,PUP(p,side,`<circle r="${ip.er||3.4}" fill="${ip.iris||'#241a12'}"/><circle cx="1.1" cy="-1.2" r="1" fill="#fff"/>`)),
 bead:(p,side,c,ip)=>EYE(p,side,`<circle r="${(ip.er||4.8)+1.6}" fill="#fff"/>`+PUP(p,side,`<circle r="${ip.er||4.8}" fill="${ip.iris||'#3a2415'}"/><circle r="2.1" cy=".5" fill="#17110c"/><circle cx="-1.6" cy="-1.8" r="1.4" fill="#fff"/>`)),
 almond:(p,side,c,ip)=>{const sg=side==='L'?-1:1,w=ip.ew||10.5,h=ip.eh||6.2;return EYE(p,side,`<path d="M ${-w} 0 Q ${-w*.35} ${-h} ${w*.55} ${-h*.82} Q ${w} ${-h*.3} ${w} 0 Q ${w*.4} ${h*.9} ${-w*.4} ${h*.85} Q ${-w} ${h*.35} ${-w} 0 Z" fill="#fff"/>`+PUP(p,side,`<circle r="${ip.er||4.4}" cy=".4" fill="${ip.iris||'#3a2415'}"/><circle r="2" cy=".8" fill="#17110c"/><circle cx="-1.5" cy="-1.6" r="1.3" fill="#fff"/>`));},
 almondSoft:(p,side,c,ip)=>{const w=ip.ew||9.6,h=ip.eh||5.6;return EYE(p,side,`<path d="M ${-w} .6 Q ${-w*.4} ${-h} ${w*.5} ${-h*.8} Q ${w} ${-h*.2} ${w} .6 Q ${w*.35} ${h} ${-w*.45} ${h*.9} Q ${-w} ${h*.4} ${-w} .6 Z" fill="#fff"/>`+PUP(p,side,`<circle r="${ip.er||4.1}" cy=".5" fill="${ip.iris||'#4a2c17'}"/><circle r="1.9" cy=".9" fill="#17110c"/><circle cx="-1.4" cy="-1.4" r="1.2" fill="#fff"/>`));},
 sleepy:(p,side,c,ip)=>EYE(p,side,`<ellipse rx="${ip.ew||8.6}" ry="${ip.eh||5.4}" fill="#fff"/>`+PUP(p,side,`<circle r="${ip.er||4}" cy="2.2" fill="${ip.iris||'#33241a'}"/><circle r="1.8" cy="2.6" fill="#17110c"/><circle cx="-1.3" cy=".6" r="1.1" fill="#fff"/>`)+`<path d="M ${-(ip.ew||8.6)-.6} -1.8 Q 0 ${-(ip.eh||5.4)-2.6} ${(ip.ew||8.6)+.6} -1.8 L ${(ip.ew||8.6)+.6} -${(ip.eh||5.4)+4} L ${-(ip.ew||8.6)-.6} -${(ip.eh||5.4)+4} Z" fill="${c.skin}"/>`),
 narrow:(p,side,c,ip)=>EYE(p,side,`<ellipse rx="${ip.ew||9.8}" ry="${ip.eh||3.9}" fill="#fff"/>`+PUP(p,side,`<circle r="${ip.er||3.5}" cy=".3" fill="${ip.iris||'#241a12'}"/><circle r="1.6" cy=".6" fill="#100b07"/><circle cx="-1.1" cy="-1.1" r=".95" fill="#fff"/>`)),
 tallOval:(p,side,c,ip)=>EYE(p,side,`<ellipse rx="${ip.ew||5.6}" ry="${ip.eh||9}" fill="#fff"/>`+PUP(p,side,`<ellipse rx="${ip.er||3.5}" ry="${(ip.er||3.5)+1.5}" cy=".6" fill="${ip.iris||'#3a2415'}"/><ellipse rx="1.7" ry="2.6" cy="1" fill="#17110c"/><circle cx="-1.3" cy="-2.4" r="1.2" fill="#fff"/>`)),
 roundSmall:(p,side,c,ip)=>EYE(p,side,`<circle r="${ip.ew||6.4}" fill="#fff"/>`+PUP(p,side,`<circle r="${ip.er||3.9}" cy=".4" fill="${ip.iris||'#4a2c17'}"/><circle r="1.8" cy=".8" fill="#17110c"/><circle cx="-1.4" cy="-1.5" r="1.15" fill="#fff"/>`)),
 droopy:(p,side,c,ip)=>{const sg=side==='L'?-1:1,w=ip.ew||9.8,h=ip.eh||5.8;return EYE(p,side,`<path d="M ${-w} ${sg>0?2.6:-1} Q 0 ${-h-1} ${w} ${sg>0?-1:2.6} Q ${w*.5} ${h} 0 ${h*.9} Q ${-w*.6} ${h*.8} ${-w} ${sg>0?2.6:-1} Z" fill="#fff"/>`+PUP(p,side,`<circle r="${ip.er||4}" cy="1" fill="${ip.iris||'#3a2a1a'}"/><circle r="1.8" cy="1.4" fill="#17110c"/><circle cx="-1.3" cy="-.4" r="1.05" fill="#fff"/>`));},
 sharp:(p,side,c,ip)=>{const sg=side==='L'?-1:1,w=ip.ew||10.8,h=ip.eh||5.4;return EYE(p,side,`<path d="M ${-w} ${sg>0?-2.4:2} Q ${-w*.2} ${-h} ${w} ${sg>0?1.8:-2.6} Q ${w*.3} ${h*.9} ${-w*.5} ${h*.75} Q ${-w} ${h*.2} ${-w} ${sg>0?-2.4:2} Z" fill="#fff"/>`+PUP(p,side,`<circle r="${ip.er||3.9}" cy=".2" fill="${ip.iris||'#241a12'}"/><circle r="1.8" cy=".5" fill="#100b07"/><circle cx="-1.2" cy="-1.3" r="1" fill="#fff"/>`));},
 lashy:(p,side,c,ip)=>{const sg=side==='L'?-1:1,w=ip.ew||10,h=ip.eh||6.6;return EYE(p,side,`<path d="M ${-w} .4 Q ${-w*.4} ${-h} ${w*.55} ${-h*.85} Q ${w} ${-h*.25} ${w} .4 Q ${w*.35} ${h} ${-w*.45} ${h*.9} Q ${-w} ${h*.35} ${-w} .4 Z" fill="#fff"/>`+PUP(p,side,`<circle r="${ip.er||4.5}" cy=".4" fill="${ip.iris||'#3a1f14'}"/><circle r="2" cy=".8" fill="#17110c"/><circle cx="-1.5" cy="-1.5" r="1.25" fill="#fff"/>`));},
 monoLid:(p,side,c,ip)=>EYE(p,side,`<path d="M ${-(ip.ew||8.8)} -2.2 H ${ip.ew||8.8} Q ${(ip.ew||8.8)-1} ${ip.eh||5.2} 0 ${ip.eh||5.2} Q ${-(ip.ew||8.8)+1} ${ip.eh||5.2} ${-(ip.ew||8.8)} -2.2 Z" fill="#fff"/>`+PUP(p,side,`<circle r="${ip.er||3.8}" cy="1.2" fill="${ip.iris||'#2a1c12'}"/><circle r="1.7" cy="1.5" fill="#100b07"/><circle cx="-1.2" cy="-.2" r="1" fill="#fff"/>`)+`<path d="M ${-(ip.ew||8.8)} -2.2 H ${ip.ew||8.8} Q ${(ip.ew||8.8)-2} -7.4 0 -7.8 Q ${-(ip.ew||8.8)+2} -7.4 ${-(ip.ew||8.8)} -2.2 Z" fill="${shade(c.skin,.93)}"/>`),
 deepSet:(p,side,c,ip)=>EYE(p,side,`<path d="M -10.6 -7.6 Q 0 -12.4 10.6 -7.6 Q 8 -3.4 0 -3.8 Q -8 -3.4 -10.6 -7.6 Z" fill="${shade(c.skin,.86)}"/><ellipse rx="${ip.ew||7.6}" ry="${ip.eh||4.8}" cy="1.4" fill="#fff"/>`+PUP(p,side,`<circle r="${ip.er||3.7}" cy="1.8" fill="${ip.iris||'#2c1e12'}"/><circle r="1.7" cy="2.1" fill="#100b07"/><circle cx="-1.2" cy=".2" r="1" fill="#fff"/>`)),
 crescent:(p,side,c,ip)=>EYE(p,side,PUP(p,side,`<circle r=".1" fill="none"/>`)+`<path d="M -8.6 2.6 Q 0 -6.8 8.6 2.6" stroke="#241a12" stroke-width="3.4" fill="none" stroke-linecap="round"/>`),
 winkRest:(p,side,c,ip)=>side==='R'?EYES.crescent(p,side,c,ip):EYES.bead(p,side,c,ip),
};
const NOSES={
 button:(c,ip)=>`<circle cx="0" cy="13" r="${ip.noseR||3.1}" fill="${shade(c.skin,.88)}"/><circle cx="-1" cy="11.8" r="1" fill="${shade(c.skin,1.06)}"/>`,
 dotPair:(c,ip)=>`<ellipse cx="0" cy="10" rx="4.6" ry="7" fill="${shade(c.skin,.95)}"/><circle cx="-3.2" cy="14.4" r="1.6" fill="${shade(c.skin,.7)}" opacity=".8"/><circle cx="3.2" cy="14.4" r="1.6" fill="${shade(c.skin,.7)}" opacity=".8"/>`,
 hook:(c,ip)=>`<path d="M 1.6 -5 Q 6.4 3 3.4 10.6 Q 6.8 13.6 4.6 16.8 Q 0 19.6 -4.4 16.6 Q -6.6 13.4 -3.2 11 Q .6 8.4 .8 1 Q .9 -3 1.6 -5 Z" fill="${shade(c.skin,.93)}"/><circle cx="-2.8" cy="15.2" r="1.4" fill="${shade(c.skin,.7)}" opacity=".8"/><circle cx="3.2" cy="15.4" r="1.4" fill="${shade(c.skin,.7)}" opacity=".8"/>`,
 longBridge:(c,ip)=>`<path d="M -3.4 -8 L -4.8 10 Q -5 15.6 0 16.4 Q 5 15.6 4.8 10 L 3.4 -8 Q 0 -9.6 -3.4 -8 Z" fill="${shade(c.skin,.94)}"/><circle cx="-3" cy="14.8" r="1.35" fill="${shade(c.skin,.7)}" opacity=".8"/><circle cx="3" cy="14.8" r="1.35" fill="${shade(c.skin,.7)}" opacity=".8"/>`,
 wide:(c,ip)=>`<path d="M -7.4 15.2 Q -8.2 9.4 -4.2 8.8 Q 0 11.2 4.2 8.8 Q 8.2 9.4 7.4 15.2 Q 3.6 18.2 0 17 Q -3.6 18.2 -7.4 15.2 Z" fill="${shade(c.skin,.95)}"/><circle cx="-4.2" cy="14.4" r="1.7" fill="${shade(c.skin,.72)}" opacity=".8"/><circle cx="4.2" cy="14.4" r="1.7" fill="${shade(c.skin,.72)}" opacity=".8"/>`,
 pointed:(c,ip)=>`<path d="M 0 -4 L 6.4 13.4 Q 0 17.4 -6.4 13.4 Z" fill="${shade(c.skin,.92)}"/><circle cx="-3.2" cy="14.2" r="1.3" fill="${shade(c.skin,.7)}" opacity=".8"/><circle cx="3.2" cy="14.2" r="1.3" fill="${shade(c.skin,.7)}" opacity=".8"/>`,
 roundBall:(c,ip)=>`<circle cx="0" cy="11.6" r="${ip.noseR||5.6}" fill="${shade(c.skin,.9)}"/><circle cx="-1.8" cy="9.6" r="1.7" fill="${shade(c.skin,1.07)}"/>`,
 flatLine:(c,ip)=>`<ellipse cx="0" cy="13.6" rx="6" ry="3.6" fill="${shade(c.skin,.93)}"/><circle cx="-3.2" cy="14.6" r="1.4" fill="${shade(c.skin,.7)}" opacity=".8"/><circle cx="3.2" cy="14.6" r="1.4" fill="${shade(c.skin,.7)}" opacity=".8"/>`,
 upturned:(c,ip)=>`<path d="M -2.8 1 Q -6.4 8 -3.4 13.4 Q 1 17.2 6.2 13.8 Q 7.6 10.4 4.4 8.6 Q .4 6.8 -.6 1.6 Q -1.8 .4 -2.8 1 Z" fill="${shade(c.skin,.93)}"/><circle cx="-2.4" cy="13.6" r="1.4" fill="${shade(c.skin,.7)}" opacity=".8"/><circle cx="3.6" cy="13.2" r="1.4" fill="${shade(c.skin,.7)}" opacity=".8"/>`,
 crooked:(c,ip)=>`<path d="M 2.8 -6 Q 6.4 0 3.8 6.4 Q 8 11 4.4 15.6 Q -1 18.8 -5.8 15.2 Q -7.2 11.6 -3.6 9.4 Q .4 6.8 -.6 .6 Q -.6 -4.6 2.8 -6 Z" fill="${shade(c.skin,.93)}"/><circle cx="-3.4" cy="14.6" r="1.4" fill="${shade(c.skin,.7)}" opacity=".8"/><circle cx="2.8" cy="15" r="1.4" fill="${shade(c.skin,.7)}" opacity=".8"/>`,
 tinyCurve:(c,ip)=>`<ellipse cx="1.4" cy="11.4" rx="3.6" ry="5" fill="${shade(c.skin,.95)}"/><circle cx="2.6" cy="14.2" r="1.2" fill="${shade(c.skin,.72)}" opacity=".75"/>`,
 snub:(c,ip)=>`<path d="M -5.4 9.4 Q 0 6.8 5.4 9.4 L 4.2 15.6 Q 0 17.8 -4.2 15.6 Z" fill="${shade(c.skin,.95)}"/><circle cx="-2.8" cy="14.4" r="1.45" fill="${shade(c.skin,.7)}" opacity=".8"/><circle cx="2.8" cy="14.4" r="1.45" fill="${shade(c.skin,.7)}" opacity=".8"/>`,
 aquiline:(c,ip)=>`<path d="M -3 -8 Q 3.8 -1 5 8.4 Q 5.8 14.6 0 16.6 Q -5.4 15.8 -6 11.2 Q -5.4 2 -3 -8 Z" fill="${shade(c.skin,.93)}"/><circle cx="-3" cy="14.6" r="1.4" fill="${shade(c.skin,.7)}" opacity=".8"/><circle cx="3" cy="14.8" r="1.4" fill="${shade(c.skin,.7)}" opacity=".8"/>`,
 freckleNose:(c,ip)=>`<ellipse cx="0" cy="13" rx="6.4" ry="4" fill="${shade(c.skin,.94)}"/><circle cx="-3.6" cy="14" r="1.4" fill="${shade(c.skin,.7)}" opacity=".8"/><circle cx="3.6" cy="14" r="1.4" fill="${shade(c.skin,.7)}" opacity=".8"/>`,
};

// ---- Face extras (head space, eyes y~2, mouth y~30) ----
const EXTRA={
 freckles:(c)=>'',
 moleR:(c)=>`<circle cx="26" cy="24" r="2.8" fill="#3a2415"/>`,
 moleL:(c)=>`<circle cx="-27" cy="22" r="2.8" fill="#3a2415"/>`,
 bindi:(c,col)=>`<circle cx="0" cy="-13" r="4.4" fill="${col||'#c0392b'}"/>`,
 bindiSmall:(c,col)=>`<circle cx="0" cy="-13" r="3" fill="${col||'#c0392b'}"/>`,
 earrings:(c,col,ip={})=>`<circle cx="${-(ip.earX||48)}" cy="16" r="4.6" fill="${col||'#f2b33d'}"/><circle cx="${ip.earX||48}" cy="16" r="4.6" fill="${col||'#f2b33d'}"/>`,
 jhumka:(c,col,ip={})=>{const x=ip.earX||48;return `<circle cx="${-x}" cy="13" r="4" fill="${col||'#f2b33d'}"/><path d="M ${-x-7} 27 Q ${-x} 14 ${-x+7} 27 Q ${-x} 35 ${-x-7} 27 Z" fill="${col||'#f2b33d'}"/><circle cx="${x}" cy="13" r="4" fill="${col||'#f2b33d'}"/><path d="M ${x-7} 27 Q ${x} 14 ${x+7} 27 Q ${x} 35 ${x-7} 27 Z" fill="${col||'#f2b33d'}"/>`;},
 buckTeeth:(c,col,ip={})=>'', // muh par white patch nahi — user order 2026-12-28
 gapTeeth:(c,col,ip={})=>'', // muh par white patch nahi — user order 2026-12-28
 scar:(c)=>`<path d="M 29 -19 Q 35 -4 40 8 Q 37 10 34.6 7 Q 30 -6 26.8 -17 Q 27.6 -20 29 -19 Z" fill="${shade(c.skin,.82)}" opacity=".8"/>`,
 blush:(c)=>`<ellipse cx="-33" cy="20" rx="9" ry="6" fill="#f28bb4" opacity=".65"/><ellipse cx="33" cy="20" rx="9" ry="6" fill="#f28bb4" opacity=".65"/>`,
 glassesSq:(c,col,ip={})=>{const x=ip.eyeX||20,y=(ip.eyeY||2)-1,w=Math.max(15,x-4);return `<g fill="#ffffff" fill-opacity=".14" stroke="${col||'#2a2f38'}" stroke-width="3.4"><rect x="${-x-w}" y="${y-14}" width="${2*w}" height="28" rx="8"/><rect x="${x-w}" y="${y-14}" width="${2*w}" height="28" rx="8"/></g><path d="M ${-x+w} ${y-5} Q 0 ${y-10} ${x-w} ${y-5} M ${-x-w} ${y-7} L ${-(ip.earX||50)} ${y-10} M ${x+w} ${y-7} L ${ip.earX||50} ${y-10}" stroke="${col||'#2a2f38'}" stroke-width="3.4" fill="none" stroke-linecap="round"/>`;},
 noseRing:(c,col)=>`<circle cx="-9" cy="17" r="4.6" fill="none" stroke="${col||'#f2b33d'}" stroke-width="2.2"/>`,
 dimples:(c,col,ip={})=>{const x=13*(ip.mouthWidth||1.35)+4,y=(ip.mouthY||30)-1;return `<ellipse cx="${-x}" cy="${y}" rx="2.6" ry="3.6" fill="${shade(c.skin,.9)}" opacity=".7"/><ellipse cx="${x}" cy="${y}" rx="2.6" ry="3.6" fill="${shade(c.skin,.9)}" opacity=".7"/>`;},
 sindoor:(c)=>`<path d="M -3 -44 Q 0 -32 3 -44 L 2 -30 Q 0 -26 -2 -30 Z" fill="#c0392b"/>`,
 earBig:(c,col,ip={})=>{const x=ip.earX||50;return `<ellipse cx="${-x}" cy="4" rx="8" ry="12" fill="${c.skin}"/><ellipse cx="${x}" cy="4" rx="8" ry="12" fill="${c.skin}"/><ellipse cx="${-x}" cy="4" rx="3.6" ry="6.4" fill="${shade(c.skin,.9)}"/><ellipse cx="${x}" cy="4" rx="3.6" ry="6.4" fill="${shade(c.skin,.9)}"/>`;},
 earPointy:(c,col,ip={})=>{const x=ip.earX||50;return `<path d="M ${-x+4} -6 Q ${-x-9} -12 ${-x-6} 2 Q ${-x-4} 13 ${-x+4} 13 Z M ${x-4} -6 Q ${x+9} -12 ${x+6} 2 Q ${x+4} 13 ${x-4} 13 Z" fill="${c.skin}"/><path d="M ${-x+2} -3 Q ${-x-4} 3 ${-x+1} 10 Q ${-x+4} 3 ${-x+2} -3 Z M ${x-2} -3 Q ${x+4} 3 ${x-1} 10 Q ${x-4} 3 ${x-2} -3 Z" fill="${shade(c.skin,.9)}"/>`;},
 earRound:(c,col,ip={})=>{const x=ip.earX||50;return `<circle cx="${-x}" cy="4" r="8.6" fill="${c.skin}"/><circle cx="${x}" cy="4" r="8.6" fill="${c.skin}"/><circle cx="${-x}" cy="4" r="3.8" fill="${shade(c.skin,.88)}"/><circle cx="${x}" cy="4" r="3.8" fill="${shade(c.skin,.88)}"/>`;},
 earLong:(c,col,ip={})=>{const x=ip.earX||50;return `<ellipse cx="${-x}" cy="8" rx="6" ry="15" fill="${c.skin}"/><ellipse cx="${x}" cy="8" rx="6" ry="15" fill="${c.skin}"/><ellipse cx="${-x}" cy="8" rx="2.8" ry="8.6" fill="${shade(c.skin,.9)}"/><ellipse cx="${x}" cy="8" rx="2.8" ry="8.6" fill="${shade(c.skin,.9)}"/>`;},
 earSmall:(c,col,ip={})=>{const x=ip.earX||50;return `<ellipse cx="${-x}" cy="3" rx="4.2" ry="6.4" fill="${c.skin}"/><ellipse cx="${x}" cy="3" rx="4.2" ry="6.4" fill="${c.skin}"/>`;},
 chinDimple:(c,col,ip={})=>`<ellipse cx="0" cy="${(ip.chinY||54)-7}" rx="3.4" ry="2.2" fill="${shade(c.skin,.9)}" opacity=".7"/>`,
 jawLine:(c,col,ip={})=>'',
 foreheadLines:(c,col,ip={})=>'',
 crowFeet:(c,col,ip={})=>'',
 cheekLines:(c,col,ip={})=>'',
 underEye:(c,col,ip={})=>{const x=ip.eyeX||20,y=(ip.eyeY||2)+11;return `<ellipse cx="${-x}" cy="${y}" rx="7.6" ry="3" fill="${shade(c.skin,.92)}" opacity=".65"/><ellipse cx="${x}" cy="${y}" rx="7.6" ry="3" fill="${shade(c.skin,.92)}" opacity=".65"/>`;},

};

// ---- Accessories append (torso space) ----
const ACC={
 dupatta:(col)=>`<path d="M -30 -96 Q -6 -70 30 -30 L 30 -2 Q -2 -44 -30 -66 Z" fill="${col}" opacity=".94"/><path d="M -30 -66 Q -2 -44 30 -2" stroke="${shade(col,.7)}" stroke-width="3.4" fill="none"/><path d="M -28 -88 Q -4 -62 28 -24" stroke="#f2b33d" stroke-width="2.6" fill="none"/>`,
 gamchha:(col)=>`<path d="M -29 -100 Q 0 -86 29 -100 L 30 -84 Q 0 -70 -30 -84 Z" fill="${col}"/><path d="M -24 -86 L -18 -24 L -6 -24 L -11 -84 Z M 24 -86 L 18 -24 L 6 -24 L 11 -84 Z" fill="${col}"/><path d="M -21 -60 L -9 -60 M 21 -60 L 9 -60 M -20 -40 L -8 -40 M 20 -40 L 8 -40" stroke="#ffffff" stroke-width="2.2" opacity=".75"/>`,
 goldChain:(col)=>`<path d="M -17 -102 Q 0 -46 17 -102" fill="none" stroke="${col||'#f2b33d'}" stroke-width="5"/><circle cx="0" cy="-52" r="6.5" fill="${col||'#f2b33d'}" stroke-width="1.6"/>`,
 mangalsutra:()=>`<path d="M -18 -98 Q 0 -66 18 -98" fill="none" stroke="#2a2f38" stroke-width="3.6" stroke-dasharray="4 3"/><circle cx="-4" cy="-72" r="4.6" fill="#f2b33d"/><circle cx="4" cy="-72" r="4.6" fill="#f2b33d"/>`,
 pocketSquare:(col)=>`<path d="M 14 -72 l 6 -8 5 8 5 -6 v 10 h -16 Z" fill="${col||'#ffffff'}"/>`,
};

const FACE={
 round:{halfWidth:53,crownHeight:52,chinLength:50,widestY:-4,foreheadSquareness:.06,jawSquareness:-.06,foreheadWidth:1.03,chinWidth:.94},
 chubby:{halfWidth:55,crownHeight:50,chinLength:48,widestY:0,foreheadSquareness:.08,jawSquareness:-.08,foreheadWidth:1.02,chinWidth:.9},
 long:{halfWidth:46,crownHeight:57,chinLength:62,widestY:-6,foreheadSquareness:.02,jawSquareness:.02,foreheadWidth:.98,chinWidth:.96},
 square:{halfWidth:52,crownHeight:53,chinLength:56,widestY:-6,foreheadSquareness:.16,jawSquareness:.16,foreheadWidth:1.08,chinWidth:1.1},
 heart:{halfWidth:51,crownHeight:55,chinLength:54,widestY:-10,foreheadSquareness:.04,jawSquareness:-.1,foreheadWidth:1.08,chinWidth:.86},
 oval:{halfWidth:49,crownHeight:56,chinLength:57,widestY:-8,foreheadSquareness:.05,jawSquareness:-.02,foreheadWidth:1.04,chinWidth:.98},
 wideRound:{halfWidth:57,crownHeight:48,chinLength:46,widestY:2,foreheadSquareness:.1,jawSquareness:-.12,foreheadWidth:1,chinWidth:.88},
 pear:{halfWidth:54,crownHeight:50,chinLength:54,widestY:6,foreheadSquareness:-.05,jawSquareness:.12,foreheadWidth:.92,chinWidth:1.08},
 diamond:{halfWidth:52,crownHeight:56,chinLength:58,widestY:-2,foreheadSquareness:-.12,jawSquareness:-.18,foreheadWidth:.94,chinWidth:.82},
 longNarrow:{halfWidth:43,crownHeight:58,chinLength:64,widestY:-4,foreheadSquareness:0,jawSquareness:.04,foreheadWidth:.96,chinWidth:.94},
 rectLong:{halfWidth:48,crownHeight:57,chinLength:62,widestY:-6,foreheadSquareness:.22,jawSquareness:.22,foreheadWidth:1.05,chinWidth:1.08},
 squareJaw:{halfWidth:54,crownHeight:52,chinLength:54,widestY:-4,foreheadSquareness:.14,jawSquareness:.3,foreheadWidth:1.02,chinWidth:1.18},
 pointChin:{halfWidth:50,crownHeight:55,chinLength:60,widestY:-10,foreheadSquareness:.02,jawSquareness:-.34,foreheadWidth:1.06,chinWidth:.72},
 egg:{halfWidth:52,crownHeight:58,chinLength:52,widestY:-12,foreheadSquareness:.06,jawSquareness:-.14,foreheadWidth:1.12,chinWidth:.9},
 chubbyLow:{halfWidth:58,crownHeight:47,chinLength:48,widestY:6,foreheadSquareness:.12,jawSquareness:-.1,foreheadWidth:1,chinWidth:.95},
 flatTopFace:{halfWidth:52,crownHeight:48,chinLength:56,widestY:-8,foreheadSquareness:.3,jawSquareness:.1,foreheadWidth:1.1,chinWidth:1},
 wideFore:{halfWidth:54,crownHeight:54,chinLength:56,widestY:-12,foreheadSquareness:.08,jawSquareness:-.26,foreheadWidth:1.14,chinWidth:.8},
 smallRound:{halfWidth:47,crownHeight:50,chinLength:48,widestY:-2,foreheadSquareness:.04,jawSquareness:-.06,foreheadWidth:1.02,chinWidth:.95},
 longOval:{halfWidth:46,crownHeight:60,chinLength:62,widestY:-8,foreheadSquareness:.02,jawSquareness:-.04,foreheadWidth:1,chinWidth:.96},
 broadCheek:{halfWidth:56,crownHeight:52,chinLength:52,widestY:0,foreheadSquareness:.04,jawSquareness:.02,foreheadWidth:1,chinWidth:1.02},
 trapezoid:{halfWidth:50,crownHeight:54,chinLength:58,widestY:-6,foreheadSquareness:-.08,jawSquareness:.28,foreheadWidth:.94,chinWidth:1.16},
 heartSoft:{halfWidth:51,crownHeight:56,chinLength:58,widestY:-10,foreheadSquareness:.04,jawSquareness:-.2,foreheadWidth:1.08,chinWidth:.85},

};
const SKIN={fair:'#f6d7b8',wheat:'#eec39a',medium:'#e2ac7c',brown:'#c98a5a',deep:'#a96b42'};

const SHOES={
 sneaker:(sole)=>(p,side,c,ankleY)=>`<g id="${p}-ban${side}"><path d="M -12.5 ${ankleY-7} h 25 v 10 q 0 8 -8 8 h -9 q -8 0 -8 -8 z" fill="${c.shoes}"/><path d="M -12.5 ${ankleY+4} q 12.5 3 25 0 v 3 q 0 4 -4 4 h -17 q -4 0 -4 -4 z" fill="${sole||c.accent}"/><path d="M -8 ${ankleY-2} h 16 M -8 ${ankleY+1.5} h 16" stroke="#9aa5b1" stroke-width="1.6" stroke-linecap="round"/></g>`,
 sandal:()=>(p,side,c,ankleY)=>`<g id="${p}-ban${side}"><path d="M -12 ${ankleY+4} q 12 4 24 0 v 4 q 0 5 -6 5 h -12 q -6 0 -6 -5 z" fill="${c.shoes}"/><path d="M -10 ${ankleY+4} L 0 ${ankleY-6} L 10 ${ankleY+4} M 0 ${ankleY-6} V ${ankleY+4}" stroke="${shade(c.shoes,.75)}" stroke-width="3.4" fill="none" stroke-linecap="round"/></g>`,
 jutti:()=>(p,side,c,ankleY)=>`<g id="${p}-ban${side}"><path d="M -12 ${ankleY+2} q 0 -9 10 -9 h 6 q 10 0 12 6 q 6 -4 7 1 q 1 8 -7 9 h -20 q -8 0 -8 -7 z" fill="${c.shoes}"/><path d="M -12 ${ankleY+7} q 14 3 28 0" stroke="#f2b33d" stroke-width="2.6" fill="none"/></g>`,
 formal:()=>(p,side,c,ankleY)=>`<g id="${p}-ban${side}"><path d="M -12 ${ankleY-6} q 0 -6 7 -6 h 5 q 9 0 12 6 q 2 4 1 9 v 3 q 0 5 -6 5 h -13 q -6 0 -6 -6 z" fill="${c.shoes}"/><path d="M -12 ${ankleY+7} q 12 3 25 0 v 2 q 0 4 -5 4 h -15 q -5 0 -5 -4 z" fill="${shade(c.shoes,.55)}"/><path d="M -9 ${ankleY-1} q 11 3 22 0" stroke="${shade(c.shoes,1.7)}" stroke-width="1.8" fill="none" opacity=".8"/></g>`,
 heel:()=>(p,side,c,ankleY)=>`<g id="${p}-ban${side}"><path d="M -11 ${ankleY-4} q 12 -4 23 4 v 5 q 0 4 -6 4 h -11 q -6 0 -6 -6 z" fill="${c.shoes}"/><path d="M -10 ${ankleY+8} h 6 l -1 7 h -5 z" fill="${shade(c.shoes,.7)}"/></g>`,
};

export default {
 make(base,kit,s){
  if(s.outfit==='plainCoat'&&s.clean==null) s={...s,clean:true};
  const def=profKit.make(base,kit,s);
  if(s.body==='child'){def.handSize=1.15;def.footSize=1.05;if(!s.props||s.props.torsoWidth==null)def.torsoWidth=1.14;}
  // body proportions
  if(s.body&&kit.bodies[s.body]) Object.assign(def,kit.bodies[s.body]);
  if(s.props) Object.assign(def,s.props);
  const ip=s.ip||{};
  if(ip.faceShape) def.faceShape=ip.faceShape;
  else if(s.face&&FACE[s.face]) def.faceShape=FACE[s.face];
  if(ip.brows||s.brows) def.brows=ip.brows||s.brows;
  // Identity layout: aankh/bhavein/naak/munh/gaal/kaan sab apni jagah —
  // Larry/Karry wala ek-pattern layout family me istemal nahi hota.
  const setNum=(key,val)=>{if(val!=null)def[key]=val;};
  setNum('eyeSize',ip.eyeSize!=null?ip.eyeSize:s.eyeSize);
  setNum('eyeSpacing',ip.eyeX!=null?ip.eyeX:s.eyeSpacing);
  setNum('eyeY',ip.eyeY); setNum('browSpacing',ip.browX); setNum('browY',ip.browY);
  setNum('mouthWidth',ip.mouthWidth!=null?ip.mouthWidth:s.mouthWidth);
  setNum('mouthY',ip.mouthY); setNum('lipWidth',ip.lipWidth);
  setNum('noseSize',ip.noseSize!=null?ip.noseSize:s.noseSize);
  setNum('noseOffsetY',ip.noseY);
  setNum('cheekX',ip.cheekX); setNum('cheekY',ip.cheekY);
  setNum('cheekRadius',ip.cheekR!=null?ip.cheekR:3.2);
  setNum('earX',ip.earX);
  def.extrasFollowEyes=false;
  if(ip.eye&&EYES[ip.eye]) def.eye=(p,side,c)=>EYES[ip.eye](p,side,c,ip);
  if(ip.nose&&NOSES[ip.nose]) def.nose=(c)=>NOSES[ip.nose](c,ip);
  // skin + hair colours
  const skin=SKIN[s.skin]||s.skin;
  if(skin){def.colors.skin=skin;def.colors.skinShadow=shade(skin,.84);def.colors.cheeks=ip.cheekColor||shade(skin,.965);}
  if(s.hairColor){def.colors.hair=s.hairColor;def.colors.hairHighlight=hsl(s.hairColor,.19,0,.55);if(!s.browColor)def.colors.brows=s.hairColor;}
  if(s.browColor) def.colors.brows=s.browColor;
  if(s.eyeColor) def.colors.iris=s.eyeColor;
  if(ip.iris) def.colors.iris=ip.iris;
  if(ip.lips) def.colors.lips=ip.lips;
  // Muh par white patch nahi (user 2026-12-28): daant wala safed band hata —
  // teeth rang munh ke andar ke gehre tone me, smile sirf honthon se dikhe.
  def.colors.teeth=shade(def.colors.lips||'#a84a3f',.55); def.colors.mouthInside=shade(def.colors.lips||'#a84a3f',.5);
  // hair style
  if(s.hairStyle){
    if(HAIR[s.hairStyle]) def.hair=HAIR[s.hairStyle];
    else if(kit.hair[s.hairStyle]) def.hair=kit.hair[s.hairStyle](s.hairOpts||{});
  }
  // Baal/topi face ki chaudi ke hisab se scale — narrow face par baal latke nahi,
  // wide face par baal andar ghuse nahi. Hat par purana -8 lift bhi isi me hai.
  const fsx=def.faceShape?def.faceShape.halfWidth/50:1;
  const fsy=def.faceShape?(def.faceShape.crownHeight+8)/62:1;
  if(Math.abs(fsx-1)>.015||Math.abs(fsy-1)>.015){
    const oh=def.hair; def.hair=(p,c)=>`<g transform="scale(${fsx.toFixed(3)} ${fsy.toFixed(3)})">${oh(p,c)}</g>`;
  }
  if(s.backHair) def.backHair=s.backHair;
  // face extras append (sunglasses slot prof-kit se pehle se hai)
  if(s.faceEx&&s.faceEx.length){
    const orig=def.faceExtras;
    def.faceExtras=(p,c)=>orig(p,c)+s.faceEx.map(e=>{const [k,col]=e.split(':');return (EXTRA[k]||(()=>''))(c,col,ip);}).join('');
  }
  // beard variants
  // dadhi/moonchh bhi baal jaisi natural texture — apne rang ke tone, gray nahi
  const beardTex=(col,paths)=>''; // face par marker line nahi — dadhi shape/tone se dikhti hai
  if(s.beardStyle==='goatee') def.beard=(p,c)=>{const col=s.beardColor||c.hair,t=T2({hair:col});
   let m=`<path d="M -14 32 Q -13 50 0 55 Q 13 50 14 32 Q 6 40 0 40 Q -6 40 -14 32 Z" fill="${t.dark}"/>`;[-1,1].forEach(sd=>{m+=lock(sd*1,15,28,7.5,-sd*80,sd*5,t.dark)+lock(sd*1,18,25,6.5,-sd*86,sd*5,t.base);});
   m+=locks(t,[[-10,33,19,8.5,14,3,'dark'],[10,33,20,9,-14,-3,'dark'],[-5,36,19,8.5,6,2,'base'],[5,36,19,8.5,-6,-2,'base'],[0,38,17,8.5,0,2,'mid']]);
   return m;};
  if(s.beardStyle==='fullBeard') def.beard=(p,c)=>{const col=s.beardColor||c.hair,t=T2({hair:col});
   let m=`<path d="M -42 0 Q -44 32 -27 47 Q -13 57 0 57 Q 13 57 27 47 Q 44 32 42 0 Q 36 17 24 21 Q 12 16 0 16 Q -12 16 -24 21 Q -36 17 -42 0 Z" fill="${t.dark}"/><path d="M -13 23 Q 0 19 13 23 Q 14 35 0 37 Q -14 35 -13 23 Z" fill="${c.skin}"/>`;const jaw=[[-40,0,38,13,16],[-36,12,36,13,12],[-28,23,31,12,8],[-17,30,26,11,4],[-6,34,22,10.5,1],[6,34,22,10.5,-1],[17,30,26,11,-4],[28,23,31,12,-8],[36,12,36,13,-12],[40,0,38,13,-16]];
   jaw.forEach(([x,y,len,wid,ang],i)=>{m+=lock(x,y,len,wid,ang,x*.14,t[i%2?'dark':'base']);});
   jaw.forEach(([x,y,len,wid,ang],i)=>{if(i%2)m+=lock(x,y+4,len*.78,wid*.66,ang,x*.12,t.mid,.85);});
   [-1,1].forEach(sd=>{m+=lock(sd*1,15,30,8,-sd*80,sd*5,t.dark)+lock(sd*1,18,27,7,-sd*86,sd*5,t.base);});
   return m;};
  if(s.beardStyle==='stubble') def.beard=(p,c)=>{const col=s.beardColor||c.hair;return `<path d="M -36 12 Q -33 42 -14 51 Q 0 55 14 51 Q 33 42 36 12 Q 29 38 12 44 Q 0 47 -12 44 Q -29 38 -36 12 Z" fill="${col}" opacity=".13"/>`;};
  if(s.beardStyle==='bigMoustache') def.beard=(p,c)=>{const col=s.beardColor||c.hair,t=T2({hair:col});
   // moonchh V4: har taraf overlapping sweep locks nukile droop tips ke saath,
   // solid bowtie/oval bilkul nahi; beech me halka gap, munh saaf dikhta hai
   let m='';
   [-1,1].forEach(sd=>{
    m+=lock(sd*1,12,36,10,-sd*78,sd*5,t.dark);
    m+=lock(sd*1,15,34,9,-sd*84,sd*6,t.base);
    m+=lock(sd*2,18,29,8,-sd*90,sd*6,t.mid,.95);
    m+=lock(sd*3,13.5,26,6,-sd*76,sd*4,t.light,.85);
   });
   return m;};
  if(def.beard&&(Math.abs(fsx-1)>.015)){const ob=def.beard;def.beard=(p,c)=>`<g transform="scale(${fsx.toFixed(3)} 1)">${ob(p,c)}</g>`;}
  if(s.hat){const oh=def.hat;def.hat=(p,c)=>`<g transform="translate(0,-8) scale(${fsx.toFixed(3)} ${fsy.toFixed(3)})">${oh(p,c)}</g>`;}
  // accessories append
  if(s.acc&&s.acc.length){
    const orig=def.accessories;
    def.accessories=(p,c)=>orig(p,c).replace(/<\/g>\s*$/,s.acc.map(a=>{const [k,col]=a.split(':');return (ACC[k]||(()=>''))(col);}).join('')+'</g>');
  }
  // shoes
  if(s.shoeStyle&&SHOES[s.shoeStyle]) def.shoes=SHOES[s.shoeStyle](s.soleColor);
  if(s.smile!=null||s.mouthOpen!=null) def.restPose={...def.restPose,smile:s.smile!=null?s.smile:def.restPose.smile,mouthOpen:s.mouthOpen!=null?s.mouthOpen:(def.restPose.mouthOpen||0.15)};
  return def;
 }
};

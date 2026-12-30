// Core: stage, sound, Morse sender, image pieces, navigation, transitions.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;
const ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function rng(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
const MORSE={};'A.- B-... C-.-. D-.. E. F..-. G--. H.... I.. J.--- K-.- L.-.. M-- N-. O--- P.--. Q--.- R.-. S... T- U..- V...- W.-- X-..- Y-.-- Z--..'.split(' ').forEach(s=>MORSE[s[0]]=s.slice(1));
const DEMORSE=Object.fromEntries(Object.entries(MORSE).map(([a,b])=>[b,a]));

/* ---------- sound ---------- */
let AC,toneGain,muted=false;
function wake(){
  if(!AC){try{AC=new AudioContext();const o=AC.createOscillator();toneGain=AC.createGain();toneGain.gain.value=0;o.frequency.value=610;o.connect(toneGain).connect(AC.destination);o.start()}catch(e){return}}
  if(AC.state==='suspended')AC.resume().catch(()=>{});
}
addEventListener('pointerdown',wake,true);addEventListener('keydown',wake,true);
function tone(on){if(AC)toneGain.gain.setTargetAtTime(on&&!muted?.16:0,AC.currentTime,.004)}
function noise(dur=.05,freq=1800,vol=.25,type='bandpass'){
  if(!AC||muted||AC.state!=='running')return;
  const n=AC.sampleRate*dur|0,b=AC.createBuffer(1,n,AC.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.4);
  const s=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;f.type=type;f.frequency.value=freq;g.gain.value=vol;s.connect(f).connect(g).connect(AC.destination);s.start();
}
const click=()=>noise(.035,2400,.5);

/* ---------- Morse sender: one message at a time ---------- */
let job=null;
function stopSend(){if(job){clearTimeout(job.t);tone(false);job.o.up?.();job.o.end?.();job=null}}
function send(word,o={}){
  stopSend();const u=o.unit||95,q=[];
  [...word].forEach((l,i)=>{if(i)q.push([0,2*u]);[...MORSE[l]].forEach((e,j,a)=>{q.push([1,e==='.'?u:3*u,e,l]);q.push([0,u,j===a.length-1?l:0])})});
  const me=job={o,t:0};let i=0;
  const step=()=>{if(job!==me)return;const s=q[i++];
    if(!s){job=null;o.end?.();o.done?.();return}
    if(s[0]){tone(true);click();o.down?.(s[2],s[3])}else{if(s[2]!==undefined){tone(false);o.up?.()}if(s[2])o.letter?.(s[2])}
    me.t=setTimeout(step,s[1])};
  step();
}
/* a strip that prints the marks and, under them, the letters */
function Strip(el){let g;return{clear(){el.innerHTML='';g=null},mark(e){if(!g){g=document.createElement('span');g.innerHTML='<b></b><em>&nbsp;</em>';el.append(g)}const i=document.createElement('i');i.className=e==='.'?'dot':'dash';g.firstChild.append(i)},letter(l){if(g)g.lastChild.textContent=l;g=null}}}
/* point at a person and they send a word */
function person(el,word,stripEl,o={}){
  const s=Strip(stripEl);el.tabIndex=0;el.setAttribute('role','button');el.setAttribute('aria-label',(o.label||'Send in Morse code')+': '+word);el.classList.add('hot');
  const go=()=>{s.clear();stripEl.classList.add('live');el.classList.add('sending');o.start?.();send(word,{unit:o.unit,down(e){s.mark(e);el.classList.add('down');o.down?.(e)},up(){el.classList.remove('down');o.up?.()},letter:l=>s.letter(l),end(){el.classList.remove('sending')},done:o.done})};
  el.addEventListener('pointerenter',go);el.addEventListener('click',go);el.addEventListener('focus',()=>el.matches(':focus-visible')&&go());
  el.addEventListener('pointerleave',()=>{if(el.classList.contains('sending'))stopSend()});
}

/* ---------- pictures cut into pieces. G = grid the coordinates were measured on ---------- */
function Pic(box,src,G,alt){
  const url='img/'+src,W=box.clientWidth,H=W*G[1]/G[0];box.classList.add('pic');box.style.height=H+'px';
  const base=new Image;base.src=url;base.alt=alt;base.className='base';box.prepend(base);
  const pc=(x,y)=>(x/G[0]*100).toFixed(2)+'% '+(y/G[1]*100).toFixed(2)+'%';
  const add=e=>{(box.$last||box).append(e);return e};
  return{W,H,k:W/G[0],
    piece(poly,origin,cls=''){const i=new Image;i.src=url;i.alt='';i.className='piece '+cls;i.style.clipPath='polygon('+poly.map(p=>pc(...p)).join()+')';i.style.transformOrigin=pc(...origin);return add(i)},
    patch(poly,dx,dy){const i=new Image;i.src=url;i.alt='';i.className='piece';i.style.clipPath='polygon('+poly.map(p=>pc(p[0]-dx,p[1]-dy)).join()+')';i.style.transform=`translate(${dx/G[0]*100}%,${dy/G[1]*100}%)`;return add(i)},
    fill(poly,color){const i=document.createElement('div');i.className='piece';i.style.background=color;i.style.clipPath='polygon('+poly.map(p=>pc(...p)).join()+')';return add(i)},
    wheel(cx,cy,rx,ry=rx){const k=W/G[0],d=document.createElement('div');d.className='wheel';Object.assign(d.style,{left:(cx-rx)*k+'px',top:(cy-ry)*k+'px',width:2*rx*k+'px',height:2*ry*k+'px',backgroundImage:`url(${url})`,backgroundSize:W+'px '+H+'px',backgroundPosition:`${-(cx-rx)*k}px ${-(cy-ry)*k}px`});const s=ry/rx;d.turn=a=>d.style.transform=`scaleY(${s}) rotate(${a}deg) scaleY(${1/s})`;return add(d)},
    svg(inner,cls=''){const d=document.createElementNS('http://www.w3.org/2000/svg','svg');d.setAttribute('viewBox',`0 0 ${G[0]} ${G[1]}`);d.setAttribute('class','piece '+cls);d.innerHTML=inner;return add(d)},
    hot(x,y,w,h){const d=document.createElement('div'),k=W/G[0];d.className='hit';Object.assign(d.style,{left:x*k+'px',top:y*k+'px',width:w*k+'px',height:h*k+'px'});box.append(d);return d}}
}
/* brush painter: fills a canvas with strokes that follow a colour field */
function paint(cv,color,angle,layers,seed=7){
  const c=cv.getContext('2d'),w=cv.width,h=cv.height,r=rng(seed);c.lineCap='round';
  for(const [size,count,len,alpha=.85] of layers)for(let i=0;i<count;i++){
    const x=r()*w,y=r()*h,a=angle(x/w,y/h)+(r()-.5)*.5,[R,G,B]=color(x/w,y/h),j=(r()-.5)*34,l=size*len*(.5+r());
    const dx=Math.cos(a)*l,dy=Math.sin(a)*l;
    c.strokeStyle=`rgba(${R+j|0},${G+j|0},${B+j*.8|0},${alpha})`;c.lineWidth=size*(.6+r()*.7);
    c.beginPath();c.moveTo(x-dx/2,y-dy/2);c.quadraticCurveTo(x+dy*.12,y-dx*.12,x+dx/2,y+dy/2);c.stroke();
    c.strokeStyle=`rgba(${R+j+26|0},${G+j+24|0},${B+j+18|0},.35)`;c.lineWidth=size*.14;c.beginPath();c.moveTo(x-dx/2,y-dy/2-size*.2);c.lineTo(x+dx/2,y+dy/2-size*.2);c.stroke();
  }
}
const blend=(a,b,t)=>{t=clamp(t);return[mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t)]};

/* ---------- transitions: cover(c,k) paints the covered part, k 0..1; out(c,k) paints what is still covered ---------- */
const TW=1920,TH=1080;
function drawMorse(c,word,x,y,u,color){c.fillStyle=color;for(const l of word){for(const e of MORSE[l]){const w=e==='.'?u:3*u;c.beginPath();c.roundRect(x,y,w,u,u/2);c.fill();x+=w+u}x+=2*u}return x}
const TR={
  hatch:{cover(c,k){ // the engraver's lines thicken until the plate is black
    c.fillStyle='#15120e';const n=60,s=TH/n;for(let i=0;i<=n;i++){const q=clamp(k*1.7-.7*Math.abs(i/n-.5)*2);c.beginPath();const t=q*s*.62;for(let x=0;x<=TW;x+=60)c.lineTo(x,i*s+Math.sin(x*.012+i)*5-t);for(let x=TW;x>=0;x-=60)c.lineTo(x,i*s+Math.sin(x*.012+i)*5+t);c.fill()}if(k>=1)c.fillRect(0,0,TW,TH)},
    out(c,k){strokes(c,1-k,true,['#15120e','#241c14','#33261a'])}},
  brush:{cover(c,k){strokes(c,k,false,['#5c1220','#74172a','#4a0e1a','#8a2434'])},out(c,k){strokes(c,k,true,['#5c1220','#74172a','#4a0e1a','#8a2434'])}},
  plot:{cover(c,k){plot(c,0,k*(TW+20))},out(c,k){plot(c,(1-k)*TW,TW)}},
  press:{cover(c,k){tiles(c,k)},out(c,k){tiles(c,k,1)}},
  dots:{cover(c,k){half(c,k,0)},out(c,k){half(c,k,1)}},
  ink:{cover(c,k){ink(c,k)},out(c,k){ink(c,k,1)}},
  rewind:{cover(c,k,x){tapes(c,k,0,x)},out(c,k,x){tapes(c,k,1,x)}},
  paper:{cover(c,k){c.save();c.translate(TW/2,TH/2);c.rotate((1-k)*Math.PI*4);const s=.04+k*k*1.5;c.scale(s,s);news(c);c.restore()},out(c,k){c.save();c.translate(0,(k-1)*TH*1.25);c.translate(TW/2,TH/2);c.rotate((1-k)*-.12);c.scale(1.54,1.54);news(c);c.restore()}},
  shards:{cover(c,k){shards(c,k,0)},out(c,k){shards(c,k,1)}},
  geo:{cover(c,k){geo(c,k)},out(c,k){geo(c,k,1)}},
  crt:{cover(c,k){const h=TH/2*k;c.fillStyle='#050805';c.fillRect(0,0,TW,h);c.fillRect(0,TH-h,TW,h);if(k<1){c.fillStyle='#dfffe6';c.fillRect(0,h-3,TW,3);c.fillRect(0,TH-h,TW,3)}else crtText(c,1)},out(c,k){const w=TW/2*k;c.fillStyle='#050805';c.fillRect(0,0,w,TH);c.fillRect(TW-w,0,w,TH);c.save();c.beginPath();c.rect(0,0,w,TH);c.rect(TW-w,0,w,TH);c.clip();crtText(c,k);c.restore()}},
  alert:{cover(c,k){ // a phone notification drops in and becomes the whole screen
    const a=clamp(k/.45),b=ease(clamp((k-.45)/.55)),w=mix(760,TW+80,b),h=mix(150,TH+80,b),y=mix(mix(-170,90,1-Math.pow(1-a,3)),-40,b);c.fillStyle='#2447F5';c.beginPath();c.roundRect((TW-w)/2,y,w,h,mix(40,0,b));c.fill();if(b<.5){c.globalAlpha=1-b*2;c.fillStyle='#fff';c.beginPath();c.roundRect(TW/2-345,y+35,80,80,20);c.fill();c.font='600 34px "Inter Tight",sans-serif';c.fillText('Breaking news',TW/2-235,y+68);c.font='28px "Inter Tight",sans-serif';c.fillText('The main fact comes first.',TW/2-235,y+108);c.globalAlpha=1}},
    out(c,k){c.fillStyle='#2447F5';c.beginPath();c.arc(TW/2,TH/2,k*1150,0,7);c.fill()}},
  cards:{cover(c,k){cards(c,k)},out(c,k){cards(c,k,1)}},
};
function strokes(c,k,rev,cols){const n=16,s=TH/n;c.lineCap='round';for(let i=0;i<=n;i++){const d=((i*7)%n)/n,q=clamp(k*1.7-d*.7);if(q<=0)continue;const L=i%2,x0=-160,x1=x0+(TW+320)*q,flip=x=>(L!==(rev?1:0)|0)?x:TW-x;for(let b=0;b<9;b++){c.strokeStyle=cols[(i+b)%cols.length];c.lineWidth=s*.34;const y=i*s+(b-4)*s*.16;c.beginPath();c.moveTo(flip(x0),y);c.quadraticCurveTo(flip((x0+x1)/2),y+Math.sin(i+b)*14,flip(x1-((b*53)%90)),y);c.stroke()}}if(k>=1){c.globalAlpha=.5;c.fillStyle=cols[0];c.fillRect(0,0,TW,TH);c.globalAlpha=1}}
function plot(c,a,b){if(b<=a)return;c.save();c.beginPath();c.rect(a,0,b-a,TH);c.clip();c.fillStyle='#EADFC2';c.fillRect(0,0,TW,TH);c.strokeStyle='#5a4a33';c.globalAlpha=.25;c.lineWidth=1;c.beginPath();for(let x=0;x<TW;x+=40){c.moveTo(x,0);c.lineTo(x,TH)}for(let y=0;y<TH;y+=40){c.moveTo(0,y);c.lineTo(TW,y)}c.stroke();c.globalAlpha=1;c.lineWidth=3;for(const r of[90,210,330]){c.beginPath();c.arc(960,540,r,0,7);c.stroke()}c.beginPath();c.moveTo(0,540);c.lineTo(TW,540);c.moveTo(960,0);c.lineTo(960,TH);c.stroke();c.restore();for(const x of[a,b])if(x>0&&x<TW){c.fillStyle='#2b2115';c.fillRect(x-3,0,6,TH)}}
const TI=(()=>{const r=rng(31),a=[];for(let y=0;y<5;y++)for(let x=0;x<9;x++)a.push([x,y,r(),'NEWSWIREMORSECODETELEGRAPH'[r()*26|0],r()]);return a})();
function tiles(c,k,out){const w=TW/9,h=TH/5;for(const[x,y,o,l,z]of TI){const q=clamp(k*1.5-o*.5);if(q<=0)continue;const s=out?q:mix(1.35,1,q);c.save();c.globalAlpha=clamp(q*3);c.translate(x*w+w/2,y*h+h/2);c.scale(s,s);c.fillStyle=z<.33?'#B3261E':z<.66?'#1d1a17':'#E9D9B0';c.fillRect(-w/2-1,-h/2-1,w+2,h+2);c.fillStyle=z<.66?'#F1E4C3':'#1d1a17';c.font='190px "Alfa Slab One",serif';c.textAlign='center';c.textBaseline='middle';c.fillText(l,0,14);c.restore()}}
const PC=['#1f4e8c','#f0a63a','#e2603b','#2f7f87','#f6d66b','#6a4c93'];
function half(c,k,out){const s=48;let i=0;for(let y=0;y<=TH/s+1;y++)for(let x=0;x<=TW/s+1;x++,i++){const d=out?1-x/(TW/s):x/(TW/s),q=clamp(k*1.8-d*.8);if(q>0){c.fillStyle=PC[(x*5+y*3+(x*y)%4)%6];c.beginPath();c.arc(x*s+(y%2)*s/2-s/2,y*s,q*s*.78,0,7);c.fill()}}}
const BL=(()=>{const r=rng(5),a=[];for(let i=0;i<46;i++)a.push([r()*TW,r()*TH,.25+r()*.75,r()]);return a})();
function ink(c,k,out){c.fillStyle='#0d0c0b';for(const[x,y,s,d]of BL){const q=clamp(k*1.5-d*.5);if(q<=0)continue;const R=q*q*s*620;c.beginPath();for(let a=0;a<6.3;a+=.2)c.lineTo(x+Math.cos(a)*R*(1+.09*Math.sin(a*7+x)),y+Math.sin(a)*R*(1+.09*Math.cos(a*5+y)));c.fill()}if(k>=1)c.fillRect(0,0,TW,TH)}
function tapes(c,k,out,x){const n=6,h=TH/n;for(let i=0;i<n;i++){const q=ease(clamp(k*1.4-(i%3)*.2)),L=i%2?-1:1,off=L*(1-q)*(TW+100)*(out?-1:1);c.save();c.translate(off,i*h);c.fillStyle=i%2?'#EFE3C4':'#E6D6B0';c.fillRect(0,0,TW,h+1);c.fillStyle='#00000018';c.fillRect(0,h-5,TW,5);drawMorse(c,'HAVASREUTERNEWS',40-i*130,h/2-14,28,'#2a2118');c.restore()}
  if(x&&k>.6){const t=out?1:clamp((k-.6)/.4),Y=Math.round(mix(x[0],x[1],out?1:t));c.globalAlpha=clamp((k-.6)*5);c.fillStyle='#8F1D1D';c.fillRect(TW/2-330,TH/2-150,660,300);c.fillStyle='#F6ECD2';c.font='700 230px "Playfair Display",serif';c.textAlign='center';c.textBaseline='middle';c.fillText(Y,TW/2,TH/2+8);c.globalAlpha=1}}
function news(c){c.fillStyle='#EDE4CC';c.fillRect(-700,-480,1400,960);c.fillStyle='#231d15';c.textAlign='center';c.textBaseline='middle';c.font='700 120px "Old Standard TT",serif';c.fillText('THE TELEGRAM',0,-385);c.fillRect(-660,-310,1320,4);c.fillRect(-660,-300,1320,2);c.font='700 62px "Old Standard TT",serif';c.fillText('NEWS BY WIRE, THE SAME DAY',0,-245);for(let q=0;q<5;q++)for(let y=0;y<34;y++){c.globalAlpha=.6;c.fillRect(-660+q*268,-190+y*19,y%9===8?130:240,5)}c.globalAlpha=1}
function shards(c,k,out){const cols=['#D7261E','#F2A71B','#111111','#F4EBD9','#1C5D99','#E8622A'],n=22;for(let i=0;i<n;i++){const q=clamp(k*1.6-((i*5)%n)/n*.6);if(q<=0)continue;const a=i/n*Math.PI*2,b=(i+1.35)/n*Math.PI*2,R=q*1500,ox=out?TW:0,oy=out?0:TH;const cx=mix(TW/2,ox,.25),cy=mix(TH/2,oy,.25);c.fillStyle=cols[i%6];c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);c.lineTo(cx+Math.cos(b)*R,cy+Math.sin(b)*R);c.fill()}}
function geo(c,k,out){const q=ease(k),S=[['#D62718',0],['#F3B61F',.12],['#1B4F9C',.24],['#EFE7D6',.36]];S.forEach(([f,d],i)=>{const t=clamp(q*1.36-d);if(t<=0)return;c.fillStyle=f;c.beginPath();if(i===0)c.arc(out?TW:0,out?0:TH,t*2300,0,7);else if(i===1)c.rect(out?0:TW-t*TW*1.05,0,t*TW*1.05,TH);else if(i===2){const s=t*3100;c.moveTo(TW/2-s,TH+10);c.lineTo(TW/2+s,TH+10);c.lineTo(TW/2,TH-s*1.1)}else c.arc(TW/2,TH/2,t*1700,0,7);c.fill()})}
function crtText(c,k){c.fillStyle='#4dff88';c.font='46px VT323,monospace';c.textAlign='left';['CONNECTING TO WIRE SERVICE ...','1861  PRESS','1970s TYPEWRITER','1980  TERMINAL','TODAY PHONE','READY_'].forEach((t,i)=>c.fillText(t,140,330+i*66))}
function cards(c,k,out){const n=20,r=rng(9);for(let i=0;i<n;i++){const x=(i%5)*430+100,y=(i/5|0)*300+90,a=(r()-.5)*.24,q=clamp(k*1.5-i/n*.5),yy=out?y+(1-q)*1500:y-(1-q)*1500;if(q<=0)continue;c.save();c.translate(x,yy);c.rotate(a);c.fillStyle=i%3?'#EFE6CF':'#E3D5B0';c.fillRect(-300,-215,600,430);c.fillStyle='#b8433a';c.fillRect(-300,-130,600,3);c.fillStyle='#8fa7b8';for(let j=0;j<6;j++)c.fillRect(-300,-80+j*46,600,2);c.restore()}}

/* ---------- navigation ---------- */
const SL=[];let cur=-1,busy=false,queued=null,stage,tc,tctx;
const slide=(id,o)=>SL.push({id,...o});
function fit(){const k=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`translate(${(innerWidth-1920*k)/2}px,${(innerHeight-1080*k)/2}px) scale(${k})`;stage.k=k}
function show(i){
  if(cur>=0){stopSend();const o=SL[cur];o.leave?.();o.el.classList.remove('on')}
  cur=i;const s=SL[i];s.el.classList.add('on');if(!s.made){s.made=true;s.init?.(s.el);try{XM[s.id]?.(s.el)}catch(e){console.error(e)}}s.enter?.(s.el);
  $('#pos').textContent=`${i+1} / ${SL.length}`;$('#notes div').textContent=NOTES[s.id]||'';document.body.style.background=s.bg;
  try{history.replaceState(null,'','#'+s.id)}catch(e){}
}
function go(i){
  i=clamp(i,0,SL.length-1);if(busy){queued=i;return}if(i===cur)return;
  if(RM||cur<0){show(i);return}
  const back=i<cur,def=SL[back?cur:i],T=TR[def.tr]||TR.hatch,x=def.years&&(back?[...def.years].reverse():def.years);busy=true;tc.style.display='block';stopSend();noise(.5,700,.12,'lowpass');
  const D=def.dur||760;let t0=performance.now(),half=0;
  const f=now=>{let k=clamp((now-t0)/D);tctx.clearRect(0,0,TW,TH);tctx.save();
    if(!half){T.cover(tctx,k,x);tctx.restore();if(k>=1){half=1;show(i);t0=now+120;requestAnimationFrame(f);return}}
    else{k=clamp((now-t0)/D);T.out(tctx,1-k,x);tctx.restore();if(k>=1){tc.style.display='none';busy=false;if(queued!==null&&queued!==cur){const q=queued;queued=null;go(q)}else queued=null;return}}
    requestAnimationFrame(f)};
  requestAnimationFrame(f);
}
const next=()=>go((queued??cur)+1),prev=()=>go((queued??cur)-1);
function boot(){
  stage=$('#stage');tc=$('#trans');tctx=tc.getContext('2d');SL.forEach(s=>{s.el=$('#s-'+s.id);const e=$('.era',s.el);if(e)e.innerHTML=`<b>${s.era[0]}</b><span>${s.era[1]}</span>`+(CITE[s.id]?`<cite>Source${CITE[s.id].includes(";")?"s":""}: ${CITE[s.id]}</cite>`:'')});
  fit();addEventListener('resize',fit);
  $('#next').onclick=next;$('#prev').onclick=prev;
  $('#snd').onclick=e=>{muted=!muted;tone(false);e.currentTarget.textContent=muted?'Sound off':'Sound on'};
  $('#sno').onclick=e=>{snowOn=!snowOn;document.body.classList.toggle('nosnow',!snowOn);e.currentTarget.textContent=snowOn?'Snow on':'Snow off'};
  $('#nt').onclick=()=>$('#notes').classList.toggle('open');
  $('#full').onclick=()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen())?.catch?.(()=>{})};
  addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const s=SL[cur];if(e.target.matches?.('input'))return;if(s.key?.(e,true)){e.preventDefault();return}
    if(['ArrowRight','PageDown'].includes(e.key)||(e.code==='Space'&&!e.target.matches?.('button,[role=button]'))){e.preventDefault();if(!e.repeat)next()}
    else if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();if(!e.repeat)prev()}
    else if((e.key==='Enter')&&e.target.matches?.('[role=button]')){e.target.click()}});
  addEventListener('keyup',e=>{if(SL[cur].key?.(e,false))e.preventDefault()});
  addEventListener('hashchange',()=>{const i=SL.findIndex(s=>'#'+s.id===location.hash);if(i>=0)go(i)});
  let tm;const wakeNav=()=>{document.body.classList.add('nav');clearTimeout(tm);tm=setTimeout(()=>document.body.classList.remove('nav'),2600)};addEventListener('pointermove',wakeNav);addEventListener('keydown',wakeNav);wakeNav();
  const i=SL.findIndex(s=>'#'+s.id===location.hash);
  const F=['Alfa Slab One','Anton','Bevan','Bodoni Moda','Cormorant','Fanwood Text','IM Fell Great Primer','Inter Tight','Jost','Old Standard TT','Playfair Display','Rye','Special Elite','Ultra','VT323'];
  Promise.race([Promise.allSettled(F.flatMap(f=>['','700 '].map(w=>document.fonts.load(w+'40px "'+f+'"')))),new Promise(r=>setTimeout(r,3500))]).then(()=>{$('#load').remove();show(Math.max(0,i))});
}
/* loop that runs only while its slide is open */
function loop(id,fn){let last=0,t=0;const f=now=>{requestAnimationFrame(f);if(SL[cur]?.id!==id){last=0;return}const dt=last?Math.min(.05,(now-last)/1000):0;last=now;if(RM&&t>0)return;t+=dt;fn(t,dt)};requestAnimationFrame(f)}

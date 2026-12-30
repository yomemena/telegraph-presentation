// Every scene is drawn in the manner of its own time.
const spin=(w,s)=>({w,s,a:0});
/* ---------------- 1. wood engraving ---------------- */
slide('cover',{bg:'#EFE7D3',era:['1870s','Wood engraving: newspapers cut their pictures into blocks of wood'],
  init(){
    const box=$('#op'),P=Pic(box,'operator.jpg',[1000,1089],'Engraving of a telegraph operator with his hand on the key');
    this.w=[spin(P.wheel(253,361,45,45),70),spin(P.wheel(606,285,45,45),-90),spin(P.wheel(473,418,21,21),140),spin(P.wheel(459,373,11,11),-260),spin(P.wheel(483,383,11,11),260),spin(P.wheel(458,458,17,17),-170)];
    P.piece([[241,352],[266,352],[300,452],[208,452]],[253,361]);P.piece([[593,276],[613,276],[616,350],[592,350]],[606,285]);
    P.piece([[560,574],[612,557],[640,540],[668,533],[714,542],[714,584],[690,586],[668,574],[640,592],[590,630],[545,646],[505,640],[492,606]],[505,618],'arm');
    P.svg('<circle cx="935" cy="78" r="17" fill="#f4f4f2"/><g stroke="#111" stroke-width="2.6" stroke-linecap="round"><path id="ch" d="M935 78V68"/><path id="cm" d="M935 78V63"/></g><path id="wirep" d="M800 520L845 562L900 540L945 500L965 478L905 456L832 440L800 432L790 360L785 28L205 13L0 44" fill="none"/><g id="sparks"></g>');
    const path=$('#wirep'),L=path.getTotalLength(),G=$('#sparks'),flying=[];let left=0;
    person(P.hot(100,320,620,720),'NEWS',$('#covstrip'),{unit:120,label:'The operator sends',down(e){flying.push({t:0,e})},done(){left=1.4}});
    loop('cover',(t,dt)=>{
      const on=$('.hit',box).classList.contains('sending');left=on?1.2:Math.max(0,left-dt);if(left>0)this.w.forEach(o=>{o.a+=dt*o.s*Math.min(1,left);o.w.turn(o.a)});
      $('#ch').style.transform=`rotate(${200+t*.6}deg)`;$('#cm').style.transform=`rotate(${40+t*7}deg)`;
      for(let i=flying.length;i--;){flying[i].t+=dt/1.5;if(flying[i].t>1)flying.splice(i,1)}
      G.innerHTML=flying.map(f=>{const n=f.e==='.'?0:3;let s='';for(let j=0;j<=n;j++){const p=path.getPointAtLength(clamp(f.t-j*.006)*L);s+=`<circle cx="${p.x}" cy="${p.y}" r="7.5"/>`}return s}).join('');
    });
  }});
/* ---------------- 2. Romantic seascape ---------------- */
slide('before',{bg:'#241c1b',tr:'hatch',era:['1810s–1840s','Romanticism: storms, light and small people, as in Turner and Géricault'],
  init(){
    const cx=.66,cy=.36,sky=(x,y)=>{const d=Math.hypot((x-cx)*1.5,y-cy);let c=blend([255,238,186],[238,178,84],d*4.2);c=blend(c,[176,104,62],(d-.2)*3.2);c=blend(c,[74,62,72],(d-.42)*3);c=blend(c,[32,30,42],(d-.75)*2.6);return y>.62?blend(c,[52,58,62],(y-.62)*3):c},
      ang=(x,y)=>Math.atan2(y-cy,(x-cx)*1.5)+Math.PI/2+.35;
    const s=$('#sky');paint(s,sky,ang,[[70,700,3,.9],[34,2600,3.2,.7],[14,5200,4.4,.5],[6,4200,6,.42]],11);
    [['#sea1',.0],['#sea2',.5],['#sea3',1]].forEach(([id,z],i)=>{const cv=$(id),c=cv.getContext('2d'),r=rng(20+i),H=cv.height;
      c.save();c.beginPath();c.moveTo(0,H);for(let x=0;x<=cv.width;x+=8)c.lineTo(x,46+i*8+Math.sin(x*.009+i*2)*20*(1+i*.35)+Math.sin(x*.027+i)*8);c.lineTo(cv.width,H);c.clip();
      paint(cv,(x,y)=>{const g=Math.exp(-Math.pow((x-.64)*5.4,2))*(1-z*.5);const b=blend([92,96,92],[24,32,42],y*.9+z*.4);return blend(b,[244,196,112],g*(1-y)*(.95))},(x,y)=>Math.sin(x*26+i*2)*.32,[[40,520,3,1],[16,1500,4,.75],[6,1900,6,.6]],40+i);
      c.lineCap='round';for(let k=0;k<150;k++){const x=r()*cv.width;c.strokeStyle=`rgba(250,240,214,${.18+r()*.4})`;c.lineWidth=2+r()*4;const y=52+i*8+Math.sin(x*.009+i*2)*20*(1+i*.35)+Math.sin(x*.027+i)*8+r()*26;c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+18,y-8,x+36+r()*30,y+2);c.stroke()}c.restore()});
    const ship=$('#ship'),day=$('#day');let fast=0,d=0,x=430;
    ship.addEventListener('pointerenter',()=>{if(fast)return;if(d>=49)d=0;if(x>700)x=430;fast=1});ship.addEventListener('click',()=>fast=fast?0:1);
    const tw=$('#tower'),arms=[[0,45,-45],[45,90,0],[-45,-90,45],[90,0,-90],[0,90,90],[45,-45,-45]];let ai=0,tt=0,ton=0;
    const pose=()=>{const a=arms[ai=(ai+1)%arms.length];$('#reg').style.transform=`rotate(${a[0]}deg)`;$('#ia').style.transform=`rotate(${a[1]}deg)`;$('#ib').style.transform=`rotate(${a[2]}deg)`;noise(.06,500,.4)};
    tw.addEventListener('pointerenter',()=>{ton=1;tt=.7});tw.addEventListener('pointerleave',()=>ton=0);tw.addEventListener('click',pose);
    loop('before',(t,dt)=>{x=(x+dt*(fast?62:9))%1500;const X=520+x;
      ship.style.transform=`translate(${X}px,${Math.sin(t*1.1)*9}px) rotate(${Math.sin(t*.9)*(fast?4.5:2.6)}deg)`;ship.style.opacity=clamp((X-520)/160)*clamp((2010-X)/140);
      $('#sea1').style.transform=`translate(${Math.sin(t*.5)*26}px,${Math.sin(t*.9)*5}px)`;$('#sea2').style.transform=`translate(${Math.sin(t*.42+1)*-38}px,${Math.sin(t*.8+1)*8}px)`;$('#sea3').style.transform=`translate(${Math.sin(t*.36+2)*50}px,${Math.sin(t*.7+2)*11}px)`;
      if(fast){d=Math.min(49,d+dt*4.6);if(d>=49)fast=0;const n=d|0,D=new Date(Date.UTC(1814,11,24+n)),s=D.getUTCDate()+' '+['January','February','December'][D.getUTCMonth()===11?2:D.getUTCMonth()]+' '+D.getUTCFullYear();day.textContent=s+(n<3?'. Peace is signed in Ghent. The war should end.':n<15?'. The news is on its way.':n<27?'. The armies fought at New Orleans on 8 January. They did not know.':n<49?'. The news is still at sea.':'. New York hears about the peace, seven weeks late.')}
      if(ton){tt+=dt;if(tt>.8){tt=0;pose()}}});
  }});
/* ---------------- 3. the salon ---------------- */
slide('morse',{bg:'#5c1220',tr:'brush',era:['1830s–1840s','Academic painting. Morse was a portrait painter before he was an inventor'],
  init(){
    const b=$('#mp'),i=$('#mcut');person($('#mhot'),'MORSE',$('#mstrip'),{unit:105,label:'Samuel Morse sends',down(){b.classList.add('glint')},up(){b.classList.remove('glint')}});
    $('#s-morse').addEventListener('pointermove',e=>{const r=b.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/innerWidth,y=(e.clientY-r.top-r.height/2)/innerHeight;i.style.transform=`translate(${x*-20}px,${y*-8}px) scale(1.045)`;$('.bg',b).style.transform=`translate(${x*12}px,0) scale(1.06)`});
    const T=['Easel, wire and a battery in the painter’s room','Wire, a lamp and a first public trial','Poles go up beside the railway','The first message leaves the Capitol'];
    $$('#s-morse .hang').forEach((h,k)=>{h.tabIndex=0;h.setAttribute('aria-label',T[k]);h.addEventListener('pointerenter',()=>noise(.05,1400,.2))});
  }});
/* ---------------- 5. wood type ---------------- */
slide('code',{bg:'#E9D9B0',tr:'press',era:['1865','Wood-type poster, the loudest printing of the 19th century'],
  init(){
    const b=$('#blocks'),L=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'],F=['Alfa Slab One','Rye','Ultra','Bevan'];
    b.innerHTML=L.map((l,i)=>`<button data-l="${l}" class="${'ET'.includes(l)?'rd':''}" style="font-family:'${F[i%4]}',serif"><span>${l}</span><s>${[...MORSE[l]].map(e=>`<i class="${e==='.'?'dot':'dash'}"></i>`).join('')}</s></button>`).join('');
    const len=l=>[...MORSE[l]].reduce((a,e)=>a+(e==='.'?2:4),0);
    this.hit=l=>{const e=$(`[data-l=${l}]`,b);$$('button',b).forEach(x=>x.classList.toggle('sel',x===e));const s=Strip($('#bigm'));s.clear();const B=$('#bigl');B.textContent=l;B.style.fontFamily=e.style.fontFamily;B.classList.remove('slam');void B.offsetWidth;B.classList.add('slam');noise(.07,240,.9,'lowpass');
      $('#bigt').textContent=l==='E'?'One dot. The most common letter in English gets the shortest code.':l==='T'?'One dash. Another very common letter.':`${[...MORSE[l]].map(x=>x==='.'?'dot':'dash').join(', ')}.`.replace(/^./,c=>c.toUpperCase());send(l,{unit:110,down:x=>s.mark(x)})};
    $$('button',b).forEach(e=>{e.onpointerenter=()=>this.hit(e.dataset.l);e.onclick=()=>this.hit(e.dataset.l)});
    let short=false;$('#sortb').onclick=ev=>{const els=$$('button',b),R=els.map(e=>[e.offsetLeft,e.offsetTop]);short=!short;ev.currentTarget.textContent=short?'Back to A to Z':'Shortest code first';const o=[...els].sort((x,y)=>short?len(x.dataset.l)-len(y.dataset.l)||(x.dataset.l>y.dataset.l?1:-1):(x.dataset.l>y.dataset.l?1:-1));b.append(...o);noise(.2,500,.4,'lowpass');
      els.forEach((e,i)=>{if(RM)return;e.animate([{transform:`translate(${R[i][0]-e.offsetLeft}px,${R[i][1]-e.offsetTop}px)`},{transform:'none'}],{duration:700,easing:'cubic-bezier(.3,1.2,.4,1)'})})};
    $('#bigl').textContent='E';$('#bigm').innerHTML='<span><b><i class="dot"></i></b></span>';
  },
  key(e,d){if(/^[a-z]$/i.test(e.key)){if(d&&!e.repeat)this.hit(e.key.toUpperCase());return true}return false}});
/* ---------------- 6. pointillism ---------------- */
const DM={k:0,on:0,ans:null};
slide('demo',{bg:'#e9e2cf',tr:'dots',era:['1886','Pointillism: Seurat and Signac built a picture from dots, like a message in Morse'],
  init(){
    const cv=$('#pts'),c=cv.getContext('2d'),W=1920,H=1080,r=rng(77),HZ=.6,LX=1500,LY=392;
    const field=(x,y)=>{let col;if(y<HZ){const t=y/HZ;col=blend([58,74,140],[120,104,170],t*1.6);col=blend(col,[236,150,110],(t-.45)*2);col=blend(col,[250,206,110],(t-.8)*4)}
      else{const t=(y-HZ)/(1-HZ);col=blend([228,166,120],[52,110,140],t*3.2);col=blend(col,[26,52,96],(t-.3)*1.3);const g=Math.exp(-Math.pow((x*W-LX)/(60+t*190),2));col=blend(col,[252,214,112],g*(1-t*.6)*.8)}
      const px=x*W,py=y*H;
      if(py>380&&py<700&&Math.abs(px-LX)<26+(py-380)*.07)col=(((py-380)/56|0)%2)?[196,66,48]:[246,234,208];
      if(py>352&&py<=420&&Math.abs(px-LX)<30)col=[255,224,120];if(py>322&&py<=352&&Math.abs(px-LX)<36-(352-py)*.8)col=[44,40,84];
      if(py>540&&py<722&&Math.abs(px-1270)<(((py-540)%62)/62*.42+(py-540)/182*.62)*82)col=r()<.3?[30,96,72]:[24,70,60];if(py>=722&&py<744&&Math.abs(px-1270)<9)col=[70,44,40];
      if(py>690&&(py>=744||Math.abs(px-1270)>=9)&&!(py<722&&Math.abs(px-1270)<86*(py-540)/182)&&Math.pow((px-LX)/330,2)+Math.pow((py-740)/62,2)<1)col=blend([70,58,96],[116,74,92],r());
      const bx=px-500,by=py-662;if(by>0&&by<34&&Math.abs(bx)<90-by*.8)col=[60,40,70];if(by<=0&&by>-190&&bx>-6&&bx<84*(1+by/190))col=[250,240,222];if(by<=-8&&by>-160&&bx<-12&&bx>-66*(1+by/170))col=[236,196,150];return col};
    const pal=[[242,120,60],[60,90,190],[250,210,90],[70,150,140],[180,90,150],[250,244,226]];
    const base=document.createElement('canvas');base.width=W;base.height=H;const bc=base.getContext('2d');bc.fillStyle='#d9cdb2';bc.fillRect(0,0,W,H);
    const css=q=>`rgb(${q.map(v=>v|0).join()})`,sp=(x,y)=>{let q=field(clamp(x/W),clamp(y/H));if(r()<.2)q=blend(q,pal[r()*6|0],.55);const j=(r()-.5)*36;return q.map(v=>clamp(v+j,0,255))};
    for(let i=0;i<26000;i++){const x=r()*W,y=r()*H;bc.fillStyle=css(sp(x,y));bc.beginPath();bc.arc(x,y,5+r()*4.5,0,7);bc.fill()}
    const D=[];for(let i=0;i<3400;i++){const x=120+r()*1240,y=70+r()*560,q=sp(x,y);D.push({x,y,X:x,Y:y,tx:x,ty:y,c:css(q),r:6+r()*3,d:r()*.5,hot:0})}
    const pts=w=>{const o=document.createElement('canvas');o.width=1240;o.height=430;const k=o.getContext('2d');k.letterSpacing='22px';k.font='700 420px "Jost",sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillText(w,631,235,1190);const d=k.getImageData(0,0,1240,430).data,a=[];for(let y=6;y<430;y+=12)for(let x=6;x<1240;x+=12)if(d[(y*1240+x)*4+3]>128)a.push([120+x+(r()-.5)*4,262+y+(r()-.5)*4]);return a};
    let move=1,dim=0,dimTo=0;DM.word='SOS';
    const shape=w=>{const P=w?pts(w):[];const ix=D.map((_,i)=>i).sort(()=>r()-.5);D.forEach(q=>{q.sx=q.x;q.sy=q.y;q.tx=q.X;q.ty=q.Y;q.hot=0});P.forEach((p,i)=>{const q=D[ix[i]];if(q){q.tx=p[0];q.ty=p[1];q.hot=1}});D.sort((a,b)=>a.hot-b.hot);dimTo=P.length?1:0;move=0};
    const ch=['#fff3c0','#ffe06a','#ffd23a','#fff8e2'];
    const strip=Strip($('#dstrip'));
    this.lamp=on=>{DM.on=on;$('#lamp').classList.toggle('lit',!!on)};
    const play=w=>{DM.word=w;if(DM.ans){DM.ans=null;shape(null)}$('#ans').textContent='Show the answer';strip.clear();$('#dstrip').classList.add('live');send(w,{unit:170,down:e=>{this.lamp(1);strip.mark(e)},up:()=>this.lamp(0),letter:()=>strip.letter('')})};
    $('#sSOS').onclick=()=>play('SOS');$('#sNEWS').onclick=()=>play('NEWS');
    $('#ans').onclick=e=>{DM.ans=DM.ans?null:DM.word;shape(DM.ans);e.currentTarget.textContent=DM.ans?'Hide the answer':'Show the answer';noise(.6,1200,.08,'lowpass')};
    let t0=0,code='',lt;this.hand=on=>{if(on&&!DM.h){stopSend();if(!DM.free){strip.clear();DM.free=1}DM.h=1;t0=performance.now();tone(true);click();this.lamp(1);clearTimeout(lt)}else if(!on&&DM.h){DM.h=0;tone(false);this.lamp(0);const e=performance.now()-t0<220?'.':'-';code+=e;strip.mark(e);lt=setTimeout(()=>{strip.letter(DEMORSE[code]||'?');code='';if($('#dstrip').children.length>9)$('#dstrip').firstChild.remove()},650)}};
    ['#sSOS','#sNEWS'].forEach(s=>$(s).addEventListener('click',()=>DM.free=0));
    $('#lamp').addEventListener('pointerdown',e=>{e.preventDefault();this.hand(true)});addEventListener('pointerup',()=>this.hand(false));addEventListener('blur',()=>this.hand(false));
    let g=0,first=1;loop('demo',(t,dt)=>{g+=((DM.on?1:0)-g)*Math.min(1,dt*22);move=Math.min(1.6,move+dt/1.1);
      c.drawImage(base,0,0);dim+=(dimTo-dim)*Math.min(1,dt*3);let veil=dim>.01;for(let i=0;i<D.length;i++){const q=D[i];if(move<1.6){const k=ease(clamp(move*1.1-q.d*.6)),s=Math.sin(k*Math.PI)*60*(i%2?1:-1);q.x=mix(q.sx??q.x,q.tx,k)+s*.6;q.y=mix(q.sy??q.y,q.ty,k)-Math.abs(s)}
        if(veil&&(q.hot||i===D.length-1)){veil=false;c.globalAlpha=dim*.62;c.fillStyle='#1b2350';c.fillRect(0,0,W,H);c.globalAlpha=1}const y=q.y+(q.hot?0:Math.sin(t*1.4+q.X*.02)*1.6);c.fillStyle=q.hot&&move>.45?ch[i%4]:q.c;c.beginPath();c.arc(q.x,y,q.hot?7.4:q.r,0,7);c.fill()}
      if(g>.02){const R=rng(5);for(let i=0;i<900;i++){const a=R()*Math.PI*2,d=Math.pow(R(),1.6)*620*g,x=LX+Math.cos(a)*d,y=LY+Math.sin(a)*d*.8;c.globalAlpha=g*(1-d/700);c.fillStyle=ch[i%4];c.beginPath();c.arc(x,y,4+R()*5,0,7);c.fill()}c.globalAlpha=1}});
  },
  leave(){this.lamp?.(0);this.hand?.(false)},
  key(e,d){if(e.code!=='Space'||e.target.closest?.('.pb'))return false;if(d){if(!e.repeat)this.hand(true)}else this.hand(false);return true}});
/* ---------------- 7. pen and ink ---------------- */
slide('why',{bg:'#FCFBE7',tr:'ink',era:['1890s','Pen and ink press drawing, the years of Phil May and Aubrey Beardsley'],
  init(){
    const box=$('#tm'),P=Pic(box,'times.jpg',[1000,1249],'The telegraph room of The Times, drawn in 1892'),bg='#FCFBE7';
    const arm=[[78,340],[134,340],[136,436],[120,470],[163,512],[168,538],[124,560],[92,486],[72,430]];P.fill(arm,bg);const a=P.piece(arm,[150,545]);
    const lp=[[412,244],[460,164],[544,121],[626,121],[748,176],[624,258]];P.fill([[418,241],[466,168],[546,125],[620,125],[738,179],[622,253]],bg);const l=P.piece(lp,[584,40]);
    const wt=[[666,962],[692,962],[692,1072],[666,1072]];P.fill(wt,bg);const w=P.piece(wt,[680,960]);
    const h=P.piece([[372,474],[412,474],[418,503],[372,506]],[372,490],'tap');
    this.w=[P.wheel(633,551,22,30),P.wheel(612,549,9,26)];
    let wave=0,lamp=0,run=0;const H=P.hot(60,320,150,260);H.classList.add('hot');H.onpointerenter=()=>{wave=1.6;noise(.12,3200,.25)};H.setAttribute('aria-label','The man with the telegram');
    const K=P.hot(410,110,340,150);K.classList.add('hot');K.onpointerenter=()=>{lamp=1;noise(.05,900,.3)};
    person(P.hot(300,355,150,260),'SHARE',$('#wstrip'),{label:'The operator sends',down(){h.classList.add('dn')},up(){h.classList.remove('dn')}});
    let an=0;loop('why',(t,dt)=>{wave=Math.max(0,wave-dt);lamp*=1-dt*.55;const on=job?1:0;run+=((on)-run)*dt*4;an+=dt*run*150;
      a.style.transform=`rotate(${Math.sin(wave*11)*4.5*Math.min(1,wave)}deg)`;l.style.transform=`rotate(${(Math.sin(t*2.6)*3.4*lamp).toFixed(2)}deg)`;w.style.transform=`translateY(${(Math.sin(t*.8)*.5+.5)*1.1*run+run*1.4}%)`;this.w[0].turn(an);this.w[1].turn(-an*1.3)});
    // sharing the bill
    const S=$('#share');let n=1;const paper=(x,i,on)=>`<g class="np${on?' on':''}" data-i="${i}" transform="translate(${x} 0)"><rect x="-8" y="-30" width="146" height="330" fill="transparent"/><path d="M4 196L122 188L130 288L10 296Z" class="pg"/><path d="M14 210L118 203" stroke-width="7"/><path d="M18 226L64 223M18 238L64 235M18 250L64 247M18 262L64 259M20 274L64 271M74 222L118 219M74 234L119 231M74 246L120 243M74 258L121 255M74 270L122 267"/></g>`;
    const draw=()=>{let s='';for(let i=0;i<5;i++){const on=i<n;s+=paper(i*156+6,i,on);if(on){const c=(20/n|0)+(i<20%n?1:0);for(let j=0;j<c;j++){const col=j/10|0;s+=`<g class="coin" style="animation-delay:${j*18}ms"><ellipse cx="${i*156+(c>10?44+col*56:72)}" cy="${166-(j%10)*13}" rx="26" ry="9"/></g>`}}}S.innerHTML=s;$('#sharet').textContent=['One paper pays the whole bill.','Two papers pay half each.','Three papers pay a third each.','Four papers pay a quarter each.','Five papers pay a fifth each, and all five print the story.'][n-1]};
    S.addEventListener('pointerover',e=>{const g=e.target.closest('.np');if(g){const k=+g.dataset.i+1;if(k!==n){n=k;draw();for(let j=0;j<4;j++)setTimeout(()=>noise(.03,4200,.35),j*45)}}});S.addEventListener('click',e=>{const g=e.target.closest('.np');if(g){n=+g.dataset.i+1;draw()}});draw();
  }});
/* ---------------- 8. lithograph ---------------- */
slide('agencies',{bg:'#D8D0BE',tr:'rewind',years:[1892,1835],dur:900,era:['1835–1851','Crayon lithograph and early photography, the age of Daumier and Courbet'],
  init(){
    const cv=$('#stone'),c=cv.getContext('2d'),r=rng(3);c.fillStyle='#D8D0BE';c.fillRect(0,0,1920,1080);
    const cray=(x0,y0,x1,y1,w,a)=>{const n=Math.hypot(x1-x0,y1-y0)/2.2;c.fillStyle=`rgba(38,33,30,${a})`;for(let i=0;i<n;i++){const t=i/n;for(let k=0;k<w/2;k++)if(r()<.8)c.fillRect(mix(x0,x1,t)+(r()-.5)*w,mix(y0,y1,t)+(r()-.5)*w,2.3,2.3)}};
    const shade=(x,y,w,h,g,a)=>{for(let i=0;i<w;i+=g)cray(x+i,y+h,x+i+h*.35,y,5,a)};
    const roof=(x,w,y,k)=>{cray(x,900,x,y,5,.6);cray(x,y,x+w*.2,y-60*k,6,.7);cray(x+w*.2,y-60*k,x+w*.8,y-60*k,6,.7);cray(x+w*.8,y-60*k,x+w,y,6,.7);cray(x+w,y,x+w,900,5,.6);cray(x,y,x+w,y,4,.5);shade(x+w*.62,y+4,w*.3,150,9,.34);for(let i=0;i<3;i++)for(let j=0;j<2;j++){const X=x+w*(.16+i*.28),Y=y+30+j*64;cray(X,Y,X,Y+36,4,.6);cray(X+18,Y,X+18,Y+36,4,.6);cray(X,Y,X+18,Y,4,.6)}cray(x+w*.3,y-60*k,x+w*.3,y-98*k,9,.7);cray(x+w*.7,y-60*k,x+w*.7,y-88*k,9,.7)};
    [[40,170,600,1],[230,150,640,1.2],[400,180,570,1]].forEach(a=>roof(...a));
    [[720,150,560,.35],[880,120,480,.3],[1020,190,600,.35]].forEach(a=>roof(...a));
    [[1300,170,610,1],[1500,130,650,1.2],[1660,200,580,.9]].forEach(a=>roof(...a));
    cray(1470,560,1470,250,8,.7);cray(1420,560,1420,270,8,.7);cray(1420,270,1445,180,7,.7);cray(1470,270,1445,180,7,.7);shade(1448,280,24,280,7,.4); // a London clock tower shape
    for(let i=0;i<44;i++)cray(r()*1920,880+r()*180,r()*1920,900+r()*170,5,.16);for(let i=0;i<60000;i++){c.fillStyle=`rgba(38,33,30,${r()*.13})`;c.fillRect(r()*1920,r()*1080,1.6,1.6)}
    const bird=()=>`<svg class="bird" viewBox="0 0 120 80"><path class="wg" d="M52 44Q40 8 12 4Q22 34 44 50Z"/><path d="M20 56Q44 36 78 42Q96 32 104 40L114 44L102 48Q86 66 58 62L22 72L30 60Z"/><path class="wg b" d="M58 42Q66 8 96 2Q90 32 72 50Z"/><rect x="62" y="62" width="16" height="11" class="lt"/></svg>`;
    const sky=$('#birds');let bt;person($('#a-havas'),'HAVAS',$('#h-s'),{label:'Havas sends',start(){clearInterval(bt);let n=0;const f=()=>{const d=document.createElement('div');d.className='fly';d.style.top=330+Math.random()*150+'px';d.style.setProperty('--dy',-190-Math.random()*160+'px');d.innerHTML=bird();sky.append(d);setTimeout(()=>d.remove(),5200);if(++n>4)clearInterval(bt)};f();bt=setInterval(f,420)}});
    const P=Pic($('#app'),'ap.jpg',[1000,816],'Two men at an Associated Press wire switchboard'),M=[[235,120,17],[382,142,15],[497,156,12],[598,184,10]];
    P.svg(M.map(([x,y,l],i)=>`<path class="needle" id="nd${i}" d="M${x} ${y+4}V${y-l}" style="transform-origin:${x}px ${y+4}px"/>`).join('')+'<g id="jacks"></g>');
    const J=[];for(let i=0;i<70;i++){const k=r();J.push([k<.4?170+r()*130:k<.75?330+r()*100:455+r()*85,200+r()*250])}$('#jacks').innerHTML=J.map(([x,y])=>`<rect x="${x}" y="${y}" width="8" height="5"/>`).join('');const JE=$$('#jacks rect');let hot=0;
    person($('#a-ap'),'AP',$('#ap-s'),{unit:130,label:'The Associated Press sends',down(){hot=1;JE.forEach(e=>e.style.opacity=Math.random()<.45?1:0)},up(){JE.forEach(e=>e.style.opacity=0)}});
    person($('#a-reuter'),'REUTER',$('#r-s'),{unit:90,label:'Reuter sends',down(){$('#rt').classList.add('go')},done(){}});$('#a-reuter').addEventListener('pointerleave',()=>$('#rt').classList.remove('go'));
    loop('agencies',(t,dt)=>{hot=Math.max(0,hot-dt*1.4);M.forEach((_,i)=>$('#nd'+i).style.transform=`rotate(${-34+hot*62+Math.sin(t*(3+i))*3*(1+hot*3)}deg)`)});
  }});
/* ---------------- 9. gaslight and steel type ---------------- */
slide('telegram',{bg:'#2a1a10',tr:'paper',era:['1859','Victorian print: small steel type on thin paper, read by gaslight'],
  init(){
    const cv=$('#desk'),c=cv.getContext('2d'),r=rng(8);c.fillStyle='#3a2314';c.fillRect(0,0,1920,1080);
    for(let i=0;i<5;i++){const y=i*216;c.fillStyle=`rgba(${r()*30|0},8,0,.28)`;c.fillRect(0,y,1920,216);for(let k=0;k<110;k++){c.strokeStyle=`rgba(${r()<.5?'20,8,2':'140,84,44'},${.08+r()*.2})`;c.lineWidth=1+r()*2.4;const b=y+r()*216,a=r()*12,f=.002+r()*.003,p=r()*9;c.beginPath();for(let x=0;x<=1920;x+=40)c.lineTo(x,b+Math.sin(x*f+p)*a);c.stroke()}c.fillStyle='#120802';c.fillRect(0,y,1920,3)}
    const g=c.createRadialGradient(560,420,60,760,500,1250);g.addColorStop(0,'rgba(255,190,96,.42)');g.addColorStop(.45,'rgba(150,80,30,.12)');g.addColorStop(1,'rgba(8,3,0,.82)');c.fillStyle=g;c.fillRect(0,0,1920,1080);
    const p=$('#sheet'),l=$('#lens');p.addEventListener('pointermove',e=>{const q=p.getBoundingClientRect(),k=stage.k,x=(e.clientX-q.left)/k,y=(e.clientY-q.top)/k;l.style.opacity=1;l.style.left=x-150+'px';l.style.top=y-150+'px';l.style.backgroundPosition=`${-(x*2.1-150)}px ${-(y*2.1-150)}px`});p.addEventListener('pointerleave',()=>l.style.opacity=0);
    const w=$('#tw'),sp=$('#tsp'),L=w.getTotalLength(),out=$('#tout'),txt=['Turin, Monday, January 10th.','Received at Mr. Reuter’s Office,','January 10th, 1859, 1.30 PM.'];let run=0,q=0,n=0;
    const full=txt.join('\n');this.go=()=>{run=1;q=0;n=0;out.textContent='';send('TURIN',{unit:80})};$('#tgo').onclick=this.go;$$('#s-telegram .city').forEach(e=>e.addEventListener('pointerenter',()=>{if(!run)this.go()}));out.textContent=full;
    const S=[...Array(5)].map((_,i)=>{const e=document.createElementNS('http://www.w3.org/2000/svg','circle');e.setAttribute('r',11-i*1.8);sp.append(e);return e});
    loop('telegram',(t,dt)=>{$('#gas').style.opacity=.82+Math.sin(t*9)*.05+Math.sin(t*23)*.04;if(!run){S.forEach(e=>e.style.opacity=0);return}q+=dt/2.2;S.forEach((e,i)=>{const p=w.getPointAtLength(clamp(q-i*.012)*L);e.setAttribute('cx',p.x);e.setAttribute('cy',p.y);e.style.opacity=q<1?1-i*.17:0});if(q>=1){n+=dt*34;const k=Math.min(full.length,n|0);if(out.textContent.length!==k){out.textContent=full.slice(0,k);if(k%2)noise(.02,3000,.25)}if(k>=full.length)run=0}});
  }});
/* ---------------- 10. futurism ---------------- */
slide('changed',{bg:'#F0E4CC',tr:'shards',era:['1909–1914','Futurism: Balla, Boccioni and Marinetti painted speed itself'],
  init(){
    const box=$('#fut'),n=13,W=1920,H=720;box.innerHTML='';const S=[];for(let i=0;i<n;i++){const d=document.createElement('div'),x0=i/n*112-6,x1=(i+1)/n*112-6;d.className='slice';d.style.clipPath=`polygon(${x0+9}% 0,${x1+9.1}% 0,${x1-8.9}% 100%,${x0-9}% 100%)`;box.append(d);S.push(d)}
    const col=['#D7261E','#F2A71B','#1C5D99','#E8622A'];S.forEach((d,i)=>{const t=document.createElement('b');t.style.background=col[i%4];t.style.opacity=i%3===1?.62:i%3===2?.18:0;d.append(t)});
    let v=0,to=0,mx=.5;$('#s-changed').addEventListener('pointermove',e=>{mx=e.clientX/innerWidth});
    const F=$('#w-fast'),E=$('#w-exp'),Q=$('#w-short');F.onpointerenter=()=>{to=1;send('FAST',{unit:48})};F.onpointerleave=()=>to=0;
    E.onpointerenter=()=>{for(let i=0;i<7;i++)setTimeout(()=>noise(.03,4300,.4),i*70)};
    const sh=$('#cutt'),words='Extra words cost extra money so please send only the words we need'.split(' ');sh.innerHTML=words.map((w,i)=>`<span class="${[0,1,2,4].includes(i)?'k':''}">${w}</span>`).join(' ');Q.onpointerenter=()=>{noise(.09,2600,.4)};
    loop('changed',(t,dt)=>{v+=(to-v)*Math.min(1,dt*5);S.forEach((d,i)=>{const o=(i-n/2),y=Math.sin(t*(1+v*7)+i*.9)*(7+v*44)+(mx-.5)*o*9,x=v*Math.sin(t*9+i)*26;d.style.transform=`translate(${x}px,${y}px)`})});
  }});
/* ---------------- 11. Bauhaus ---------------- */
slide('pyramid',{bg:'#EFE7D6',tr:'geo',era:['1920s','Bauhaus: circle, square, triangle. Kandinsky, Moholy-Nagy, Herbert Bayer'],
  init(){
    const T=['The King opened the Sardinian Chambers in Turin today.','He spoke of new bills for administrative and municipal reform.','The telegram gives only a summary of his speech.'],el=$('#s-pyramid');
    const lay=$$('.lay',el),row=$$('#story p',el);row.forEach((p,i)=>p.textContent=T[i]);
    const on=i=>{lay.forEach((l,j)=>l.classList.toggle('hi',j===i));row.forEach((l,j)=>l.classList.toggle('hi',j===i))};
    lay.forEach((l,i)=>{l.addEventListener('pointerenter',()=>{on(i);noise(.05,300+i*300,.5)});l.addEventListener('pointerleave',()=>on(-1))});row.forEach((l,i)=>{l.addEventListener('pointerenter',()=>on(i));l.addEventListener('pointerleave',()=>on(-1))});
    const say=$('#cutsay');let left=3;const set=()=>{lay.forEach((l,i)=>l.classList.toggle('lost',i>=left));row.forEach((l,i)=>l.classList.toggle('lost',i>=left));say.textContent=left===3?'The whole telegram arrived.':left===2?'The line failed early. The background is lost, the story is still clear.':'The line failed almost at once. The main fact had already arrived.';$('#cutb').textContent=left===1?'Repair the wire':'Cut the wire'};
    $('#cutb').onclick=()=>{left=left===1?3:left-1;noise(.16,left===3?500:3400,.6);set()};set();
  }});
/* ---------------- 12. four eras side by side ---------------- */
slide('today',{bg:'#111',tr:'crt',era:['1861 to today','Each panel keeps the look of its own time: engraving, black and white photograph, terminal, screen'],
  init(){
    const A=Pic($('#p1 .in'),'press.jpg',[800,517],'New York Tribune press room, 1861'),wh=A.wheel(383,273,38,42);
    const B=Pic($('#p2 .in'),'typist.jpg',[1000,564],'Journalist at a typewriter'),car=B.piece([[380,258],[458,258],[462,306],[520,300],[528,340],[398,342],[376,316]],[450,300]);
    const C=Pic($('#p3 .in'),'afp.jpg',[1000,667],'AFP newsroom in 1980'),h1=C.piece([[612,500],[632,492],[700,494],[706,512],[690,522],[670,510],[640,510],[628,526],[612,520]],[660,512],'ring'),h2=C.piece([[714,512],[736,500],[796,504],[808,520],[794,532],[768,518],[742,518],[728,532],[714,526]],[760,520],'ring b');
    const scr=document.createElement('pre');scr.id='term';$('#p3 .in').append(scr);
    const D=Pic($('#p4 .in'),'elpais.jpg',[1000,563],'El País newsroom with a wall of screens');D.svg([[91,141,128,143],[221,141,126,143],[349,146,124,138],[475,143,126,140],[603,147,124,136],[729,141,130,144]].map(([x,y,w,h],i)=>`<rect class="scr" style="animation-delay:${i*.7}s" x="${x}" y="${y}" width="${w}" height="${h}"/>`).join(''));
    const pn=$$('#s-today .panel');const open=i=>pn.forEach((p,j)=>p.classList.toggle('open',i===j));pn.forEach((p,i)=>{p.tabIndex=0;p.addEventListener('pointerenter',()=>{open(i);[()=>noise(.25,160,.8,'lowpass'),()=>{for(let k=0;k<5;k++)setTimeout(()=>noise(.02,3600,.6),k*95)},()=>send('AFP',{unit:55}),()=>noise(.09,1500,.4)][i]()});p.addEventListener('focus',()=>open(i));p.addEventListener('pointerleave',()=>{stopSend();open(-1)})});
    const TX='AFP PARIS\n* * * NOEL * * *\n> INCOMING COPY\n> CHECK FACTS\n> SEND TO ALL DESKS\n> _';let a=0,k=0,lt=0,ty=0;const keys='the news today'.split('');
    loop('today',(t,dt)=>{a+=dt*(pn[0].classList.contains('open')?150:26);wh.turn(a);k=(k+dt*(pn[2].classList.contains('open')?22:9))%(TX.length+30);scr.textContent=TX.slice(0,k|0);
      const f=pn[1].classList.contains('open');lt+=dt;if(lt>(f?.16:.5)){lt=0;ty=(ty+1)%14;car.style.transform=`translateX(${(6-ty)*.09}%)`;if(f){const s=document.createElement('i');s.className='ltr';s.textContent=keys[ty];s.style.left=410+ty*9+'px';s.style.setProperty('--dx',(Math.random()-.5)*160+'px');$('#p2 .in').append(s);setTimeout(()=>s.remove(),1500)}}});
  }});
/* ---------------- 13. the phone ---------------- */
slide('close',{bg:'#2447F5',tr:'alert',era:['Today','Flat screen design: one message, one glance'],
  init(){const p=$('#phone');person(p,'THANKS',$('#cstrip'),{unit:100,label:'The phone sends',down(){p.classList.add('buzz')},up(){p.classList.remove('buzz')}})},
  enter(el){$$('.note',el).forEach((n,i)=>{if(!RM)n.animate([{transform:'translateY(-60px) scale(.94)',opacity:0},{transform:'none',opacity:1}],{duration:480,delay:350+i*420,easing:'cubic-bezier(.2,1.3,.4,1)',fill:'backwards'})})}});
/* ---------------- 14. card catalogue ---------------- */
slide('sources',{bg:'#6b4526',tr:'cards',era:['Library card catalogue','How people looked things up before search']});
const ORDER='cover before morse how code demo why agencies telegram changed pyramid today close sources'.split(' ');SL.sort((a,b)=>ORDER.indexOf(a.id)-ORDER.indexOf(b.id));
boot();

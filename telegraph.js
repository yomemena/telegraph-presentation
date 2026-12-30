// The telegraph: every part can be pointed at, taken apart and worked.
const PARTS={
  knob:['The knob','The operator’s finger rests here. A light press is enough: the lever only moves a few millimetres.',-20,-150],
  lever:['The key lever','A brass bar that rocks on its pivot. Finger down: the circuit closes. Finger up: it opens again.',0,-92],
  contact:['The contacts','Two small metal points. When they touch, current flows. This is the only thing the key really does: it is a switch.',-78,-6],
  kspring:['The key spring','It pushes the lever back up after each press, so the signal ends cleanly.',0,34],
  pivot:['The pivot','It holds the lever and lets it rock. The current also leaves the key here and goes into the line.',56,-24],
  battery:['The battery','Glass jars with two metals in acid. The chemistry pushes current around the whole circuit.',0,16],
  line:['The line wire','One wire runs from city to city. The signal travels along it almost at once. On a long line it gets weak, so a relay, a small electromagnet, switches on a fresh battery.',0,-64],
  poles:['Poles and insulators','The wire sits on glass, not on wood. Glass does not conduct, so the current does not leak away in the rain.',0,46],
  earth:['The earth plates','Metal plates buried at both ends. The ground itself completes the circuit, so one wire can be enough.',0,22],
  magnet:['The electromagnet','Copper wire wound around iron. With current it becomes a magnet. Without current it stops at once.',-44,22],
  armature:['The armature','A piece of soft iron above the magnet. When current flows, the magnet pulls it down.',-26,-140],
  wlever:['The writing lever','The armature pulls one end down, so the other end goes up and lifts the point to the paper.',10,-66],
  stylus:['The steel point','It presses a line into the moving paper. Short current: a dot. Long current: a dash.',36,-34],
  wspring:['The return spring','It pulls the point away from the paper as soon as the current stops.',30,30],
  reel:['The paper reel','A long, narrow strip of paper. The message stays on it, so nobody has to be there when it arrives.',-70,-40],
  rollers:['The rollers','They pull the strip along at a steady speed. The top roller has a groove, so the point can press the paper into it.',30,-104],
  clock:['The clockwork','Gears turn the rollers evenly. If the speed changed, a dot could look like a dash.',66,6],
  bird:['A bird on the wire','A red cardinal, a winter bird of Washington and Baltimore. It touches only one wire, so the current does not flow through it.',0,-64],
  weight:['The weight','It hangs on a cord and slowly falls. That is the motor: no electricity is needed to move the paper.',26,36]};
const PORDER=['battery','knob','lever','contact','kspring','pivot','line','poles','magnet','armature','wlever','stylus','wspring','reel','rollers','clock','weight','earth'];
const gearPath=(x,y,r,n)=>{let d='';for(let i=0;i<n*4;i++){const a=i/(n*4)*Math.PI*2,R=(i%4<2)?r:r*.86;d+=(i?'L':'M')+(x+Math.cos(a)*R).toFixed(1)+' '+(y+Math.sin(a)*R).toFixed(1)}return d+'Z'};
const coilS=(x,y0,y1,w,n)=>{let d=`M${x-w} ${y0}`;for(let i=0;i<n;i++){const a=y0+(y1-y0)*(i+.5)/n,b=y0+(y1-y0)*(i+1)/n;d+=`L${x+w} ${a}L${x-w} ${b}`}return d};
function telegraphSVG(){
  const g=(p,s)=>`<g class="part" data-p="${p}" style="--x:${PARTS[p][2]};--y:${PARTS[p][3]}">${s}</g>`;
  const wind=(x,y,w,h)=>{let s=`<rect x="${x-6}" y="${y-8}" width="${w+12}" height="8" class="brass"/><rect x="${x}" y="${y}" width="${w}" height="${h}" class="copper"/><rect x="${x-6}" y="${y+h}" width="${w+12}" height="8" class="brass"/>`;for(let i=6;i<h;i+=7)s+=`<path d="M${x} ${y+i}l${w} -3" class="thin"/>`;return s+`<rect x="${x+w*.62}" y="${y}" width="${w*.38}" height="${h}" fill="url(#hx)"/><rect x="${x+w/2-9}" y="${y-22}" width="18" height="14" class="iron"/>`};
  const pole=x=>`<path d="M${x-7} 330L${x-9} 716H${x+9}L${x+7} 330Z" class="wood"/><path d="M${x+1} 330V716h8L${x+7} 330Z" fill="url(#hx)"/><path d="M${x-7} 322h14l3 -26q-10 -12 -20 0Z" class="glass"/><path d="M${x-10} 308h20" class="thin"/><path class="snc" d="M${x-15} 300Q${x-15} 284 ${x} 281Q${x+15} 284 ${x+15} 300Q${x+8} 307 ${x} 301Q${x-8} 307 ${x-15} 300Z"/>`;
  const jar=x=>`<path d="M${x} 716h76v92q0 12 -12 12h-52q-12 0 -12 -12Z" class="glass"/><path d="M${x+4} 742h68v64q0 10 -10 10h-48q-10 0 -10 -10Z" fill="#6FA3A8" opacity=".55"/><rect x="${x+14}" y="700" width="14" height="96" class="iron"/><rect x="${x+48}" y="700" width="14" height="96" class="copper"/><g class="bub">${[0,1,2,3,4].map(i=>`<circle cx="${x+34+(i%2)*9}" cy="${800-i*9}" r="${2+i%3}" style="animation-delay:${i*.3}s"/>`).join('')}</g>`;
  const W1='M146 702V668Q146 656 170 656H262V646',W2='M380 646V668H610V340Q610 310 640 309',W3='M640 309Q700 330 760 300Q830 334 900 300Q970 334 1040 300Q1090 318 1130 330V560Q1130 600 1180 600H1228',W4='M1356 668H1390V716H1100V792',W5='M318 702V690H352V800H590',GR='M640 806H1066';
  return `<svg id="tg" viewBox="0 0 1920 860" aria-label="Diagram of a telegraph: key, battery and line on the left, receiver on the right">
  <defs><pattern id="hx" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V5" stroke="#2b2115" stroke-width="1.1" opacity=".55"/></pattern><pattern id="gr" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0V9" stroke="#2b2115" stroke-width="1.6" opacity=".5"/></pattern></defs>
  <path d="M60 716H560M640 716H1090M1110 716H1880" class="ink2"/><path d="M60 718H1140V734H60Z" fill="url(#gr)"/>
  ${g('earth',`<rect x="590" y="782" width="50" height="48" class="copper"/><rect x="1066" y="782" width="50" height="48" class="copper"/><path d="${GR}" class="ink2 dashd"/><path d="${W5}" class="wire"/><path d="${W4}" class="wire"/>`)}
  ${g('battery',jar(132)+jar(232)+`<path d="M194 704Q220 676 246 704" class="wire"/>`)}
  ${g('poles',pole(760)+pole(900)+pole(1040))}
  ${g('line',`<path d="${W2}" class="wire"/><path d="${W3}" class="wire"/>`)}
  <path class="snc" d="M600 716Q640 694 700 704Q752 690 790 703Q850 692 900 704Q960 690 1010 704Q1060 694 1088 716Z"/>
  ${g('bird',`<g class="bird"><rect x="796" y="262" width="70" height="62" fill="transparent" style="stroke:none"/><path class="rd2" d="M812 296L784 322L792 326L818 310Z"/><path class="rd2" d="M808 304Q808 284 826 280L832 262L842 280Q852 286 848 298Q844 314 826 316Q810 314 808 304Z"/><path d="M842 288L858 293L843 298Z" fill="#E8A33A"/><path d="M834 286Q842 282 845 290Q842 300 835 296Z" fill="#2b2115"/><circle cx="838" cy="286" r="2" fill="#fff"/></g>`)}
  <path d="${W1}" class="wire"/>
  <g class="cur"><path d="${W1}"/><path d="${W2}"/><path d="${W3}"/><path d="M1356 668H1390V716H1100V792"/><path d="M1066 806H640"/><path d="M590 800H352V690H318V702"/></g>
  <rect x="110" y="646" width="470" height="40" class="wood"/><rect x="110" y="670" width="470" height="16" fill="url(#hx)"/><path d="M100 686H590V700H100Z" class="wood"/>
  ${g('kspring',`<path d="${coilS(322,568,646,13,7)}" class="spring"/>`)}
  ${g('contact',`<path d="M252 646V622H288V646Z" class="brass"/><path d="M262 622V592H278V622Z" class="brass"/><path d="M264 592Q270 584 276 592Z" class="iron"/><g class="spark"><path d="M270 588l-22 -12M270 588l22 -14M270 588l-24 8M270 588l26 6M270 586v-20"/></g>`)}
  ${g('pivot',`<path d="M352 646L368 560H392L408 646Z" class="brass"/><path d="M384 560H392L408 646H392Z" fill="url(#hx)"/>`)}
  <g id="kl" class="rot" style="transform-origin:380px 556px">
   ${g('lever',`<path d="M176 540Q250 536 340 546H420Q520 544 566 548V562H420L340 566Q240 556 176 552Z" class="brass"/><path d="M262 556H278V570Q270 578 262 570Z" class="iron"/><circle cx="380" cy="556" r="11" class="iron"/><path d="M536 520H552V590H536Z" class="brass"/><path d="M528 512H560V522H528Z" class="brass"/><path d="M340 558Q240 550 180 548L176 552Q240 556 340 566H420V560Z" fill="url(#hx)"/>`)}
   ${g('knob',`<path d="M186 542L190 514H214L218 542Z" class="brass"/><path d="M160 514Q160 490 202 488Q244 490 244 514Z" class="ebony"/><path d="M172 504Q184 494 204 494" stroke="#fff" stroke-width="3" fill="none" opacity=".5"/>`)}
  </g>
  <rect x="1160" y="690" width="640" height="36" class="wood"/><rect x="1160" y="712" width="640" height="14" fill="url(#hx)"/>
  ${g('magnet',`<rect x="1218" y="668" width="146" height="22" class="iron"/>`+wind(1230,582,50,78)+wind(1302,582,50,78)+`<g class="field"><path d="M1255 556Q1290 520 1327 556M1240 552Q1290 496 1342 552"/></g>`)}
  ${g('wspring',`<path d="${coilS(1540,556,690,10,11)}" class="spring"/>`)}
  <path d="M1436 690L1446 546H1466L1476 690Z" class="brass"/><path d="M1458 546H1466L1476 690H1462Z" fill="url(#hx)"/>
  ${g('clock',`<path d="M1668 510H1812V690H1668Z" class="brass" opacity=".45"/><g class="gear" id="g1" style="transform-origin:1716px 620px"><path d="${gearPath(1716,620,52,18)}" class="brass"/><circle cx="1716" cy="620" r="30" class="hole"/><path d="M1716 590V650M1686 620H1746" class="ink4"/></g><g class="gear" id="g2" style="transform-origin:1780px 566px"><path d="${gearPath(1780,566,32,11)}" class="iron"/><circle cx="1780" cy="566" r="7" class="ebony"/></g><g class="gear" id="g3" style="transform-origin:1738px 540px"><path d="${gearPath(1738,540,18,8)}" class="copper"/><circle cx="1738" cy="540" r="4" class="ebony"/></g>`)}
  ${g('weight',`<g id="wg"><path d="M1812 566V636" class="ink4"/><path d="M1788 636H1838L1846 690H1780Z" class="iron"/><path d="M1822 636H1838L1846 690H1828Z" fill="url(#hx)"/></g><path d="M1780 548H1812V572" class="ink4"/>`)}
  ${g('reel',`<path d="M1410 690L1428 300H1444L1430 690Z" class="brass" opacity=".9"/><path d="M1436 372Q1500 470 1592 470H1870" class="paper"/><g class="gear" id="g4" style="transform-origin:1436px 296px"><circle cx="1436" cy="296" r="80" class="paperf"/>${[66,54,42,32].map(r=>`<circle cx="1436" cy="296" r="${r}" class="thin"/>`).join('')}<circle cx="1436" cy="296" r="88" class="rim"/>${[0,45,90,135].map(a=>`<path d="M1436 208V384" class="spoke" transform="rotate(${a} 1436 296)"/>`).join('')}<circle cx="1436" cy="296" r="16" class="brass"/></g>`)}
  ${g('rollers',`<g class="gear" id="g5" style="transform-origin:1620px 438px"><circle cx="1620" cy="438" r="29" class="brass"/><circle cx="1620" cy="438" r="20" class="thin"/><path d="M1600 438H1640" class="ink4"/></g><g class="gear" id="g6" style="transform-origin:1738px 438px"><circle cx="1738" cy="438" r="29" class="brass"/><path d="M1718 438H1758M1738 418V458" class="ink4"/></g><g class="gear" id="g7" style="transform-origin:1738px 496px"><circle cx="1738" cy="496" r="22" class="iron"/><path d="M1722 496H1754" class="ink4"/></g>`)}
  <g id="wl" class="rot" style="transform-origin:1456px 540px">
   ${g('wlever',`<path d="M1252 533H1650V547H1252Z" class="brass"/><path d="M1252 541H1650V547H1252Z" fill="url(#hx)"/><circle cx="1456" cy="540" r="10" class="iron"/>`)}
   ${g('armature',`<path d="M1222 540H1360V556H1222Z" class="iron"/><path d="M1222 549H1360V556H1222Z" fill="url(#hx)"/>`)}
   ${g('stylus',`<path d="M1612 536V500L1620 482L1628 500V536Z" class="iron"/><rect x="1606" y="526" width="28" height="12" class="brass"/>`)}
  </g></svg>`;
}
const TG={down:false,run:0,tape:[],pos:0,letters:[],code:'',pin:null};
function tgPress(on){
  if(TG.down===on)return;TG.down=on;const s=$('#s-how');s.classList.toggle('on2',on);
  if(on){TG.run=1.6;TG.tape.push([TG.pos,null]);clearTimeout(TG.lt);TG.t0=performance.now()}
  else{const m=TG.tape.at(-1);if(m)m[1]=TG.pos;TG.code+=performance.now()-TG.t0<(TG.auto?210:220)?'.':'-';TG.run=1.6;clearTimeout(TG.lt);TG.lt=setTimeout(()=>{TG.letters.push([TG.pos,DEMORSE[TG.code]||'?']);TG.code=''},TG.auto?230:640)}
}
function tgHand(on){if(on){stopSend();TG.auto=false;tone(true);click()}else if(TG.down){tone(false);click()}tgPress(on)}
function tgShow(p){const s=$('#s-how');$$('.part',s).forEach(e=>e.classList.toggle('act',e.dataset.p===p));$('#tg').classList.toggle('focus',!!p);$$('#plist button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.p===p));const i=p?PARTS[p]:['Point at any part','Hold the knob, or the space bar, and send your own signal. Watch what each part does.'];$('#pname').textContent=i[0];$('#ptext').textContent=i[1];TG.act=p}
slide('how',{bg:'#EADFC2',tr:'plot',era:['1840s','Engraved technical plate, like the patent drawings of the time'],
  init(el){
    $('#tgwrap').innerHTML=telegraphSVG();
    $('#plist').innerHTML=PORDER.map(p=>`<button data-p="${p}">${PARTS[p][0].replace(/^The /,'').toLowerCase()}</button>`).join('');
    const svg=$('#tg');
    svg.addEventListener('pointerover',e=>{const p=e.target.closest('.part');if(p&&!TG.down)tgShow(p.dataset.p)});
    svg.addEventListener('pointerleave',()=>{if(!TG.down)tgShow(TG.pin)});
    svg.addEventListener('pointerdown',e=>{const p=e.target.closest('.part')?.dataset.p;if(p==='knob'||p==='lever'){e.preventDefault();tgHand(true)}else if(p){TG.pin=TG.pin===p?null:p;tgShow(p)}});
    $$('#plist button').forEach(b=>{b.onpointerenter=()=>tgShow(b.dataset.p);b.onpointerleave=()=>tgShow(TG.pin);b.onfocus=()=>tgShow(b.dataset.p);b.onclick=()=>{TG.pin=TG.pin===b.dataset.p?null:b.dataset.p;tgShow(b.dataset.p)}});
    $('#tgkey').addEventListener('pointerdown',e=>{e.preventDefault();tgHand(true)});addEventListener('pointerup',()=>tgHand(false));addEventListener('pointercancel',()=>tgHand(false));addEventListener('blur',()=>tgHand(false));
    $('#tgsend').onclick=()=>{TG.auto=true;TG.tape=[];TG.letters=[];TG.code='';send('NEWS',{unit:120,down(){tgPress(true)},up(){tgPress(false)}})};
    const wr=$('#tg');let ex=0,to=0;const an=()=>{ex+=(to-ex)*.12;if(Math.abs(to-ex)<.003)ex=to;wr.style.setProperty('--t',ex.toFixed(3));if(ex!==to)requestAnimationFrame(an)};
    $('#tgx').onclick=e=>{to=to?0:1;e.currentTarget.textContent=to?'Put it together':'Take it apart';e.currentTarget.setAttribute('aria-pressed',!!to);noise(.09,900,.4);an()};
    const cv=$('#ptape'),c=cv.getContext('2d');let a=0,wy=0;
    loop('how',(t,dt)=>{
      TG.run=Math.max(0,TG.run-dt);const spin=TG.run>0||['clock','reel','rollers','weight'].includes(TG.act);
      if(TG.run>0||TG.down)TG.pos+=dt*105;if(spin){a+=dt*70;wy=(wy+dt*5)%26}
      [['g1',.4],['g2',-.65],['g3',1.15],['g4',.55],['g5',1.7],['g6',1.7],['g7',-2.2]].forEach(([i,k])=>$('#'+i).style.transform=`rotate(${a*k}deg)`);$('#wg').style.transform=`translateY(${wy}px)`;
      const W=cv.width,X=cv.width-60;c.clearRect(0,0,W,96);c.fillStyle='#F7F0DA';c.fillRect(0,8,W,48);c.strokeStyle='#2b2115';c.lineWidth=2;c.strokeRect(-4,8,W+8,48);
      c.fillStyle='#2b2115';for(const[s,e]of TG.tape){const x1=X-TG.pos+(e??TG.pos),x0=X-TG.pos+s;if(x1>0){c.beginPath();c.roundRect(x0,26,Math.max(12,x1-x0),12,6);c.fill()}}
      c.font='700 34px "Old Standard TT",serif';for(const[p,l]of TG.letters){const x=X-TG.pos+p-34;if(x>-40)c.fillText(l,x,92)}
      c.fillStyle='#8f1d1d';c.beginPath();c.moveTo(X,60);c.lineTo(X-9,78);c.lineTo(X+9,78);c.fill();
    });
    tgShow(null);
  },
  leave(){tgHand(false);clearTimeout(TG.lt)},
  key(e,d){if(e.code!=='Space'||e.target.closest?.('#tgsend,#tgx'))return false;if(d){if(!e.repeat)tgHand(true)}else tgHand(false);return true}});

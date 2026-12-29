/* 지옥 실험: 끝은 있다. 거의 다 갔을 때 처음으로 돌아갈 뿐 */
(function(root){
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)],shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};

/* ===== 억까 달리기: 셈 ===== */
const GY=7,PW=.62,PH=.78;
const STAGES=[
 {w:27,goal:24,gaps:[[8,10]],spk:[14],blk:[],tr:[{k:'hid',x:8,y:4},{k:'pop',at:17.2,x:[18,19]},{k:'pop',at:21.6,x:[22]}],say:'오른쪽 깃발까지만 가면 돼요'},
 {w:31,goal:28,gaps:[[12,14]],spk:[],blk:[[17,5,3]],tr:[{k:'drop',at:4.4,x:5},{k:'drop',at:7.2,x:9},{k:'fall',x:[14,16]},{k:'pop',at:17,x:[18],y:4},{k:'saw',at:20.5,x:29,v:-7},{k:'drop',at:25.6,x:27}],say:'위를 조심하세요. 아래도요'},
 {w:32,goal:27,gaps:[[9,11],[18,20]],spk:[14],blk:[],tr:[{k:'fake',x:22},{k:'hid',x:17,y:4},{k:'run',at:25.4,to:1},{k:'saw',at:25.6,x:31,v:-4.6},{k:'fall',x:[11,12]}],say:'깃발이 보이면 다 온 거예요'},
 {w:33,goal:30,gaps:[[8,10],[14,17],[22,24]],spk:[],blk:[[15,5,1]],tr:[{k:'rev',at:11,to:26},{k:'pop',at:18.6,x:[20]},{k:'wall',at:26.8,x:28},{k:'drop',at:28.4,x:29}],say:'여기부터 왼쪽이 오른쪽이에요'},
 {w:38,goal:34,gaps:[[6,8],[12,15],[25,28]],spk:[18],blk:[[13,5,1],[26,5,1]],tr:[{k:'hid',x:5,y:4},{k:'drop',at:9.4,x:10},{k:'fall',x:[13,13],y:5},{k:'saw',at:16,x:24,v:-5.5},{k:'fake',x:21},{k:'pop',at:28.6,x:[30]},{k:'run',at:32.4,to:22},{k:'pop',at:31,x:[24],b:1},{k:'saw',at:32.6,x:37,v:-5}],say:'마지막 판이에요. 진짜로요'},
 {w:37,goal:33,gaps:[[8,10],[20,22]],spk:[],blk:[],tr:[{k:'cei',x:[4,5,6]},{k:'spr',x:5},{k:'fake',x:13},{k:'cei',x:[16,17,18]},{k:'spr',x:16},{k:'drop',at:18.4,x:19},{k:'pop',at:22.4,x:[24]},{k:'saw',at:25.5,x:36,v:-7.5},{k:'run',at:31.6,to:11},{k:'pop',at:30.8,x:[14]}],say:'사실 두 판 더 있어요'},
 {w:39,goal:35,gaps:[[7,9],[16,19],[27,29]],spk:[23],blk:[[17,5,1]],tr:[{k:'hid',x:6,y:4},{k:'rev',at:10,to:15},{k:'fall',x:[17,17],y:5},{k:'drop',at:20.4,x:21},{k:'cei',x:[24,25,26]},{k:'spr',x:25},{k:'run',at:33.4,to:3},{k:'saw',at:33.6,x:38,v:-4.4},{k:'run',b:1,at:5.2,to:36},{k:'pop',b:1,at:5.4,x:[20]}],say:'이번이 마지막이에요. 이번엔 정말로요'}];
function start(n){const s=STAGES[n];return {n,s,x:1.2,y:GY-PH,vx:0,vy:0,on:true,t:0,dead:'',win:false,goal:s.goal,rev:false,j:false,tr:s.tr.map(q=>({q,on:false,t:0,y:0,x:q.x}))};}
function inGap(g,c){if(g.s.gaps.some(a=>c>=a[0]&&c<a[1]))return true;return g.tr.some(e=>e.q.k==='fall'&&!e.q.y&&e.on&&e.t>.16&&c>=e.q.x[0]&&c<=e.q.x[1]);}
function solid(g,c,r){if(c<0||c>=g.s.w)return r<GY+3;if(r>=GY)return !inGap(g,c);
  for(const b of g.s.blk)if(r===b[1]&&c>=b[0]&&c<b[0]+b[2]&&!g.tr.some(e=>e.q.k==='fall'&&e.q.y===r&&e.on&&e.t>.16&&c>=e.q.x[0]&&c<=e.q.x[1]))return true;
  for(const e of g.tr){if(e.q.k==='hid'&&e.on&&e.q.x===c&&e.q.y===r)return true;if(e.q.k==='wall'&&e.on&&e.t<1.6&&e.q.x===c&&r>=GY-3)return true;}return false;}
function hitBox(g,x,y,w,h){return g.x<x+w&&g.x+PW>x&&g.y<y+h&&g.y+PH>y;}
function step(g,inp,dt){
  if(g.dead||g.win)return;g.t+=dt;let d=(inp.r?1:0)-(inp.l?1:0);if(g.rev)d=-d;g.vx=d*5.4;
  if(inp.j&&!g.j&&g.on){g.vy=-12.4;g.on=false;}if(g.spr>0)g.spr-=dt;else if(!inp.j&&g.vy<-4.5)g.vy=-4.5;g.j=!!inp.j;
  g.vy=Math.min(16,g.vy+33*dt);
  let nx=g.x+g.vx*dt;const r0=Math.floor(g.y+.05),r1=Math.floor(g.y+PH-.02);
  if(g.vx>0){const c=Math.floor(nx+PW);for(let r=r0;r<=r1;r++)if(solid(g,c,r)&&!solid(g,Math.floor(g.x+PW-.001),r)){nx=c-PW-.001;break;}}
  else if(g.vx<0){const c=Math.floor(nx);for(let r=r0;r<=r1;r++)if(solid(g,c,r)&&!solid(g,Math.floor(g.x+.001),r)){nx=c+1.001;break;}}
  g.x=clamp(nx,0,g.s.w-PW);
  let ny=g.y+g.vy*dt;const a=Math.floor(g.x+.04),b=Math.floor(g.x+PW-.04);g.on=false;
  if(g.vy>=0){const r=Math.floor(ny+PH);if(r>Math.floor(g.y+PH-.001)||Math.abs(g.y+PH-r)<.002)for(let c=a;c<=b;c++)if(solid(g,c,r)){ny=r-PH;g.vy=0;g.on=true;break;}}
  else{const r=Math.floor(ny);for(let c=a;c<=b;c++){const e=g.tr.find(e=>e.q.k==='hid'&&!e.on&&e.q.x===c&&e.q.y===r&&g.y>=r+.98);if(e)e.on=true;if(solid(g,c,r)&&g.y>=r+.9){ny=r+1.001;g.vy=1.5;break;}}}
  g.y=ny;const cx=g.x+PW/2;
  for(const e of g.tr){const q=e.q;
    if(!e.on){if(q.k==='fall'){if(g.on&&cx>=q.x[0]&&cx<q.x[1]+1&&Math.abs(g.y+PH-(q.y||GY))<.05)e.on=true;}else if(q.k==='spr'){if(g.on&&cx>=q.x&&cx<q.x+1){e.on=true;g.vy=-17.5;g.on=false;g.j=true;g.spr=.5;}}else if(q.k!=='hid'&&q.k!=='fake'&&q.at!==undefined&&(q.b?cx<=q.at&&g.goal!==g.s.goal:cx>=q.at)){e.on=true;if(q.k==='run')g.goal=q.to;if(q.k==='saw')e.x=q.x;if(q.k==='drop')e.y=-1;}}
    else e.t+=dt;
    if(q.k==='rev')g.rev=e.on&&(g.rev?cx>=q.at-1&&cx<q.to:cx>=q.at&&cx<q.to-2);
    if(q.k==='pop'&&e.on&&e.t>.06)for(const x of q.x)if(hitBox(g,x+.22,(q.y!==undefined?q.y:GY-1)+.42,.56,.58))g.dead='가시';
    if(q.k==='drop'&&e.on&&e.y<GY){e.y+=17*dt;if(e.y<GY-.4&&hitBox(g,q.x+.05,e.y,.9,.9))g.dead='추';}
    if(q.k==='saw'&&e.on){e.x+=q.v*dt;if(e.x>-2&&hitBox(g,e.x+.18,GY-.82,.64,.7))g.dead='톱니';}
    if(q.k==='cei')for(const x of q.x)if(hitBox(g,x+.15,1,.7,1.5))g.dead='천장';
    if(q.k==='fake'&&hitBox(g,q.x+.3,GY-1.6,.4,1.6))g.dead='가짜 깃발';}
  for(const x of g.s.spk)if(hitBox(g,x+.22,GY-.58,.56,.58))g.dead='가시';
  if(g.y>GY+3)g.dead='구덩이';
  if(!g.dead&&hitBox(g,g.goal+.25,GY-1.7,.5,1.7))g.win=true;}
root.RUN={STAGES,start,step,solid,GY,PW,PH};

/* ===== 올라가기: 셈 ===== */
const TW=300,TP=20,TG=950,TVX=158,tv=c=>-(250+c*440);
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function fly(ps,x,y,vx,vy,cb){let t=0;while(t<4){t+=1/60;vy+=TG/60;const oy=y;x+=vx/60;y+=vy/60;if(x<0){x=0;vx=-vx;}if(x>TW-TP){x=TW-TP;vx=-vx;}
  if(vy>0)for(let i=0;i<ps.length;i++){const p=ps[i];if(oy+TP<=p.y&&y+TP>=p.y&&x+TP>p.x+3&&x<p.x+p.w-3)return {i,x};}}return null;}
function build(lv){const r=rng(20261229),ps=[{x:0,y:0,w:TW}],N=30;let guard=0;
  while(ps.length<=N&&guard++<4000){const a=ps[ps.length-1],k=ps.length/N,w=[92,76,64][lv]-k*[22,22,20][lv],y=a.y-(74+r()*52),x=r()*(TW-w),c=a.x+a.w/2;
    if(Math.abs(x+w/2-c)<52&&a.w<TW)continue;const p={x,y,w,k:ps.length>5&&r()<.22?'ice':ps.length>9&&r()<.2?'soft':''},all=ps.concat(p),ix=all.length-1;let ok=0,tot=0;
    for(let s=0;s<=4;s++)for(const d of[-1,1])for(let q=0;q<=20;q++){const sx=a.x+(a.w-TP)*s/4,h=fly(all,sx,a.y-TP,d*TVX,tv(q/20));tot++;if(h&&h.i===ix)ok++;}
    if(ok/tot<[.05,.035,.025][lv])continue;ps.push(p);}
  const t=ps[ps.length-1];t.k='';t.w=Math.max(t.w,70);t.x=Math.min(t.x,TW-t.w);return ps;}
root.TOWER={build,fly,tv,TW,TP,TVX,TG};
if(typeof document==='undefined')return;

/* ===== 그리기 도움 ===== */
const css=n=>getComputedStyle(document.documentElement).getPropertyValue(n).trim()||'#1f2a44';
function canvas(host,h){const c=document.createElement('canvas');c.className='cv';host.appendChild(c);const x=c.getContext('2d');const o={c,x,w:0,h:0,fit(){const W=c.clientWidth||host.clientWidth||320,H=typeof h==='function'?h(W):h,d=Math.min(2,window.devicePixelRatio||1);if(o.w!==W||o.h!==H){o.w=W;o.h=H;c.width=W*d;c.height=H*d;c.style.height=H+'px';}x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);}};return o;}
function face(x,cx,cy,r,mad){x.fillStyle='#f0a24a';x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.fillStyle=x.strokeStyle='#2a2320';x.lineWidth=Math.max(1.4,r*.16);x.beginPath();x.arc(cx-r*.36,cy-r*.05,r*.13,0,7);x.arc(cx+r*.36,cy-r*.05,r*.13,0,7);x.fill();x.beginPath();x.moveTo(cx-r*.65,cy-r*.48);x.lineTo(cx-r*.15,cy-r*(mad?.24:.42));x.moveTo(cx+r*.65,cy-r*.48);x.lineTo(cx+r*.15,cy-r*(mad?.24:.42));x.moveTo(cx-r*.32,cy+r*.45);x.lineTo(cx+r*.32,cy+r*(mad?.45:.4));x.stroke();}
const spike=(x,l,t,s)=>{x.beginPath();x.moveTo(l+s*.08,t+s);x.lineTo(l+s*.5,t+s*.35);x.lineTo(l+s*.92,t+s);x.fill();};
function holdBtn(b,dn,up){let on=false;const d=e=>{if(e&&e.cancelable)e.preventDefault();if(on)return;on=true;b.classList.add('dn');dn();},u=()=>{if(!on)return;on=false;b.classList.remove('dn');up&&up();};
  b.addEventListener('pointerdown',d);for(const k of['pointerup','pointercancel','pointerleave','lostpointercapture'])b.addEventListener(k,u);b.addEventListener('contextmenu',e=>e.preventDefault());return{d,u};}
function keys(api,map){const f=e=>{if(e.target.closest&&e.target.closest('input'))return;const m=map[e.key];if(!m)return;e.preventDefault();if(e.type==='keydown'){if(!e.repeat)m.d();}else m.u();};document.addEventListener('keydown',f);document.addEventListener('keyup',f);api.end(()=>{document.removeEventListener('keydown',f);document.removeEventListener('keyup',f);});}
window.HK={canvas,holdBtn,keys,face,css};
const E=window.EXPS,add=(id,t,d,ic,mount,o)=>E.push(Object.assign({id,t,d,ic,mount,hell:1},o||{}));

add('run','억까 달리기','깃발까지 가세요. 함정은 없어요.','<path d="M5 21V4M5 5h12l-3 4 3 4H5"/>',(el,api)=>{
  let n=0,g=start(0),acc=0,die=0,deaths=0,wait=0;const NS=api.lv?7:5;const inp={l:0,r:0,j:0};
  const cv=canvas(el,w=>clamp(w*.62,150,Math.min(300,innerHeight*.46)));
  el.insertAdjacentHTML('beforeend','<div class="pad"><button class="b" aria-label="왼쪽"><svg class="i" viewBox="0 0 24 24"><path d="M15 5l-8 7 8 7z" fill="currentColor"/></svg></button><button class="b" aria-label="오른쪽"><svg class="i" viewBox="0 0 24 24"><path d="M9 5l8 7-8 7z" fill="currentColor"/></svg></button><button class="b hot">점프</button></div>');
  const b=el.querySelectorAll('.pad .b'),L=holdBtn(b[0],()=>inp.l=1,()=>inp.l=0),Rr=holdBtn(b[1],()=>inp.r=1,()=>inp.r=0),J=holdBtn(b[2],()=>inp.j=1,()=>inp.j=0);
  keys(api,{ArrowLeft:L,ArrowRight:Rr,a:L,d:Rr,ArrowUp:J,' ':J,w:J});
  const head=()=>api.head(`${n+1}판 / ${n<5?5:NS} · 죽은 횟수 ${deaths}`);head();api.say(STAGES[0].say);
  const LINE={가시:['가시는 원래 거기 있었어요. 아마도','땅을 너무 믿으셨네요'],추:['하늘에서 추가 떨어질 수도 있죠','고개를 드셨어야죠'],톱니:['저건 저도 못 봤어요','톱니가 먼저 지나갈게요'],'가짜 깃발':['깃발이라고 다 깃발은 아니에요','그 깃발은 장식이에요'],천장:['발밑에 용수철이 있었네요','천장까지 배웅해 드렸어요'],구덩이:['방금 그 벽돌, 안 보였죠?','땅이 있다고는 안 했어요']};
  api.tick(dt=>{if(wait>0){wait-=dt;if(wait<=0){g=start(n);head();}}else{acc=Math.min(.1,acc+dt);while(acc>=1/60){acc-=1/60;step(g,inp,1/60);if(g.dead||g.win)break;}
      if(g.dead){deaths++;die=1;wait=.55;api.fail(pick(LINE[g.dead]),5);if(api.lv===2&&n>0&&deaths%(api.mad?3:5)===0){n--;api.say((api.mad?'세':'다섯')+' 번 죽어서 앞 판으로 돌아가요');}head();}
      else if(g.win){n++;if(n>=NS){n=NS-1;return api.win();}wait=.5;api.say(STAGES[n].say);}}
    draw();});
  function draw(){cv.fit();const x=cv.x,s=cv.h/9.2,vw=cv.w/s,cam=clamp(g.x-vw*.36,0,Math.max(0,g.s.w-vw)),X=c=>(c-cam)*s,ink=css('--ink'),hot=css('--hot'),soft=css('--soft');
    x.fillStyle=soft;x.fillRect(0,0,cv.w,cv.h);x.fillStyle=ink;const c0=Math.floor(cam)-1,c1=Math.ceil(cam+vw)+1;
    for(let c=c0;c<=c1;c++)for(let r=0;r<10;r++)if(c>=0&&c<g.s.w&&solid(g,c,r)){x.fillRect(X(c)-.5,r*s,s+1,s+1);if(r===GY||r<GY){x.fillStyle='#5d9a5b';if(r===GY&&!solid(g,c,r-1))x.fillRect(X(c)-.5,r*s,s+1,s*.16);x.fillStyle=ink;}}
    x.fillStyle=hot;for(const c of g.s.spk)spike(x,X(c),(GY-1)*s,s);
    for(const e of g.tr){const q=e.q;if(q.k==='pop'&&e.on)for(const c of q.x)spike(x,X(c),((q.y!==undefined?q.y:GY-1)+Math.max(0,.6-e.t*8))*s,s);
      if(q.k==='drop'&&e.on&&e.y<GY-.2){x.fillStyle=ink;x.fillRect(X(q.x)+s*.05,e.y*s,s*.9,s*.8);x.fillStyle=css('--bg');x.font=`700 ${s*.34}px sans-serif`;x.textAlign='center';x.fillText('10t',X(q.x)+s/2,(e.y+.54)*s);x.fillStyle=hot;}
      if(q.k==='saw'&&e.on){x.save();x.translate(X(e.x)+s/2,(GY-.46)*s);x.rotate(e.t*-9);x.fillStyle='#8b929c';x.beginPath();for(let i=0;i<16;i++){const a=i/16*6.283,rr=(i%2?.34:.5)*s;x.lineTo(Math.cos(a)*rr,Math.sin(a)*rr);}x.fill();x.fillStyle=soft;x.beginPath();x.arc(0,0,s*.13,0,7);x.fill();x.restore();x.fillStyle=hot;}
      if(q.k==='cei'){x.fillStyle=hot;for(const c of q.x){x.beginPath();x.moveTo(X(c)+s*.08,s);x.lineTo(X(c)+s*.5,s*2.4);x.lineTo(X(c)+s*.92,s);x.fill();}x.fillStyle=ink;x.fillRect(X(q.x[0]),0,s*q.x.length,s);x.fillStyle=hot;}if(q.k==='spr'&&e.on){x.strokeStyle='#8b929c';x.lineWidth=s*.1;x.beginPath();for(let i=0;i<5;i++)x.lineTo(X(q.x)+s*(i%2?.8:.2),(GY-i*.2)*s);x.stroke();}
      if(q.k==='fake')flag(q.x);if(q.k==='rev'){x.fillStyle=ink;x.font=`700 ${s*.42}px sans-serif`;x.textAlign='center';x.fillText('← 반대 →',X(q.at)+s,(GY-2.6)*s);x.fillStyle=hot;}}
    flag(g.goal);face(x,X(g.x)+PW*s/2,(g.y+PH/2)*s,s*.42,!!g.dead);
    function flag(c){x.fillStyle=ink;x.fillRect(X(c)+s*.42,(GY-1.8)*s,s*.1,s*1.8);x.fillStyle=hot;x.beginPath();x.moveTo(X(c)+s*.52,(GY-1.8)*s);x.lineTo(X(c)+s*1.2,(GY-1.45)*s);x.lineTo(X(c)+s*.52,(GY-1.1)*s);x.fill();}}
  el.__run={get g(){return g;},inp};
},{q:1});

add('tower','올라가기','꾹 눌렀다 떼면 뛰어요. 떨어지면 떨어진 만큼 내려가요.','<path d="M4 20h5v-5h5v-5h5V5"/><path d="M6 10V4M3.500 6.500L6 4l2.500 2.500"/>',(el,api)=>{
  const ps=build(api.lv),top=ps[ps.length-1].y,M=-100/top,sv=api.save('tower'+api.key);let x=sv.x??140,y=sv.y??-TP,vx=0,vy=0,air=false,ch=0,dir=0,hold=0,slide=0,softT=0,acc=0,camY=y,peak=sv.m||0,from=y,mad=0,on=sv.p||0,net=0;
  if(!ps[on]||Math.abs(ps[on].y-TP-y)>2){on=0;x=140;y=-TP;}if(sv.t)api.time(sv.t);
  const cv=canvas(el,w=>clamp(innerHeight*.5,180,430));
  el.insertAdjacentHTML('beforeend','<div class="pad two"><button class="b"><svg class="i" viewBox="0 0 24 24"><path d="M15 5l-8 7 8 7z" fill="currentColor"/></svg> 왼쪽</button><button class="b">오른쪽 <svg class="i" viewBox="0 0 24 24"><path d="M9 5l8 7-8 7z" fill="currentColor"/></svg></button></div>');
  const b=el.querySelectorAll('.pad .b'),m=v=>Math.max(0,Math.round(-(v+TP)*M));
  const dn=d=>()=>{if(air||hold)return;dir=d;hold=1;ch=0;},up=d=>()=>{if(!hold||dir!==d)return;hold=0;if(ch<.12){x=clamp(x+d*7,0,TW-TP);const p=ps[on];if(x+TP<p.x+3||x>p.x+p.w-3){air=true;vx=d*40;vy=0;from=y;}return;}air=true;vx=d*TVX;vy=tv(clamp((ch-.12)/.88,0,1));from=y;ch=0;};
  const A=holdBtn(b[0],dn(-1),up(-1)),B=holdBtn(b[1],dn(1),up(1));keys(api,{ArrowLeft:A,ArrowRight:B,a:A,d:B});
  const keep=()=>{Object.assign(sv,{x,y,p:on,m:peak,t:api.now()});api.store();};api.end(()=>{if(!air&&!done)keep();});let done=false;
  const nets=[[25,50,75],[50],[]][api.lv],head=()=>api.head(`${m(y)}m · 최고 ${peak}m`);head();api.say(on?'아까 그 자리예요. 도망간 줄 알았어요':'꼭대기는 100m예요');
  const L=['방금까지의 노력이 바람이 됐네요','중력은 쉬는 날이 없어요','내려가는 건 정말 잘하시네요','아까 그 발판, 다시 보니 반갑죠?','힘 조절이 아쉬웠어요. 아주 조금요','여기 경치도 나쁘지 않아요','오를 때는 한참이더니 내려올 때는 금방이네요'];
  function land(i){const p=ps[i],a=m(from),c=m(y);air=false;vx=vy=0;on=i;softT=0;slide=p.k==='ice'?(dir||1)*105:0;
    if(i===ps.length-1){done=true;sv.x=sv.y=sv.p=sv.t=undefined;peak=100;sv.m=100;api.store();return api.win();}
    if(c>peak)peak=c;if(a-c>=8){mad=1.2;api.fail(a-c>=30?`${a-c}m를 내려오셨어요. ${pick(L)}`:pick(L),Math.min(26,6+(a-c)*.4));}keep();head();}
  function sub(dt){if(!air){if(hold)ch=Math.min(1,ch+dt/1.0);
      if(slide){x=clamp(x+slide*dt,0,TW-TP);slide*=Math.pow(.12,dt);if(Math.abs(slide)<8)slide=0;}
      const p=ps[on];if(p.k==='soft'){softT+=dt;if(softT>2.6){air=true;hold=0;vx=0;vy=0;from=y;p.off=3;}}
      if(!air&&(x+TP<p.x+3||x>p.x+p.w-3)){air=true;hold=0;vx=slide*.6;vy=0;from=y;}return;}
    const k=-y*M,wind=k>(api.mad?10:70)?Math.sin(api.now()*.7)*[0,16,30][api.lv]:0;vy=Math.min(900,vy+TG*dt);const oy=y;x+=(vx+wind)*dt;y+=vy*dt;if(x<0){x=0;vx=-vx;}if(x>TW-TP){x=TW-TP;vx=-vx;}
    if(vy>0)for(let i=0;i<ps.length;i++){const p=ps[i];if(p.off>0)continue;if(oy+TP<=p.y&&y+TP>=p.y&&x+TP>p.x+3&&x<p.x+p.w-3){y=p.y-TP;return land(i);}}
    if(vy>0)for(const h of nets){const ny=-h/M-TP;if(m(peak?-(peak/M)-TP:0)>=h&&oy+TP<=ny+TP&&y+TP>ny+TP&&h>=0){let i=0;for(let k=0;k<ps.length;k++)if(ps[k].y>=ny-1)i=k;y=ps[i].y-TP;x=clamp(x,ps[i].x,ps[i].x+ps[i].w-TP);api.say(`${h}m 그물이 받아 줬어요. 한 번 봐 드린 거예요`);return land(i);}}}
  api.tick(dt=>{if(done)return;acc=Math.min(.1,acc+dt);while(acc>=1/60&&!done){acc-=1/60;sub(1/60);}for(const p of ps)if(p.off>0)p.off-=dt;mad-=dt;camY+=(y-camY)*Math.min(1,dt*(air&&vy>300?14:6));draw();});
  function draw(){cv.fit();const c=cv.x,s=Math.min(cv.w/TW,1.5),ox=(cv.w-TW*s)/2,oy=cv.h*.6,Y=v=>oy+(v-camY)*s,ink=css('--ink'),sub=css('--sub'),line=css('--line'),hot=css('--hot');
    c.fillStyle=css('--soft');c.fillRect(0,0,cv.w,cv.h);c.fillStyle=css('--card');c.fillRect(ox,0,TW*s,cv.h);c.font='700 11px sans-serif';c.textAlign='left';
    for(let h=0;h<=100;h+=5){const yy=Y(-h/M);if(yy<-10||yy>cv.h+10)continue;c.fillStyle=line;c.fillRect(ox,yy,TW*s,1);c.fillStyle=sub;c.fillText(h+'m',ox+4,yy-3);if(nets.includes(h)&&peak>=h){c.strokeStyle='#3a8a5c';c.setLineDash([4,4]);c.strokeRect(ox,yy,TW*s,.5);c.setLineDash([]);}}
    ps.forEach((p,i)=>{const yy=Y(p.y);if(yy<-20||yy>cv.h+20||p.off>0)return;c.fillStyle=i===ps.length-1?hot:p.k==='ice'?'#7fb7d4':p.k==='soft'?'#c79a62':ink;const j=p.k==='soft'&&on===i&&!air?Math.sin(softT*40)*Math.min(2,softT):0;c.fillRect(ox+(p.x+j)*s,yy,p.w*s,i?8*s:cv.h);});
    const q=hold?ch*4:0;face(c,ox+(x+TP/2)*s,Y(y+TP/2)+q,(TP/2+1)*s,mad>0||hold);
    if(hold&&ch>.12){const f=clamp((ch-.12)/.88,0,1);c.fillStyle=line;c.fillRect(ox+(x-6)*s,Y(y-14),32*s,5);c.fillStyle=hot;c.fillRect(ox+(x-6)*s,Y(y-14),32*s*f,5);}}
  el.__t={ps,put(i){on=i;const p=ps[i];x=p.x+p.w/2-TP/2;y=p.y-TP;air=false;},go(d,c){(d<0?A:B).d();ch=.12+c*.88;(d<0?A:B).u();},get s(){return{x,y,on,air,peak};}};
},{q:1,long:1});

add('wire','전선 통과','공을 끌어서 끝까지. 벽에 닿으면 처음부터예요.','<path d="M4 6h10a3 3 0 0 1 0 6H9a3 3 0 0 0 0 6h11"/><circle cx="4" cy="6" r="1.600"/>',(el,api)=>{
  const MAP=[[[30,40],[270,40],[270,110],[60,110],[60,180],[270,180],[270,262]],[[30,30],[30,250],[95,250],[95,60],[160,60],[160,250],[225,250],[225,60],[272,60]],[[30,260],[30,40],[250,40],[250,220],[90,220],[90,100],[185,100],[185,160]]];
  let n=0,x=0,y=0,drag=null,seg=[],tot=0,t=0,best=0;const W0=[40,34,30][api.lv],r=8;el.innerHTML='<svg class="wire" viewBox="0 0 300 300"><g class="wl"></g><circle class="wg" r="11"/><circle class="wb" r="8"/></svg><p class="goal">화면 아무 데나 대고 끌면 공이 따라와요</p>';
  const s=el.querySelector('svg'),wl=el.querySelector('.wl'),ball=el.querySelector('.wb'),end=el.querySelector('.wg');
  const load=()=>{const p=MAP[n];seg=[];tot=0;for(let i=1;i<p.length;i++){const l=Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1]);seg.push([p[i-1],p[i],tot,l]);tot+=l;}end.setAttribute('cx',p[p.length-1][0]);end.setAttribute('cy',p[p.length-1][1]);reset();api.head(`${n+1} / 3번째 전선`);paint();};
  const reset=()=>{[x,y]=MAP[n][0];drag=null;pos();},pos=()=>{ball.setAttribute('cx',x);ball.setAttribute('cy',y);};
  const width=d=>{const k=d/tot;let w=W0-(k>.72?[8,8,6][api.lv]:k>.4?4:0);if(api.lv&&k>.72)w-=1+Math.sin(t*2.6)*[0,2,2.5][api.lv];return w;};
  const paint=()=>{let h='';for(const[a,b,d,l]of seg){const c=Math.max(1,Math.round(l/40));for(let i=0;i<c;i++){const p=i/c,q=(i+1)/c;h+=`<path d="M${a[0]+(b[0]-a[0])*p} ${a[1]+(b[1]-a[1])*p}L${a[0]+(b[0]-a[0])*q} ${a[1]+(b[1]-a[1])*q}" stroke-width="${width(d+l*(p+q)/2).toFixed(1)}"/>`;}}wl.innerHTML=h;};
  const near=(px,py)=>{let m=1e9,at=0;for(const[a,b,d,l]of seg){const u=clamp(((px-a[0])*(b[0]-a[0])+(py-a[1])*(b[1]-a[1]))/(l*l),0,1),q=Math.hypot(px-a[0]-(b[0]-a[0])*u,py-a[1]-(b[1]-a[1])*u);if(q<m-.01){m=q;at=d+l*u;}}return[m,at];};
  const P=e=>{const b=s.getBoundingClientRect();return[(e.clientX-b.left)/b.width*300,(e.clientY-b.top)/b.height*300];};
  function dead(at,m){const k=at/tot;drag=null;best=Math.max(best,k);s.classList.remove('bz');void s.getBoundingClientRect();s.classList.add('bz');reset();api.fail(m||(k>.9?`${Math.floor(k*100)}%까지 갔는데요. 끝이 보였는데요`:k>.6?'거기가 제일 좁은 데였어요':pick(['지지직. 벽이에요','손을 떠셨네요','처음부터 다시 갈게요'])),6+k*14);}
  function move(nx,ny){const c=Math.max(1,Math.ceil(Math.hypot(nx-x,ny-y)/3)),ox=x,oy=y;for(let i=1;i<=c;i++){x=ox+(nx-ox)*i/c;y=oy+(ny-oy)*i/c;const[m,at]=near(x,y);if(m>width(at)/2-r+2)return dead(at);if(Math.hypot(x-+end.getAttribute('cx'),y-+end.getAttribute('cy'))<9){n++;drag=null;if(n>=3){pos();return api.win();}api.say(pick(['하나 통과. 다음 건 더 길어요','잘하셨어요. 그래서 하나 더 드려요']));return load();}}pos();}
  s.onpointerdown=e=>{if(e.cancelable)e.preventDefault();drag=P(e);if(s.setPointerCapture)try{s.setPointerCapture(e.pointerId);}catch(_){}};
  s.onpointermove=e=>{if(!drag)return;const p=P(e),dx=p[0]-drag[0],dy=p[1]-drag[1];drag=p;move(x+dx,y+dy);};
  s.onpointerup=s.onpointercancel=()=>{if(!drag)return;drag=null;if(api.lv===2&&near(x,y)[1]>30){dead(near(x,y)[1],'손을 떼면 처음부터예요. 말씀드렸죠? 지금요');}};
  let pt=0;api.tick(dt=>{t+=dt;if(!api.lv)return;pt+=dt;if(pt>.08){pt=0;paint();if(!drag)return;const[m,at]=near(x,y);if(m>width(at)/2-r+2)dead(at,'가만히 있었는데 벽이 왔어요');}});load();
  el.__wire={go(){for(let k=0;k<3;k++){const p=MAP[n],a=n;if(!p)break;for(let i=1;i<p.length&&n===a;i++)move(p[i][0],p[i][1]);}},move};
},{q:1});

add('count','백까지 세기','시키는 대로만 하세요. 틀리면 0부터예요.','<path d="M6 7l3-2v14M14 6h5v5h-5zM14 14h5v5h-5z"/>',(el,api)=>{
  const N=api.mad?130:[40,70,100][api.lv];let n=0,c=null,left=0,got=0;el.innerHTML='<div class="huge" data-n>0</div><p class="cmd"></p><div class="cbar"><i></i></div><div class="cbs"></div>';
  const o=el.querySelector('[data-n]'),q=el.querySelector('.cmd'),bs=el.querySelector('.cbs'),bar=el.querySelector('.cbar i');
  const T=()=>[2.6,2.1,1.75][api.lv]*(1-.25*n/N);
  const deal=()=>{const r=Math.random();got=0;const plain=n<5||r<.52;
    if(plain)c={t:'누르세요',b:['누르기'],ok:0,k:1};
    else if(r<.68)c={t:'누르지 마세요',b:['누르기'],ok:-1,k:0};
    else if(r<.76)c={t:'두 번 누르세요',b:['누르기'],ok:0,k:2};
    else if(r<.86){const b=shuf(['빨강','남색']),w=pick(b);c={t:`${w}을 누르세요`.replace('색을','색을'),b,ok:b.indexOf(w),k:1,col:shuf(['hot','ink'])};}
    else if(r<.94){const s=shuf([0,1]),w=pick([0,1]);c={t:w?'큰 단추를 누르세요':'작은 단추를 누르세요',b:['이것','이것'],ok:s.indexOf(w),k:1,size:s};}
    else c={t:`${n+1} 다음 숫자를 누르세요`,b:null,ok:0,k:1};
    if(!c.b){const a=n+2;c.b=shuf([a,a-1]);c.ok=c.b.indexOf(a);}
    q.textContent=c.t;q.classList.toggle('no',c.ok<0);bs.innerHTML=c.b.map((t,i)=>`<button type="button" class="b ${c.col?c.col[i]:c.b.length===1?'hot':''} ${c.size?(c.size[i]?'lg':'sm2'):''}" data-i="${i}">${t}</button>`).join('');left=c.max=n?(c.ok<0?1.1:T()):1e6;api.head(`${n} / ${N}`);o.textContent=n;};
  const ok=()=>{n++;if(n>=N){o.textContent=N;return api.win();}if(n===N-1)api.say('하나 남았어요. 긴장하지 마세요');else if(n%25===0)api.say(`${n}. 여기서 틀리면 정말 아깝겠네요`);deal();};
  const bad=m=>{const w=n;n=api.lv?0:Math.max(0,n-10);api.fail(w>N*.8?`${w}까지 셌는데요. ${m}`:m,5+w*.22);deal();};
  bs.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-i]');if(!b)return;if(e.cancelable)e.preventDefault();tap(+b.dataset.i);});bs.addEventListener('click',e=>{const b=e.target.closest('[data-i]');if(b&&e.detail===0)tap(+b.dataset.i);});
  function tap(i){if(c.ok<0)return bad('누르지 말라고 했어요');if(i!==c.ok)return bad(c.col?'글자를 읽으셔야죠. 색 말고요':'그거 말고요');got++;if(got>=c.k)ok();}
  api.tick(dt=>{left-=dt;bar.style.width=clamp(left/c.max*100,0,100)+'%';if(left<=0)c.ok<0?ok():bad(c.k===2&&got===1?'한 번만 누르셨어요':'너무 늦었어요');});deal();
  el.__c={get c(){return c;},tap,get n(){return n;}};
});

add('ten','정확히 10초','10초라고 생각할 때 멈추세요. 3초부터는 안 보여 드려요.','<circle cx="12" cy="13" r="7.500"/><path d="M12 9v4l2.500 2M9.500 2.500h5"/>',(el,api)=>{
  const tol=[.15,.1,.08][api.lv],need=api.mad?3:api.lv===2?2:1;let on=false,t=0,ok=0,near=0;el.innerHTML='<div class="huge" data-t>0.00</div><p class="goal"></p><button class="b hot wide tall">시작</button>';
  const o=el.querySelector('[data-t]'),g=el.querySelector('.goal'),b=el.querySelector('button');g.innerHTML=`허용 오차 <b>${tol.toFixed(2)}초</b>`;api.head(need>1?`${need}번 연달아 (${ok}번 맞음)`:'한 번만 맞추면 돼요');
  const stop=()=>{on=false;b.textContent='다시';o.textContent=t.toFixed(2);const d=t-10,a=Math.abs(d);if(a<=tol){ok++;api.head(`${need}번 연달아 (${ok}번 맞음)`);if(ok>=need)return api.win();return api.say('맞았어요. 우연이 아닌지 한 번 더요');}
    ok=0;if(a<.3)near++;api.fail(a<.2?`${a.toFixed(2)}초 차이예요. 눈 한 번 깜빡할 시간이에요`:a<.6?(d>0?'조금만 빨리 누르지 그러셨어요':'조금만 더 참지 그러셨어요'):d>0?`${t.toFixed(1)}초예요. 주무셨나요?`:`${t.toFixed(1)}초예요. 급한 일 있으세요?`,a<.3?11:6);api.head(need>1?`${need}번 연달아 (0번 맞음)`:`아깝게 놓친 횟수 ${near}`);};
  b.onclick=()=>{if(on)return stop();on=true;t=0;b.textContent='멈춤';};
  api.tick(dt=>{if(!on)return;t+=dt;o.textContent=t<3?t.toFixed(2):api.lv?(((t*1.37+Math.sin(t*3))%19).toFixed(2)):'?';o.classList.toggle('lie',t>=3&&!!api.lv);if(t>30)stop();});
  el.__ten={set(v){t=v;},b};
});

add('pairs','짝 맞추기','같은 얼굴 두 장을 찾으세요. 카드는 가만히 있어요. 아마도.','<rect x="4" y="5" width="7" height="10" rx="1.500"/><rect x="13" y="9" width="7" height="10" rx="1.500"/>',(el,api)=>{
  const PN=[6,8,8][api.lv],M=['M8 15q4 3 8 0','M8 16h8','M8 16.500q4-3 8 0','M9 15.500q3 2 6 0'],B=['','<path d="M7 9l3 1M17 9l-3 1"/>'];
  const svg=k=>`<svg viewBox="0 0 24 24"><circle cx="12" cy="12.500" r="9.500"/><path d="${M[k%4]}"/>${B[k>>2]}<circle class="e" cx="9" cy="11.500" r="1"/><circle class="e" cx="15" cy="11.500" r="1"/></svg>`;
  let cs=shuf([...Array(PN*2).keys()].map(i=>({k:i>>1,id:i,ok:false}))),open=[],miss=0,lock=false,late=0;el.innerHTML='<div class="prs"></div>';const box=el.firstChild;box.style.setProperty('--n',PN===6?4:4);
  const pos=i=>[i%4,Math.floor(i/4)];
  box.innerHTML=cs.map(c=>`<button type="button" data-id="${c.id}" aria-label="카드"><i>?</i>${svg(c.k)}</button>`).join('');
  const lay=()=>{cs.forEach((c,i)=>{const b=box.querySelector(`[data-id="${c.id}"]`),[x,y]=pos(i);b.style.transform=`translate(${x*100}%,${y*100}%)`;b.className=c.ok?'ok up':open.includes(c)?'up':'';});box.style.aspectRatio='4/'+Math.ceil(PN*2/4);api.head(`맞춘 짝 ${cs.filter(c=>c.ok).length/2} / ${PN}`);};lay();
  const swap=(a,b)=>{[cs[a],cs[b]]=[cs[b],cs[a]];lay();};
  function mess(){const h=cs.map((c,i)=>c.ok?-1:i).filter(i=>i>=0);if(h.length<3)return;const[a,b]=shuf(h);swap(a,b);api.rage(5);api.say(pick(['두 장이 자리를 바꿨어요. 보셨죠?','카드가 심심했나 봐요','방금 그 카드, 거기 없어요']));}
  box.onclick=e=>{const b=e.target.closest('[data-id]');if(!b||lock)return;const c=cs.find(c=>c.id===+b.dataset.id);if(c.ok||open.includes(c))return;open.push(c);lay();if(open.length<2)return;lock=true;const[p,q]=open;
    if(p.k===q.k){api.later(()=>{p.ok=q.ok=true;open=[];lock=false;const left=cs.filter(c=>!c.ok).length;if(!left)return api.win();
        if(api.lv&&left===2&&late<api.lv){late++;const o=shuf(cs.filter(c=>c.ok));const z=o[0],w=cs.find(c=>c!==z&&c.k===z.k);z.ok=w.ok=false;const v=cs.map((c,i)=>c.ok?-1:i).filter(i=>i>=0);lay();api.later(()=>{swap(v[0],v[2]);swap(v[1],v[3]);},400);api.fail('한 짝 남기고 풀이 떨어져서 두 장이 뒤집혔어요',12);return;}lay();},320);}
    else{miss++;api.later(()=>{open=[];lock=false;lay();if(miss%3===0&&api.lv)mess();else{api.fail(pick(['다른 얼굴이에요. 비슷하긴 했어요','방금 본 카드였는데요','아까 거기 있었잖아요']),3);}},620);}};
  el.__p=()=>cs;
});

add('cancel','구독 해지하기','양말 정기구독을 해지하세요. 단추 하나면 돼요.','<path d="M8 3v8l-4 5a3 3 0 0 0 4.500 4L15 14V3zM8 7h7"/>',(el,api)=>{
  const S=[['정말 해지하시겠어요?','양말이 회원님을 기다리고 있어요.',['해지할게요',1],['아니요, 계속 받을게요',0]],
   ['떠나시는 이유를 골라 주세요','고르신 이유에 따라 양말을 더 보내 드릴 수 있어요.',['양말이 너무 많아서',1],['양말이 너무 적어서',0],['그냥 눌러 봤어요',0]],
   ['잠깐, 혜택을 드릴게요','지금 취소를 취소하시면 왼쪽 양말을 한 짝 더 드려요.',['혜택을 포기할게요',1],['혜택 받기',0]],
   ['취소를 진행할까요?','‘취소’를 누르면 취소가 취소돼요.',['확인',1],['취소',0]],
   ['해지하지 않는 데 동의하지 않으시나요?','천천히 읽어 보세요.',['네',1],['아니요',0]],
   ['상담원이 말리고 싶어 해요','상담원은 10년 동안 양말만 보았어요.',['괜찮아요, 그냥 해지할게요',1],['괜찮아요, 그냥 둘게요',0]],
   ['아래 문장을 확인해 주세요','나는 양말 없이도 살 수 있다고 생각하지 않지 않는다.',['맞아요',1],['틀려요',0]],
   ['남은 양말은 어떻게 할까요?','이미 출발한 양말 24켤레가 있어요.',['돌려보내기',1],['두 배로 받기',0],['이웃에게 구독 선물하기',0]],
   ['마지막 확인이에요','해지를 원하지 않으시면 ‘해지 안 함’을 누르지 마세요. 해지를 원하시면 그 반대의 반대로 하세요.',['해지함',1],['해지 안 함',0]],
   ['진짜 마지막 확인이에요','다음 단추 가운데 회색이 아닌 것은 누르지 마세요.',['해지',1,'g'],['해지',0,'h']]];
  let i=0,w=0,sel;const M=['구독이 1년 연장됐어요. 감사합니다','양말 등급이 올라갔어요','계속 받기로 하셨군요. 처음 화면으로 모실게요','방금 그 단추는 구독 단추였어요'];
  const draw=()=>{const s=S[i],b=shuf(s.slice(2));sel=s;w=[0,1.6,2.6][api.lv];el.innerHTML=`<div class="cc"><small>해지 절차 ${i+1}단계</small><h3>${s[0]}</h3><p>${s[1]}</p>${b.map(q=>`<button type="button" class="b ${q[2]?(q[2]==='h'?'hot':'gray'):q[1]?'gray':'hot'}" data-k="${q[1]}">${q[0]}</button>`).join('')}</div>`;api.head('단추 하나면 돼요');};
  const block=()=>{for(const b of el.querySelectorAll('.gray')){b.disabled=w>0;b.dataset.w=w>0?Math.ceil(w):'';}};
  el.onclick=e=>{const b=e.target.closest('[data-k]');if(!b||b.disabled)return;if(b.dataset.k==='1'){i++;if(i>=S.length)return api.win();if(i===7)api.say('거의 다 왔어요. 거의요');draw();block();}
    else{const k=i;i=api.lv?0:Math.max(0,i-2);api.fail(pick(M),6+k*1.6);draw();block();}};
  api.tick(dt=>{if(w>0){w-=dt;block();}});draw();block();
});

add('mosq','모기 잡기','불을 켜면 숨어요. 불을 끄면 와요.','<ellipse cx="12" cy="13" rx="2" ry="5"/><path d="M12 9C7 4 4 7 10 11M12 9c5-5 8-2 2 2M12 8V4M10 15l-4 4M14 15l4 4"/>',(el,api)=>{
  let lit=true,got=0,need=[2,3,4][api.lv],show=0,mx=0,my=0,bites=0,wait=0,ac=null,osc,gain,lfo,twin=false;
  el.innerHTML='<div class="mroom lit"><svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice"><rect x="24" y="24" width="70" height="54" class="fr"/><path d="M24 78l24-26 16 14 12-10 18 22" class="fr"/><path d="M214 20h74v80h-74zM251 20v80M214 60h74" class="fr"/><path d="M30 220v-62q0-14 14-14h120q14 0 14 14v62M30 178h148" class="fr"/><path d="M230 220v-60h56v60M230 184h56" class="fr"/></svg><button type="button" class="mq" aria-label="모기"><svg viewBox="0 0 24 24"><ellipse cx="12" cy="13" rx="1.800" ry="5"/><path d="M12 9C7 4 4 7 10 11M12 9c5-5 8-2 2 2M10 15l-4 4M14 15l4 4M12 8V5"/></svg></button><b class="slap">짝</b></div><button class="b hot wide" data-l>불 끄기</button>';
  const room=el.querySelector('.mroom'),mq=el.querySelector('.mq'),b=el.querySelector('[data-l]'),slap=el.querySelector('.slap'),VIS=[1.5,1.05,.8][api.lv];
  const head=()=>api.head(`잡은 모기 ${got} / ${need} · 물린 데 ${bites}`);head();api.say('불을 끄고 소리가 가까워지면 켜세요');
  const snd=v=>{if(!api.sound())return;try{if(!ac){ac=new(window.AudioContext||window.webkitAudioContext)();osc=ac.createOscillator();osc.type='sawtooth';osc.frequency.value=560;lfo=ac.createOscillator();lfo.frequency.value=6;const lg=ac.createGain();lg.gain.value=26;lfo.connect(lg);lg.connect(osc.frequency);const f=ac.createBiquadFilter();f.type='bandpass';f.frequency.value=900;gain=ac.createGain();gain.gain.value=0;osc.connect(f);f.connect(gain);gain.connect(ac.destination);osc.start();lfo.start();}if(ac.state==='suspended')ac.resume();gain.gain.setTargetAtTime(v,ac.currentTime,.12);}catch(e){}};
  api.end(()=>{try{ac&&ac.close();}catch(e){}});
  const place=()=>{mx=8+Math.random()*84;my=10+Math.random()*78;mq.style.left=mx+'%';mq.style.top=my+'%';mq.style.rotate=R(0,359)+'deg';};
  function light(v){lit=v;room.classList.toggle('lit',v);b.textContent=v?'불 끄기':'불 켜기';if(v){snd(0);if(wait>.9){place();mq.classList.add('on');show=VIS;}else{mq.classList.remove('on');api.fail('켜자마자 조용해졌어요. 다시 꺼 볼까요?',4);}wait=0;}else{mq.classList.remove('on');wait=0;show=0;}}
  b.onclick=()=>light(!lit);
  room.addEventListener('pointerdown',e=>{if(!lit)return api.say('깜깜해서 허공을 쳤어요');const r=room.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100,d=Math.hypot((x-mx)*r.width/100,(y-my)*r.height/100);slap.style.left=x+'%';slap.style.top=y+'%';slap.classList.remove('on');void slap.offsetWidth;slap.classList.add('on');
    if(show>0&&(d<26||!r.width)){show=0;mq.classList.remove('on');if(api.lv&&got===need-1&&!twin){twin=true;need++;got++;head();return api.say('잡았어요! 그런데 소리가 아직 나네요. 두 마리였어요');}got++;head();if(got>=need)return api.win();api.say(pick(['한 마리 잡았어요. 가족이 있었네요','잡았어요. 친구를 부르러 간 모기가 있어요']));}
    else if(show>0){show=.12;api.fail(pick(['벽만 때렸어요','손바닥이 아프죠?','바람 때문에 날아갔어요']),7);}});
  api.tick(dt=>{if(!lit){wait+=dt;snd(Math.min(.06,wait*.022));if(wait>5.5){bites++;head();api.fail(pick(['물렸어요. 발가락 마디요','물렸어요. 손이 안 닿는 등이에요','물렸어요. 새끼손가락이에요']),9);wait=.4;}}
    else if(show>0){show-=dt;if(show<=0){mq.classList.remove('on');api.fail(pick(['숨었어요. 방금 거기 있었는데요','눈을 깜빡이셨죠?']),5);}}});
  el.__m={light,hit(){const e=new Event('pointerdown');e.clientX=0;e.clientY=0;room.dispatchEvent(e);},wait(v){wait=v;}};
},{q:1});

add('sticker','스티커 떼기','왼쪽으로 천천히 당기세요. 빠르면 찢어져요.','<path d="M4 5h16v9l-6 6H4zM20 14h-6v6"/>',(el,api)=>{
  const N=[2,3,4][api.lv],LIM=[330,240,185][api.lv];let n=0,p=0,rub=0,drag=null,lt=0,v=0,rips=0;const TX=['반값 할인','특가 9,900원','이 스티커를 떼지 마세요','또 있었습니다'];
  el.innerHTML='<div class="stk"><div class="res2"></div><div class="lab"><b></b></div><span class="curl"></span></div><div class="cbar sp"><i></i></div><p class="goal">속도 막대가 끝까지 차면 찢어져요</p>';
  const box=el.querySelector('.stk'),lab=el.querySelector('.lab'),curl=el.querySelector('.curl'),res=el.querySelector('.res2'),bar=el.querySelector('.cbar i'),tx=lab.querySelector('b');
  const draw=()=>{lab.style.clipPath=`inset(0 ${p*100}% 0 0)`;curl.style.left=(100-p*100)+'%';curl.style.display=rub>0?'none':'';lab.style.display=rub>0?'none':'';res.style.opacity=rub>0?clamp(rub,.15,1):0;tx.textContent=TX[Math.min(3,n)];api.head(rub>0?'남은 끈끈이를 문지르세요':`뗀 스티커 ${n} / ${N}`);};draw();
  function rip(){rips++;const k=p;p=0;rub=1;drag=null;api.fail(k>.85?'다 떼고 끝에서 찢어졌어요':pick(['찌익. 반만 떨어졌어요','하얀 종이만 남았어요','너무 급하셨어요']),7+k*12);draw();}
  function next(){n++;p=0;if(n>=N)return api.win();api.say(n===N-1?'밑에 하나 더 붙어 있어요. 이게 마지막일까요?':'떼고 나니 밑에 하나 더 있어요');draw();}
  box.onpointerdown=e=>{if(e.cancelable)e.preventDefault();drag=[e.clientX,e.clientY];lt=performance.now();if(box.setPointerCapture)try{box.setPointerCapture(e.pointerId);}catch(_){}};
  box.onpointermove=e=>{if(!drag)return;const dx=drag[0]-e.clientX,dy=drag[1]-e.clientY,now=performance.now(),dt=Math.max(4,now-lt)/1000;lt=now;drag=[e.clientX,e.clientY];pull(dx,Math.hypot(dx,dy),dt);};
  function pull(dx,len,dt){if(rub>0){rub-=len/2600;if(rub<=0){rub=0;api.say('깨끗해졌어요. 이제 처음부터 다시 떼세요');}return draw();}
    v+=(len/dt-v)*Math.min(1,dt*14);if(dx>0)p=clamp(p+dx/((box.clientWidth||300)*1.6),0,1);if(v>LIM)return rip();if(p>=1)return next();draw();}
  box.onpointerup=box.onpointercancel=()=>{if(!drag)return;drag=null;if(api.lv&&p>.12&&rub<=0){p=Math.max(0,p-[0,.18,.35][api.lv]);api.fail('손을 떼니 다시 붙었어요',4);draw();}};
  api.tick(dt=>{if(!drag)v*=Math.pow(.02,dt);else if(performance.now()-lt>80)v*=Math.pow(.05,dt);bar.style.width=clamp(v/LIM*100,0,100)+'%';});
  el.__s={pull,get rub(){return rub;}};
},{q:1});
})(typeof window!=='undefined'?window:globalThis);

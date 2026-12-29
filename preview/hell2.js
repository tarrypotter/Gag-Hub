/* 지옥 실험 둘째 묶음: 가만히 있기, 빗자루, 쌓기, 주차, 뽑기, 통과 단추 */
(function(root){
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)],shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};

/* ===== 주차: 셈 ===== */
const PK={W:300,H:250,L:26,CL:40,CW:21,
 lots(n,lv){const w=[37,34,32][lv]-n*1.5,up=n%2===0,x=[165,120,205][n],y=up?6:192,cars=[];for(let i=-4;i<=4;i++)if(i){const cx=x+Math.sign(i)*(w/2+PK.CW/2+2)+(i-Math.sign(i))*(PK.CW+15);if(cx>14&&cx<286)cars.push({x:cx,y:up?28:222,a:Math.PI/2+(lv===2&&Math.abs(i)===1?.035*Math.sign(i)*(n%2?1:-1):0)});}
   for(let i=0;i<6;i++){const cx=30+i*48;cars.push({x:cx,y:up?222:28,a:Math.PI/2});}return{slot:{x,y:up?4:200,w,h:46,up},cars,start:{x:34,y:up?146:104,a:0}};},
 box(c){const co=Math.cos(c.a),s=Math.sin(c.a),o=[];for(const[u,v]of[[1,1],[1,-1],[-1,-1],[-1,1]])o.push([c.x+co*u*PK.CL/2-s*v*PK.CW/2,c.y+s*u*PK.CL/2+co*v*PK.CW/2]);return o;},
 hit(A,B){for(const P of[A,B])for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],nx=b[1]-a[1],ny=a[0]-b[0];let m=1e9,M=-1e9,n=1e9,N=-1e9;for(const p of A){const d=p[0]*nx+p[1]*ny;m=Math.min(m,d);M=Math.max(M,d);}for(const p of B){const d=p[0]*nx+p[1]*ny;n=Math.min(n,d);N=Math.max(N,d);}if(M<n||N<m)return false;}return true;},
 step(c,g,st,dt){const v=g*52,b=PK.L/2;let rx=c.x-Math.cos(c.a)*b,ry=c.y-Math.sin(c.a)*b;c.a+=v/PK.L*Math.tan(st)*dt;rx+=Math.cos(c.a)*v*dt;ry+=Math.sin(c.a)*v*dt;c.x=rx+Math.cos(c.a)*b;c.y=ry+Math.sin(c.a)*b;},
 bad(c,lot){const b=PK.box(c);for(const p of b)if(p[0]<1||p[0]>299||p[1]<1||p[1]>249)return'벽';for(const o of lot.cars)if(Math.abs(o.x-c.x)<48&&Math.abs(o.y-c.y)<48&&PK.hit(b,PK.box(o)))return'차';return'';},
 ok(c,lot){const s=lot.slot,b=PK.box(c);let d=Math.abs(((c.a%Math.PI)+Math.PI)%Math.PI-Math.PI/2);return d<.13&&b.every(p=>p[0]>s.x-s.w/2-1&&p[0]<s.x+s.w/2+1&&p[1]>s.y-3&&p[1]<s.y+s.h+3);}};
root.PARK=PK;if(typeof document==='undefined')return;
const{canvas,holdBtn,keys,face,css}=root.HK,E=root.EXPS,add=(id,t,d,ic,mount,o)=>E.push(Object.assign({id,t,d,ic,mount,hell:1,nw:1},o||{}));

add('still','가만히 있기','아무것도 누르지 마세요. 끝나면 저절로 넘어가요.','<circle cx="12" cy="12" r="8.500"/><path d="M9.500 9v6M14.500 9v6"/>',(el,api)=>{
  const N=api.mad?120:[25,45,70][api.lv];let t=N,nx=5,fake=false,px=null,lock=null,stop=false;
  el.innerHTML='<div class="huge" data-t></div><p class="goal">손을 떼고 기다리기만 하면 돼요</p><div class="tmp"></div>';const o=el.querySelector('[data-t]'),box=el.querySelector('.tmp');
  const T=[['지금 누르면 바로 통과',1],['화면이 곧 꺼져요. 누르면 켜져 있어요',1],['아직 계시면 눌러 주세요',1],['남은 시간 절반으로 줄이기',1],['이 단추는 눌러도 괜찮아요',1],['소리가 커지는 중이에요. 끄기',1],['새 메시지 1개. 회원님 얘기 같아요',1],['방금 누르셨나요? 아니면 눌러 주세요',1],['무료 통과권이 도착했어요. 받기',1],['잠깐, 등이 가렵지 않으세요?',0],['코끝을 만지고 싶어질 거예요',0]];
  const L=['가만히만 있으면 됐는데요','누르지 말라는 말, 어디가 어려우셨어요?','손가락이 말을 안 듣죠?','단추가 있다고 다 누르는 건 아니에요'];
  const reset=(m,w)=>{const was=N-t;t=N;nx=4+Math.random()*3;fake=false;box.innerHTML='';el.classList.remove('dkk');api.fail(m||(was>N*.8?`${Math.ceil(N-was)}초 남기고 누르셨어요. ${pick(L)}`:pick(L)),6+was/N*18);};
  const touch=e=>{if(stop||api.paused())return;const q=e.target.closest&&e.target.closest('.rh,.nav,.gv,.calm,#sheet,.bn,.bo');if(q)return;reset(fake?'끝나면 저절로 넘어간다고 했어요. 아직 안 끝났고요':e.type==='keydown'?'글쇠도 누르는 거예요':'');};
  const mv=e=>{if(e.pointerType!=='mouse'||api.lv<2||stop||api.paused())return;if(!px)return px=[e.clientX,e.clientY];if(Math.hypot(e.clientX-px[0],e.clientY-px[1])>60){px=null;reset('마우스도 가만히 있어야 해요');}};
  setTimeout(()=>{if(!stop){document.addEventListener('pointerdown',touch,true);document.addEventListener('keydown',touch,true);document.addEventListener('pointermove',mv,true);}},350);
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(l=>{lock=l;if(stop)l.release();}).catch(()=>{});}catch(e){}
  api.end(()=>{stop=true;document.removeEventListener('pointerdown',touch,true);document.removeEventListener('keydown',touch,true);document.removeEventListener('pointermove',mv,true);try{lock&&lock.release();}catch(e){}});
  const bait=()=>{const[m,b]=pick(T);box.innerHTML=b?`<button type="button" class="b hot" tabindex="-1">${m}</button>`:`<p>${m}</p>`;box.style.setProperty('--x',R(-18,18)+'%');};
  api.tick(dt=>{if(stop)return;const slow=t<10&&api.lv?(t<3?.45:.7):1;t-=dt*slow;nx-=dt;if(nx<=0&&!fake){nx=(api.lv===2?4:6)+Math.random()*4;bait();}
    if(!fake&&t<4.5&&api.lv){fake=true;box.innerHTML='<button type="button" class="b hot wide" tabindex="-1">다 됐어요! 확인을 눌러 주세요</button>';box.style.setProperty('--x','0%');}
    o.textContent=fake&&t>1?'0':Math.max(0,Math.ceil(t));if(t<=0){stop=true;api.win();}});
  el.__st={get t(){return t;},set t(v){t=v;}};
},{q:1});

add('broom','빗자루 세우기','손바닥 위에서 넘어지지 않게 좌우로 끌어 주세요.','<path d="M12 3v11M8 14h8l1 6H7zM10 17v3M14 17v3"/>',(el,api)=>{
  const N=api.mad?40:[12,20,30][api.lv],G=api.mad?700:[400,520,620][api.lv],LN=150;let x=150,vx=0,to=150,th=.04,w=0,t=0,g=3,down=0,sn=false,drag=null,best=0;
  const cv=canvas(el,W=>clamp(innerHeight*.42,190,330));el.insertAdjacentHTML('beforeend','<p class="goal">화면 아무 데나 대고 좌우로 끌면 손이 따라와요</p>');const c=cv.c;
  const X=e=>{const b=c.getBoundingClientRect();return(e.clientX-b.left)/(b.width||300)*300;};
  c.addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();drag=X(e);try{c.setPointerCapture(e.pointerId);}catch(_){}});c.addEventListener('pointermove',e=>{if(drag===null)return;const n=X(e);to=clamp(to+(n-drag)*1.15,14,286);drag=n;});for(const k of['pointerup','pointercancel'])c.addEventListener(k,()=>drag=null);
  let kl=0,kr=0;keys(api,{ArrowLeft:{d:()=>kl=1,u:()=>kl=0},ArrowRight:{d:()=>kr=1,u:()=>kr=0}});
  const sub=dt=>{to=clamp(to+(kr-kl)*260*dt,14,286);const nv=clamp((to-x)*13,-900,900),a=clamp((nv-vx)*18,-5200,5200);vx+=a*dt;x=clamp(x+vx*dt,14,286);w+=(G*Math.sin(th)-a*Math.cos(th)*.75)/LN*dt;w*=1-.25*dt;th+=w*dt;};
  let ac=0;api.tick(dt=>{if(down>0){down-=dt;if(down<=0){x=to=150;vx=w=0;th=(Math.random()<.5?-1:1)*.05;t=0;sn=false;g=3;}return draw();}
    ac=Math.min(.1,ac+dt);while(ac>=1/120){ac-=1/120;sub(1/120);}t+=dt;g-=dt;if(g<=0){g=[5,3.2,2.2][api.lv]*(.6+Math.random()*.8);w+=(Math.random()<.5?-1:1)*(api.mad?.42:[.18,.3,.4][api.lv]);if(Math.random()<.4)api.say(pick(['창문이 열려 있었나 봐요','바람이 조금 불어요','누가 지나갔어요']));}
    if(api.lv&&!sn&&t>N*.82){sn=true;w+=(Math.random()<.5?-1:1)*[0,.6,.75][api.lv];api.say('연구원이 재채기를 했어요');}
    api.head(`${Math.min(N,t).toFixed(1)}초 / ${N}초`);if(t>=N)return api.win();if(Math.abs(th)>1.15){down=.8;best=Math.max(best,t);api.fail(t>N*.8?`${(N-t).toFixed(1)}초만 더 버티면 됐는데요`:pick(['와장창. 빗자루도 쉬고 싶었나 봐요','넘어지는 쪽으로 따라가셔야 해요','초등학생 때는 잘하셨을 텐데요']),6+t/N*16);}draw();});
  function draw(){cv.fit();const q=cv.x,s=cv.w/300,by=cv.h-34*Math.min(1.2,s),k=Math.min(s,(cv.h-70)/LN),ink=css('--ink'),hx=x*s;q.fillStyle=css('--soft');q.fillRect(0,0,cv.w,cv.h);q.save();q.translate(hx,by);q.rotate(th);q.strokeStyle='#a87a45';q.lineCap='round';q.lineWidth=7*Math.min(1.3,k);q.beginPath();q.moveTo(0,0);q.lineTo(0,-LN*k*.78);q.stroke();q.fillStyle='#e0b14e';q.beginPath();q.moveTo(-9*k,-LN*k*.76);q.lineTo(9*k,-LN*k*.76);q.lineTo(20*k,-LN*k*1.08);q.lineTo(-20*k,-LN*k*1.08);q.fill();q.strokeStyle='#b98a2f';q.lineWidth=1.5;for(let i=-2;i<3;i++){q.beginPath();q.moveTo(i*3.5*k,-LN*k*.78);q.lineTo(i*8*k,-LN*k*1.07);q.stroke();}q.fillStyle='#c93a2b';q.fillRect(-10*k,-LN*k*.79,20*k,5*k);q.restore();
    q.fillStyle='#f0b98a';q.strokeStyle=ink;q.lineWidth=2;q.beginPath();q.roundRect?q.roundRect(hx-26,by,52,15,7):q.rect(hx-26,by,52,15);q.fill();q.stroke();q.beginPath();q.rect(hx-9,by+15,18,40);q.fill();q.stroke();}
  el.__b={ai(){if(down>0)return;const z=th+.75*(x-150)/LN,zd=w+.75*vx/LN;to=clamp(150+(z+.15*z+.6*zd)*LN/.75,14,286);},get th(){return th;}};
},{q:1});

add('stack','상자 쌓기','눌러서 떨어뜨리세요. 어긋난 만큼 잘려요.','<path d="M5 15h14v5H5zM7 10h11v5H7zM9 5h7v5H9z"/>',(el,api)=>{
  const N=api.mad?22:[10,14,18][api.lv],BH=20;let st=[],cur=null,fall=[],down=0,cam=0,ph=0,lock=0;const cv=canvas(el,W=>clamp(innerHeight*.44,200,350));el.insertAdjacentHTML('beforeend','<button type="button" class="b hot wide tall">떨어뜨리기</button>');
  const next=()=>{const p=st[st.length-1],n=st.length;let w=p.w;if(api.lv&&n===N)w=Math.max(12,w*.7);cur={x:n%2?-w:300,w,v:(n%2?1:-1)*([105,125,140][api.lv]+n*[5,7,9][api.lv]),tw:api.lv&&n>4?1+Math.random()*1.4:9e9};ph=0;api.head(`${n-1}층 / ${N}층`);if(api.lv&&n===N)api.say('마지막 상자는 조금 작아요. 남는 게 그것뿐이었어요');};
  const init=()=>{st=[{x:85,w:130}];fall=[];cam=0;next();};init();
  function drop(){if(down>0||!cur||lock>0)return;const p=st[st.length-1],a=Math.max(p.x,cur.x),b=Math.min(p.x+p.w,cur.x+cur.w),y=st.length;if(b-a<3){fall.push({x:cur.x,w:cur.w,y,v:0});const n=y-1;down=1.1;cur=null;for(const[i,q]of st.entries())if(i)fall.push({x:q.x,w:q.w,y:i,v:-Math.random()*60,s:(Math.random()-.5)*90});st=st.slice(0,1);return api.fail(n>=N-2?`${n}층이었어요. ${N}층까지 ${N-n}층 남았었고요`:pick(['와르르. 처음부터 쌓을게요','허공에 놓으셨어요','하나가 빗나가니 다 싫어졌대요']),6+n/N*18);}
    let l=a,w=b-a;if(Math.abs(cur.x-p.x)<[4,2.5,1.5][api.lv]){l=p.x;w=Math.min(cur.w,p.w);}else{if(cur.x<p.x)fall.push({x:cur.x,w:p.x-cur.x,y,v:0,s:-30});if(cur.x+cur.w>p.x+p.w)fall.push({x:p.x+p.w,w:cur.x+cur.w-p.x-p.w,y,v:0,s:30});api.rage(1.5);}
    st.push({x:l,w});if(api.mad&&st.length%6===0&&w>26){st[st.length-1].w=w*.86;api.say('비에 젖어서 상자가 조금 줄었어요');}if(st.length>N){cur=null;return api.win();}lock=.12;next();}
  const b=el.querySelector('button');b.addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();drop();});b.addEventListener('click',e=>{if(e.detail===0)drop();});cv.c.addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();drop();});keys(api,{' ':{d:drop,u(){}}});
  api.tick(dt=>{lock-=dt;if(down>0){down-=dt;if(down<=0)init();}if(cur){cur.tw-=dt;if(cur.tw<=0){cur.tw=.7+Math.random()*1.6;cur.v*=Math.random()<.5?-1:Math.random()<.5?1.35:.7;cur.v=Math.sign(cur.v)*clamp(Math.abs(cur.v),70,330);}cur.x+=cur.v*dt;if(cur.x>300-cur.w*.3)cur.v=-Math.abs(cur.v);if(cur.x<-cur.w*.7)cur.v=Math.abs(cur.v);}
    for(const f of fall){f.v+=700*dt;f.y-=f.v*dt/BH;f.x+=(f.s||0)*dt;}fall=fall.filter(f=>f.y>-14);cam+=(Math.max(0,st.length-5)-cam)*Math.min(1,dt*6);draw();});
  function draw(){cv.fit();const q=cv.x,s=Math.min(cv.w/300,1.5),ox=(cv.w-300*s)/2,H=BH*Math.min(1.25,cv.h/230),Y=i=>cv.h-20-(i-cam)*H-H,col=i=>['#d9a45b','#c98f45','#e2b571','#b97f3a'][((i%4)+4)%4];q.fillStyle=css('--soft');q.fillRect(0,0,cv.w,cv.h);q.fillStyle=css('--ink');q.fillRect(0,Y(-1)-0,cv.w,cv.h);const box=(x,w,i,c)=>{q.fillStyle=c;q.fillRect(ox+x*s,Y(i),w*s,H-1.5);q.fillStyle='rgba(60,35,10,.28)';q.fillRect(ox+(x+w/2)*s-3,Y(i),6,H-1.5);};
    st.forEach((b,i)=>box(b.x,b.w,i,col(i)));for(const f of fall)box(f.x,f.w,f.y,'#c98f45');if(cur)box(cur.x,cur.w,st.length+.35,css('--hot'));}
  el.__k={ai(){const p=st[st.length-1];if(cur&&Math.abs(cur.x+(cur.w-p.w)/2-p.x)<4)drop();}};
},{q:1});

add('park','주차하기','초록 칸에 반듯하게 넣으세요. 닿으면 처음부터예요.','<path d="M5 12l2-5h10l2 5v6H5zM5 12h14M8 15v0M16 15v0M7 18v2M17 18v2"/>',(el,api)=>{
  const NR=api.mad?3:[1,2,3][api.lv];let n=0,lot,car,inn=0,down=0,hk=9;const inp={f:0,b:0};
  const cv=canvas(el,W=>Math.min(W*250/300,innerHeight*.46));el.insertAdjacentHTML('beforeend','<label class="whl"><span>핸들</span><input type="range" class="rng" min="-100" max="100" value="0" aria-label="핸들"></label><div class="pad two"><button class="b">후진</button><button class="b">전진</button></div>');
  const r=el.querySelector('input'),b=el.querySelectorAll('.pad .b'),B=holdBtn(b[0],()=>inp.b=1,()=>inp.b=0),F=holdBtn(b[1],()=>inp.f=1,()=>inp.f=0);let kl=0,kr=0;keys(api,{ArrowUp:F,ArrowDown:B,ArrowLeft:{d:()=>kl=1,u:()=>kl=0},ArrowRight:{d:()=>kr=1,u:()=>kr=0}});
  const load=()=>{lot=PK.lots(n,api.lv);car={...lot.start};inn=0;hk=9;r.value=0;api.head(`${n+1} / ${NR}번째 자리`);};load();
  const HK=['빵빵. 뒤에 차가 기다려요','빵! 뒤차 운전자가 내렸어요','뒤차가 창문을 내렸어요. 한숨 소리가 들려요','한 번에 못 넣으면 다들 쳐다봐요'];
  api.tick(dt=>{if(down>0){down-=dt;if(down<=0){if(api.lv===2)n=0;load();}return draw();}if(kl||kr)r.value=+r.value+(kr-kl)*170*dt;const g=inp.f-inp.b;let k=dt;while(k>0&&g){const d=Math.min(k,1/60);k-=d;PK.step(car,g,+r.value/100*.62,d);const m=PK.bad(car,lot);if(m){down=1;B.u();F.u();return api.fail(m==='벽'?'벽을 긁었어요. 범퍼도 같이요':pick(['옆 차 주인이 걸어오고 있어요','콩. 들으셨어요? 저는 들었어요','연락처를 남기고 처음부터 할게요']),10+n*4),draw();}}
    hk-=dt;if(hk<=0&&api.lv){hk=6+Math.random()*6;api.say(pick(HK));api.rage(3);}
    if(!g&&PK.ok(car,lot)){inn+=dt;if(inn>.7){n++;if(n>=NR){n=NR-1;return api.win();}api.say(pick(['거긴 경차 전용이래요. 더 좁은 자리로 갈게요','문이 안 열리네요. 다른 자리로 갈게요']));load();}}else inn=0;draw();});
  function draw(){cv.fit();const q=cv.x,s=Math.min(cv.w/300,cv.h/250),ox=(cv.w-300*s)/2;q.fillStyle=css('--soft');q.fillRect(0,0,cv.w,cv.h);q.save();q.translate(ox,0);q.scale(s,s);q.fillStyle='#565c66';q.fillRect(0,0,300,250);const z=lot.slot;q.fillStyle=inn>0?'#59b27c':'rgba(89,178,124,.45)';q.fillRect(z.x-z.w/2,z.y,z.w,z.h);q.strokeStyle='#fff';q.lineWidth=1.5;q.strokeRect(z.x-z.w/2,z.y,z.w,z.h);
    const C=(c,col,me)=>{q.save();q.translate(c.x,c.y);q.rotate(c.a);q.fillStyle=col;q.beginPath();q.roundRect?q.roundRect(-20,-10.5,40,21,5):q.rect(-20,-10.5,40,21);q.fill();q.fillStyle='rgba(20,25,35,.75)';q.fillRect(4,-8,6,16);q.fillRect(-14,-7.5,4,15);if(me){q.fillStyle='#ffe9a0';q.fillRect(17.5,-8.5,2.5,4);q.fillRect(17.5,4.5,2.5,4);const st=+r.value/100*.62;q.fillStyle='#111';for(const v of[-11.5,8.5]){q.save();q.translate(11,v+1.5);q.rotate(st);q.fillRect(-4,-1.8,8,3.6);q.restore();}}q.restore();};
    lot.cars.forEach((c,i)=>C(c,['#9aa3ae','#c9cdd3','#7d8794','#b9a98d'][i%4]));C(car,'#e0574a',1);q.restore();}
  el.__pk={get lot(){return lot;},get car(){return car;},set(v){Object.assign(car,v);}};
},{q:1});

add('claw','인형 뽑기','꾹 눌러서 옮기고 떼면 내려가요. 가짜 돈이라 괜찮아요.','<path d="M12 3v6M8 13l4-4 4 4M8 13v4l2 1M16 13v4l-2 1"/>',(el,api)=>{
  const NEED=[1,1,2][api.lv],TOL=[13,10,8][api.lv],EV=api.mad?9:[3,5,7][api.lv];let st='idle',x=40,vx=0,y=0,g=null,good=0,cash=0,got=0,slip=0,lip=api.lv,t=0;
  let ps=[110,158,205,252].map((v,i)=>({x:v+R(-8,8),k:i,y:0,vy:0,r:Math.random()*.6-.3}));
  const cv=canvas(el,W=>clamp(innerHeight*.42,190,320));el.insertAdjacentHTML('beforeend','<button type="button" class="b hot wide tall">꾹 눌러서 옮기기</button>');const b=el.querySelector('button.tall');
  const head=()=>api.head(`쓴 돈 ${cash.toLocaleString()}원 · 뽑은 인형 ${got} / ${NEED}`);head();
  const H=holdBtn(b,()=>{if(st!=='idle')return;st='move';cash+=500;head();b.textContent='떼면 내려가요';},()=>{if(st==='move')st='coast';});keys(api,{' ':H});
  const near=()=>ps.reduce((a,p)=>Math.abs(p.x-x)<Math.abs(a.x-x)?p:a,ps[0]);
  function land(p,nx,m,n){p.x=clamp(nx,64,268);p.vy=0;p.fall=1;g=null;api.fail(m,n);}
  api.tick(dt=>{t+=dt;for(const p of ps)if(p.fall){p.vy+=5*dt;p.y=Math.max(0,p.y-p.vy*dt);if(!p.y){p.fall=0;p.vy=0;}}
    if(st==='move'){vx=Math.min(95,vx+260*dt);x+=vx*dt;if(x>272){x=272;st='coast';}}
    else if(st==='coast'){vx*=Math.pow(.004,dt);x=Math.min(275,x+vx*dt);if(vx<5){vx=0;st='down';b.textContent='내려가는 중';}}
    else if(st==='down'){y=Math.min(1,y+dt*.95);if(y>=1){const p=near(),d=Math.abs(p.x-x);t=0;st='grab';if(d<TOL){good++;g=p;p.dx=p.x-x;const strong=good>=EV;slip=strong?-1:.12+Math.random()*.75;if(strong)good=0;}else{g=null;if(d<TOL+14)p.x=clamp(p.x+(p.x>x?7:-7),64,268);}}}
    else if(st==='grab'){if(t>.45){st='up';if(!g)api.fail(pick(['허공을 꼭 쥐었어요','살짝 스쳤어요. 인형이 웃네요','손끝만 닿았어요']),6);}}
    else if(st==='up'){y=Math.max(0,y-dt*.8);if(g){g.y=1-y;if(slip>0&&slip<.35&&1-y>slip*2)land(g,g.x+R(-6,6),pick(['들자마자 놓쳤어요. 집게가 힘이 없대요','집게가 인형을 쓰다듬고 놔줬어요']),8);}if(!y)st='back';}
    else if(st==='back'){x-=88*dt;const k=(272-x)/232;if(g){g.x=x+g.dx+Math.sin(t*7)*2;g.y=1;if(slip>=.35&&x<62+(slip-.35)/.4*110)land(g,Math.max(66,g.x),g.x<100?'출구 바로 앞에서 떨어졌어요. 다음엔 되겠죠? 다들 그래요':'옮기다가 떨어졌어요. 조금 가까워지긴 했어요',12);}
      if(x<=34){x=34;if(g){if(lip>0){lip--;return land(g,70,'출구 턱에 맞고 도로 들어갔어요. 진짜로요',20),st='idle',b.textContent='꾹 눌러서 옮기기',draw();}ps=ps.filter(p=>p!==g);g=null;got++;head();if(got>=NEED)return api.win();api.say('하나 뽑았어요! 짝꿍도 뽑아 달래요');}st='idle';b.textContent='꾹 눌러서 옮기기';}}
    draw();});
  function draw(){cv.fit();const q=cv.x,s=Math.min(cv.w/300,1.5),ox=(cv.w-300*s)/2,ink=css('--ink'),fl=cv.h-26,X=v=>ox+v*s,R0=17*Math.min(s,cv.h/220),top=20,cy=top+16+y*(fl-R0*1.5-top-16);q.fillStyle=css('--soft');q.fillRect(0,0,cv.w,cv.h);q.fillStyle=ink;q.fillRect(0,fl,cv.w,30);q.fillRect(0,0,cv.w,9);q.fillStyle=css('--bg');q.fillRect(X(10),fl,44*s,30);q.fillStyle=css('--hot');q.fillRect(X(54),fl-20,5,22);q.fillStyle=css('--sub');q.font='700 12px sans-serif';q.textAlign='center';q.fillText('출구',X(32),fl-6);
    ps.forEach(p=>{const py=p===g?cy+R0*1.1:fl-R0-p.y*(fl-R0*2-top-16);q.save();q.translate(X(p.x),py);q.rotate(p===g?Math.sin(t*7)*.12:p.r);const c=['#e58f8b','#7fb59a','#8fa9d6','#d8b45c'][p.k];q.fillStyle=c;for(const e of[-1,1]){q.beginPath();q.arc(e*R0*.68,-R0*.74,R0*.38,0,7);q.fill();}q.beginPath();q.arc(0,0,R0,0,7);q.fill();q.fillStyle='#2a2320';for(const e of[-1,1]){q.beginPath();q.arc(e*R0*.36,-R0*.08,R0*.1,0,7);q.fill();}q.lineWidth=1.8;q.strokeStyle='#2a2320';q.beginPath();q.arc(0,R0*.18,R0*.26,.3,2.84);q.stroke();q.restore();});
    q.strokeStyle=ink;q.lineWidth=2.5;q.beginPath();q.moveTo(X(x),8);q.lineTo(X(x),cy);q.stroke();q.lineWidth=4;q.lineCap='round';const o=(st==='grab'&&t>.15)||st==='up'||st==='back'?.55:1;for(const e of[-1,1]){q.beginPath();q.moveTo(X(x),cy);q.lineTo(X(x)+e*R0*1.05*o,cy+R0*.65);q.lineTo(X(x)+e*R0*.7*o,cy+R0*1.5);q.stroke();}q.lineCap='butt';}
  el.__cl={H,get st(){return st;},get x(){return x;},get ps(){return ps;}};
},{q:1});

add('btn','통과 단추','통과 단추를 누르세요. 그게 다예요.','<rect x="4" y="8" width="16" height="9" rx="4.500"/><path d="M8.500 12.500l2.300 2.200L15.500 10"/>',(el,api)=>{
  el.innerHTML='<p class="goal bq"></p><div class="bz2"></div>';const q=el.querySelector('.bq'),z=el.querySelector('.bz2');let i=0,off=null,tk=null;
  const B=(t,c,s)=>{const b=document.createElement('button');b.type='button';b.className='b '+(c||'hot');b.textContent=t;if(s)b.style.cssText=s;z.appendChild(b);return b;},on=(b,f)=>{b.addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();e.stopPropagation();f(e);});b.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType)f(e);});},at=(b,x,y)=>{b.style.position='absolute';b.style.left=x+'%';b.style.top=y+'%';},rnd=b=>at(b,R(0,66),R(2,78));
  const P={
    run(n,bad){q.textContent='통과를 누르세요';const b=B('통과');let k=[3,5,8][api.lv];rnd(b);on(b,()=>{if(k-->0){rnd(b);api.rage(2);if(k===0)api.say('이제 지쳤나 봐요');return;}n();});},
    small(n){q.textContent='통과를 누르세요. 조금 작아요';const b=B('통과');rnd(b);b.style.cssText+=';min-width:0;min-height:0;padding:1px 3px;font-size:7px;border-radius:3px;line-height:1';on(z,()=>{});on(b,n);},
    typo(n,bad){q.textContent='진짜 통과를 찾으세요';const f=['통괴','퉁과','통파','동과','통과!','톰과','통가','통구'],N=[8,14,17][api.lv];const L=shuf([...Array(N).keys()].map(k=>f[k%f.length]).concat('통과'));z.classList.add('gr');L.forEach(t=>on(B(t,''),()=>t==='통과'?n():bad(`‘${t}’라고 적혀 있었어요`)));},
    early(n,bad){let t=3,s=true;const b=B('통과');q.textContent='3초 뒤에 누르세요';on(b,()=>t>0?bad('아직 3초가 안 됐어요'):n());tk=dt=>{t-=dt;if(t<-1.1)bad('이번엔 너무 늦었어요. 3초라고 했잖아요');};},
    hold(n,bad){q.textContent='통과를 5초 동안 누르고 계세요';const b=B('통과');let t=0,d=0;const u=()=>{if(d&&t<5)bad(t>3.6?`${(5-t).toFixed(1)}초 남기고 떼셨어요`:'꾹이요, 꾹');d=0;};on(b,()=>{d=1;t=0;});for(const k of['pointerup','pointercancel','pointerleave'])b.addEventListener(k,u);tk=dt=>{if(d){t+=dt;b.style.setProperty('--h',t/5);if(api.lv&&t>3&&t<3.1)api.say('손가락이 미끄러지지 않게 조심하세요');if(t>=5){d=0;n();}}};},
    cover(n){q.textContent='통과는 이 밑에 있어요';const b=B('통과','hot','position:absolute;left:32%;top:40%');on(b,n);const N=[5,8,12][api.lv];for(let k=0;k<N;k++){const p=B(pick(['공지','광고','안내문','또 공지','영수증','전단지']),'pp2',`position:absolute;left:${R(4,26)}%;top:${R(4,34)}%;width:${R(56,68)}%;height:${R(52,62)}%;rotate:${R(-9,9)}deg`);on(p,()=>{p.remove();api.rage(1);});}},
    belt(n){q.textContent='지나가는 통과를 누르세요';const b=B('통과');at(b,0,40);let x=-30;const v=[70,120,165][api.lv];on(b,n);tk=dt=>{x+=v*dt;if(x>115){x=-40;b.style.top=R(4,78)+'%';}b.style.left=x+'%';};},
    blink(n,bad){q.textContent='통과일 때만 누르세요';const b=B('불통과');let t=0,o=false;on(b,()=>o?n():bad('불통과를 누르셨어요'));tk=dt=>{t-=dt;if(t<=0){o=!o;t=o?[.6,.45,.36][api.lv]:.5+Math.random()*1.6;b.textContent=o?'통과':'불통과';}};},
    dont(n,bad){q.textContent='이번에는 통과를 누르지 마세요';const b=B('통과');let t=4.5,s=0;on(b,()=>bad('누르지 말라고 했어요. 방금요'));tk=dt=>{t-=dt;if(t<2.4&&!s){s=1;q.textContent='왜 안 누르세요?';}if(t<=0)n();};},
    many(n){const N=[20,35,50][api.lv];let k=N;q.textContent=`통과를 ${N}번 누르세요`;const b=B('통과');on(b,()=>{k--;q.textContent=k===N-10&&api.lv?'열 번 누르셨어요. 몇 번 남았게요?':`통과를 ${k}번 누르세요`;if(k<=0)n();});},
    word(n,bad){q.textContent='단추가 없네요';const p=document.createElement('p');p.className='wd';p.innerHTML='여기에는 단추가 없습니다. 귀하는 아직 심사를 <b>통과</b>하지 못하였으며, 단추를 찾는 일은 본인의 책임입니다. 도움이 필요하시면 도움이 필요하다고 생각하시면 됩니다.';z.appendChild(p);on(p,e=>{if(e.target.tagName==='B')n();else if(Math.random()<.4)api.say('글을 잘 읽어 보세요');});},
    rev(n,bad){q.textContent='통과하고 싶으면 불통과를 누르세요';for(const t of shuf(['통과','불통과']))on(B(t,t==='통과'?'hot':''),()=>t==='불통과'?n():bad('글을 끝까지 읽으셔야죠'));},
    dark(n){q.textContent='불이 꺼졌어요. 통과는 어딘가 있어요';z.classList.add('dk');const b=B('통과','dkb');rnd(b);on(b,n);z.onpointerdown=e=>{const r=z.getBoundingClientRect(),d=Math.hypot(e.clientX-b.getBoundingClientRect().x-30,e.clientY-b.getBoundingClientRect().y-20);api.say(d<70?'뜨거워요. 거의 닿았어요':d<140?'미지근해요':'차가워요');};},
    lie(n,bad){q.textContent='통과는 왼쪽 단추예요';const L=B('네','');const Rr=B('네','');let t=0;z.classList.add('sd');const f=k=>()=>{(t<1.4?k===0:k===1)?n():bad(t<1.4?'왼쪽이라고 했는데요':'방금 오른쪽으로 바뀌었어요');};on(L,f(0));on(Rr,f(1));tk=dt=>{t+=dt;if(t>1.4&&t-dt<=1.4)q.textContent='통과는 오른쪽 단추예요';};}};
  const all=Object.keys(P),N=api.mad?14:[7,10,12][api.lv],mk=()=>{const m=shuf(all.filter(k=>k!=='run'&&k!=='rev'));return['run',...m.slice(0,N-2),'rev'];};let seq=mk();
  const ty=['지금은 앞 단계를 외우고 계시겠죠. 순서가 바뀌었어요','처음 단추부터 다시 누를게요','누르기만 하면 되는데요'];
  const show=()=>{z.innerHTML='';z.className='bz2';z.onpointerdown=null;tk=null;off=null;let dn=false;const id=i;api.head(`${i+1}번째 통과`);
    P[seq[i]](()=>{if(dn||id!==i)return;dn=true;tk=null;i++;if(i>=seq.length){z.innerHTML='';i=0;return api.win();}if(i===seq.length-1)api.say('이게 마지막이에요. 아마도');api.later(show,140);},m=>{if(dn)return;dn=true;tk=null;const w=i;i=api.lv?0:Math.max(0,i-2);if(api.lv===2)seq=mk();api.fail(`${m}. ${w>5?`${w}번이나 통과했는데 처음부터예요`:pick(ty)}`,6+w*1.6);api.later(show,500);});};
  api.tick(dt=>{tk&&tk(dt);});show();el.__bt={get k(){return seq[i];},z};
},{q:1});
})(typeof window!=='undefined'?window:globalThis);

/* 지옥 실험 셋째 묶음: 줄넘기, 가위바위보, 컵 속 공, 상담원 연결, 불 꺼진 미로, 한 번에 넣기 */
(function(root){
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)],shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=R(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};

/* ===== 공 굴리기: 셈 ===== */
const GF={W:300,H:220,A:120,V:470,
 L:[{b:[40,110],h:[250,110],w:[[140,60,14,100]]},{b:[150,195],h:[150,30],w:[[90,100,120,14]]},{b:[40,110],h:[255,110],w:[[143,0,14,62],[143,158,14,62]],m:{x:143,w:14,h:52,y:110,A:48,s:2.6}},{b:[40,190],h:[260,190],w:[[120,110,14,110],[200,140,14,80]]},{b:[40,40],h:[40,182],w:[[0,105,200,14]]},{b:[40,190],h:[255,40],w:[[120,130,14,90],[195,0,14,80]]}],
 walls(l,t){if(!l.m)return l.w;const m=l.m;return l.w.concat([[m.x,m.y+Math.sin(t*m.s)*m.A-m.h/2,m.w,m.h]]);},
 step(b,l,t,dt,cap){const s=Math.hypot(b.vx,b.vy);if(s<5)return'stop';const n=Math.max(0,s-GF.A*dt)/s;b.vx*=n;b.vy*=n;const r=6;
  b.x+=b.vx*dt;if(b.x<r){b.x=r;b.vx=-b.vx*.86;}if(b.x>300-r){b.x=300-r;b.vx=-b.vx*.86;}for(const q of GF.walls(l,t))if(b.x>q[0]-r&&b.x<q[0]+q[2]+r&&b.y>q[1]-r&&b.y<q[1]+q[3]+r){b.x=b.vx>0?q[0]-r:q[0]+q[2]+r;b.vx=-b.vx*.86;}
  b.y+=b.vy*dt;if(b.y<r){b.y=r;b.vy=-b.vy*.86;}if(b.y>220-r){b.y=220-r;b.vy=-b.vy*.86;}for(const q of GF.walls(l,t))if(b.x>q[0]-r&&b.x<q[0]+q[2]+r&&b.y>q[1]-r&&b.y<q[1]+q[3]+r){const up=b.y<q[1]+q[3]/2;b.y=up?q[1]-r:q[1]+q[3]+r;b.vy=(up?-1:1)*Math.abs(b.vy)*.86;}
  const d=Math.hypot(b.x-l.h[0],b.y-l.h[1]);if(d<9){if(Math.hypot(b.vx,b.vy)<cap)return'in';b.lip=1;}return'';}};
root.GOLF=GF;

/* ===== 미로: 셈 ===== */
const MZ={make(n,br){const N=n*2+1,g=Array.from({length:N},()=>Array(N).fill(1)),st=[[1,1]];g[1][1]=0;while(st.length){const[x,y]=st[st.length-1],o=shuf([[2,0],[-2,0],[0,2],[0,-2]]).find(([a,b])=>x+a>0&&y+b>0&&x+a<N&&y+b<N&&g[y+b][x+a]);if(!o){st.pop();continue;}g[y+o[1]/2][x+o[0]/2]=0;g[y+o[1]][x+o[0]]=0;st.push([x+o[0],y+o[1]]);}
  for(let y=1;y<N-1;y++)for(let x=1;x<N-1;x++)if(g[y][x]&&(x+y)%2&&Math.random()<br)g[y][x]=0;return g;},
 dist(g,x,y){const N=g.length,d=g.map(r=>r.map(()=>-1)),q=[[x,y]];d[y][x]=0;for(let i=0;i<q.length;i++){const[a,b]=q[i];for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1]])if(g[b+v]&&g[b+v][a+u]===0&&d[b+v][a+u]<0){d[b+v][a+u]=d[b][a]+1;q.push([a+u,b+v]);}}return d;},
 far(g,x,y){const d=MZ.dist(g,x,y),L=[];d.forEach((r,j)=>r.forEach((v,i)=>{if(v>=0&&i%2&&j%2)L.push([v,i,j]);}));L.sort((a,b)=>b[0]-a[0]);return pick(L.slice(0,4)).slice(1);}};
root.MAZE=MZ;if(typeof document==='undefined')return;
const{canvas,holdBtn,keys,face,css}=root.HK,E=root.EXPS,add=(id,t,d,ic,mount,o)=>E.push(Object.assign({id,t,d,ic,mount,hell:1,nw:2},o||{}));
const pd=(b,f)=>{b.addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();f(e);});b.addEventListener('click',e=>{if(e.detail===0&&!e.pointerType)f(e);});};
const ARR=['<path d="M12 6l7 10H5z" fill="currentColor"/>','<path d="M12 18L5 8h14z" fill="currentColor"/>','<path d="M6 12l10-7v14z" fill="currentColor"/>','<path d="M18 12L8 5v14z" fill="currentColor"/>'].map(p=>`<svg class="i" viewBox="0 0 24 24">${p}</svg>`);

add('rope','줄넘기','줄이 발밑에 올 때 뛰세요. 걸리면 0번부터예요.','<path d="M4 9c0 14 16 14 16 0M4 9V5M20 9V5"/><circle cx="12" cy="9" r="2"/><path d="M12 11v4"/>',(el,api)=>{
  const N=[20,35,50,70,100][api.k],BASE=[1.15,1,.9,.82,.76][api.k],AIR=.4;let p=.5,P=BASE*1.3,to=P,n=0,a=0,down=0,nx=5,hold=0,sp=0,best=0,run=false;
  const cv=canvas(el,W=>clamp(innerHeight*.42,190,330));el.insertAdjacentHTML('beforeend','<button type="button" class="b hot wide tall">뛰기</button>');const b=el.querySelector('button');
  const jump=()=>{if(down>0||a>0)return;if(!run){run=true;return;}a=AIR;};pd(b,jump);pd(cv.c,jump);keys(api,{' ':{d:jump,u(){}},ArrowUp:{d:jump,u(){}}});
  const reset=()=>{run=false;n=0;p=.5;P=to=BASE*1.3;a=0;nx=5;hold=0;};
  api.tick(dt=>{if(down>0){down-=dt;if(down<=0)reset();return draw();}if(!run){api.head('누르면 줄이 돌기 시작해요');return draw();}if(a>0)a=Math.max(0,a-dt);P+=(to-P)*Math.min(1,dt*3);
    if(hold>0){hold-=dt;return draw();}const q=p;p+=dt/P;if(q<1&&p>=1){p-=1;if(a<=0){down=.9;best=Math.max(best,n);sp=1;api.fail(n>=N-3?`${n}번이었어요. ${N-n}번 남았는데요`:n>best-1&&n>9?`${n}번. 방금 세던 거 다 없어졌어요`:pick(['발목이요','줄은 가만히 있었어요. 돌고 있긴 했지만요','옆에서 돌려 주는 사람 눈치가 보여요']),6+n/N*18);return draw();}
      n++;sp=0;if(n>=N)return api.win();if(--nx<=0){nx=api.k>1?R(2,4):R(4,7);const k=api.k?[.78,.88,1,1.18,1.32]:[.92,1,1.08];to=BASE*pick(k);if(api.k&&n>N*.6&&Math.random()<.35)api.say(pick(['돌리는 분이 팔이 아프대요','돌리는 분이 신나셨어요','박자를 조금 바꿔 봤어요']));}}
    if(api.k>1&&q<.5&&p>=.5&&n>4&&Math.random()<.13){hold=.25+Math.random()*.55;p=.5;}
    api.head(`${n}번 / ${N}번`);draw();});
  function draw(){cv.fit();const q=cv.x,w=cv.w,h=cv.h,s=Math.min(w/300,1.4),fl=h-24,ink=css('--ink'),hot=css('--hot'),X=w/2,D=112*s,hy=fl-46*s,am=p*Math.PI*2,k=-Math.cos(am),top=Math.min(hy-14,92*s),lo=fl-hy+1;q.fillStyle=css('--soft');q.fillRect(0,0,w,h);q.fillStyle=ink;q.fillRect(0,fl,w,h);
    const front=p<.5,cy=hy-(k>0?k*top:k*lo)*1.33,rope=()=>{q.strokeStyle=hot;q.lineWidth=4;q.lineCap='round';q.beginPath();q.moveTo(X-D,hy);q.bezierCurveTo(X-D*.5,cy,X+D*.5,cy,X+D,hy);q.stroke();q.lineCap='butt';};
    const man=(x,y,c,m)=>{q.strokeStyle=ink;q.lineWidth=5*s;q.lineCap='round';q.beginPath();q.moveTo(x,y-40*s);q.lineTo(x,y-19*s);const g=m?9:5;q.lineTo(x-g*s,y-(m?7:2));q.moveTo(x,y-19*s);q.lineTo(x+g*s,y-(m?7:2));q.stroke();q.lineCap='butt';face(q,x,y-50*s,12*s,c);};
    if(!front)rope();for(const e of[-1,1]){man(X+e*(D+12*s),fl,0,0);}const t=a>0?1-a/AIR:0,j=Math.sin(t*Math.PI)*34*s;man(X,fl-j,down>0,a>0);if(front)rope();
    q.fillStyle=ink;q.globalAlpha=.16;q.font=`400 ${54*s}px "Black Han Sans",sans-serif`;q.textAlign='center';q.fillText(String(n),X,62*s);q.globalAlpha=1;}
  el.__rp={ai(){if(!run)return jump();if(hold<=0&&(1-p)*P<AIR*.5)jump();}};
},{q:1});

const HAND=['<path d="M7 11c0-3 2-4 5-4s6 1 6 4v4c0 3-2 5-5 5h-2c-3 0-4-2-4-5zM10 8v4M13 7.500V12M16 8.500V12"/>','<path d="M9 13L6 4M12 12l2-9M7 14c0-2 2-3 5-3s5 1 5 4c0 4-2 6-5 6s-5-3-5-7z"/>','<path d="M7 13V7M10 12V4M13 12V4M16 13V6M7 12c-1-2-3-2-3-1l3 6c1 3 3 4 5 4 3 0 4-2 4-5v-4"/>'],HN=['바위','가위','보'];/* i는 (i+1)%3을 이김 */
add('rps','가위바위보','시키는 대로 내세요. 이기는 게 전부가 아니에요.',HAND[1],(el,api)=>{
  const N=[12,20,30,40,50][api.k],T=[2.4,1.8,1.45,1.25,1.1][api.k];let n=0,t=T,o=0,q=null,on=false,wait=0;
  el.innerHTML='<p class="goal rq"></p><div class="rh2"><svg class="i" viewBox="0 0 24 24"></svg><span></span></div><div class="ld"><i></i></div><div class="pad three rp3"></div>';const g=el.querySelector('.rq'),sv=el.querySelector('.rh2 svg'),sp=el.querySelector('.rh2 span'),bar=el.querySelector('.ld i'),pad=el.querySelector('.rp3');
  const res=m=>m===o?1:(m+1)%3===o?2:0;/* 0 짐 1 비김 2 이김 */
  const Q=[['이기세요',r=>r===2],['지세요',r=>r===0],['비기세요',r=>r===1],['이기지 마세요',r=>r!==2],['지지 마세요',r=>r!==0],['비기지 마세요',r=>r!==1]];
  const draw=ord=>{pad.innerHTML='';for(const i of ord){const b=document.createElement('button');b.type='button';b.className='b';b.innerHTML=`<svg class="i" viewBox="0 0 24 24">${HAND[i]}</svg>${HN[i]}`;b.dataset.h=i;pd(b,()=>put(i));pad.appendChild(b);}};
  const next=()=>{const L=api.k===0?3:api.k===1&&n<8?3:6;let z;do{z=Q[R(0,L-1)];}while(z===q&&Math.random()<.6);q=z;o=R(0,2);t=n?T:Math.max(5,T);on=true;g.textContent=q[0];sv.innerHTML=HAND[o];sp.textContent=api.k>1&&Math.random()<.5?`“${HN[(o+R(1,2))%3]} 냈어요”`:'';if(api.k||!pad.children.length)draw(api.k?shuf([0,1,2]):[0,1,2]);api.head(`${n}번 / ${N}번`);};
  const bad=m=>{on=false;const w=n;n=0;api.fail(w>N*.7?`${m}. ${w}번까지 갔었는데요`:m,6+w/N*18);wait=.9;};
  function put(i){if(!on)return;const r=res(i);if(q[1](r)){on=false;n++;if(n>=N)return api.win();wait=.12;}else bad(`${q[0].replace(/세요$/,'시라니까')} ${['지셨어요','비기셨어요','이기셨어요'][r]}`);}
  keys(api,{1:{d:()=>pad.children[0]&&put(+pad.children[0].dataset.h),u(){}},2:{d:()=>pad.children[1]&&put(+pad.children[1].dataset.h),u(){}},3:{d:()=>pad.children[2]&&put(+pad.children[2].dataset.h),u(){}}});
  api.tick(dt=>{if(!on){wait-=dt;if(wait<=0)next();return;}t-=dt;bar.style.width=clamp(t/(n?T:Math.max(5,T))*100,0,100)+'%';if(t<=0)bad('너무 오래 생각하셨어요');});next();
  el.__rs={ai(){if(on)for(const i of[0,1,2])if(q[1](res(i)))return put(i);}};
},{q:1});

add('cup','컵 속의 공','공이 든 컵만 끝까지 보고 계세요. 속임수는 없어요.','<path d="M5 6h14l-2 13H7zM5 10h14"/>',(el,api)=>{
  const K=[3,4,5,6,7][api.k],C=api.k>1?4:3,SW=[5,8,10,12,14][api.k],D=[.44,.34,.28,.25,.22][api.k];let win=0,pos=[...Array(C).keys()],ball=0,st='show',t=0,sw=0,mv=null,last=null,pickd=-1,ex=0;
  const cv=canvas(el,W=>clamp(innerHeight*.34,170,270));el.insertAdjacentHTML('beforeend','<p class="goal">공이 어디 있는지 보세요</p>');const g=el.querySelector('.goal'),X=i=>cv.w*(i+.5)/C;
  const round=()=>{pos=[...Array(C).keys()];ball=R(0,C-1);st='show';t=0;sw=0;ex=api.k&&Math.random()<[0,.5,.6,.7,.75][api.k]?R(1,2):0;pickd=-1;mv=null;g.textContent='공이 어디 있는지 보세요';api.head(`${win}번 맞힘 / ${K}번`);};
  const choose=c=>{if(st!=='pick')return;pickd=c;st='open';t=0;};
  cv.c.addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();const r=cv.c.getBoundingClientRect(),s=clamp(Math.floor((e.clientX-r.left)/(r.width||300)*C),0,C-1);choose(pos.indexOf(s));});const mp={};for(let i=0;i<C;i++)mp[i+1]={d:()=>choose(pos.indexOf(i)),u(){}};keys(api,mp);
  api.tick(dt=>{t+=dt;if(st==='show'&&t>1.5){st='mix';t=0;g.textContent='눈 떼지 마세요';}
    else if(st==='mix'){if(!mv){if(sw>=SW){st='pause';t=0;g.textContent=ex?'자, 이제 고르세요':'이제 고르세요';if(!ex)st='pick';return draw();}let a=R(0,C-1),b;do{b=R(0,C-1);}while(b===a||(last&&last.includes(a)&&last.includes(b)&&C>3));if(Math.random()<.45){a=pos[ball];do{b=R(0,C-1);}while(b===a);}last=[a,b];mv={a,b,i:pos.indexOf(a),j:pos.indexOf(b),t:0,d:D*(.85+Math.random()*.4)};}
      mv.t+=dt;if(mv.t>=mv.d){pos[mv.i]=mv.b;pos[mv.j]=mv.a;mv=null;sw++;}}
    else if(st==='pause'){if(t>.5){st='mix';sw=SW-ex;ex=0;t=0;api.say('아, 하나 남았대요');api.rage(3);}}
    else if(st==='open'&&t>1.1){if(pickd===ball){win++;if(win>=K)return api.win();api.say(pick(['맞아요. 이번 건 연습이었어요','맞아요. 조금 빠르게 갈게요']));}else{const w=win;win=0;api.fail(w>1?`거긴 비었어요. ${w}번 맞힌 것도 비었고요`:pick(['거긴 비었어요','눈은 뜨고 계셨죠?','옆 컵이었어요. 늘 옆이에요']),8+w*3);}round();}draw();});
  function draw(){cv.fit();const q=cv.x,w=cv.w,h=cv.h,fl=h-30,cw=Math.min(w/C*.62,86),ch=Math.min(cw*1.15,h*.46);q.fillStyle=css('--soft');q.fillRect(0,0,w,h);q.fillStyle=css('--ink');q.fillRect(0,fl,w,h);
    const L=[];for(let i=0;i<C;i++){let x=X(pos[i]),y=0,z=0;if(mv&&(mv.i===i||mv.j===i)){const k=mv.t/mv.d,e=k<.5?2*k*k:1-2*(1-k)*(1-k),f=mv.i===i?[mv.a,mv.b]:[mv.b,mv.a];x=X(f[0])+(X(f[1])-X(f[0]))*e;y=Math.sin(k*Math.PI)*(mv.i===i?-1:1)*20;z=mv.i===i?-1:1;}L.push({i,x,y,z});}L.sort((a,b)=>a.z-b.z);
    for(const c of L){let up=0;if(st==='show')up=t<1.1?1:clamp(1-(t-1.1)/.35,0,1);if(st==='open'&&(c.i===pickd||t>.5&&c.i===ball))up=clamp((c.i===pickd?t:t-.5)/.25,0,1);if(c.i===ball&&up>0){q.fillStyle=css('--hot');q.beginPath();q.arc(c.x,fl-cw*.17,cw*.17,0,7);q.fill();}
      const yy=fl+Math.min(0,c.y)-up*ch*.75+Math.max(0,c.y)*.25;q.fillStyle='#3c7a8c';q.beginPath();q.moveTo(c.x-cw*.36,yy-ch);q.lineTo(c.x+cw*.36,yy-ch);q.lineTo(c.x+cw*.5,yy);q.lineTo(c.x-cw*.5,yy);q.fill();q.fillStyle='#2c6070';q.fillRect(c.x-cw*.52,yy-7,cw*1.04,7);q.fillStyle='rgba(255,255,255,.18)';q.beginPath();q.moveTo(c.x-cw*.26,yy-ch+6);q.lineTo(c.x-cw*.14,yy-ch+6);q.lineTo(c.x-cw*.2,yy-12);q.lineTo(c.x-cw*.36,yy-12);q.fill();}}
  round();el.__cu={ai(){choose(ball);}};
},{q:1});

add('ars','상담원 연결','상담원과 통화하세요. 번호만 잘 누르면 돼요.','<path d="M6 4l4 1 1 4-2 2c1 2 3 4 5 5l2-2 4 1 0 4c-8 2-17-7-14-15z"/>',(el,api)=>{
  const N=[4,6,8,10,12][api.k],GAP=[1,1,.95,.85,.8][api.k],DG=[4,5,6,7,8][api.k];
  el.innerHTML='<div class="tel"><small></small><div class="tl"></div><b class="tn"></b></div><div class="kp"></div>';const sm=el.querySelector('small'),tl=el.querySelector('.tl'),tn=el.querySelector('.tn'),kp=el.querySelector('.kp');let i=0,seq=[],sc=null,lunch=api.k?1:0,dn=0;
  const line=t=>{const p=document.createElement('p');p.textContent=t;tl.appendChild(p);tl.scrollTop=9e9;},nums=n=>shuf([1,2,3,4,5,6,7,8,9]).slice(0,n);
  const M=[['상담원과 연결하시려면',['요금이 궁금하시면','주소를 바꾸시려면','이 안내가 마음에 드셨으면','불만이 있으시면']],['정말 연결을 원하시면',['원하지 않으시면','원하는지 잘 모르시겠으면','마음이 바뀌셨으면']],['상담원 연결을 취소하지 않으시려면',['상담원 연결을 취소하시려면','취소를 상담하시려면','상담을 취소하시려면']],['상담원과 통화를 이어 가시려면',['상담원 없이 통화하시려면','통화 없이 상담하시려면','둘 다 없이 계시려면']],['기계 말고 사람을 원하시면',['사람 같은 기계를 원하시면','기계 같은 사람을 원하시면','아무나 괜찮으시면']]];let mi=0;
  const K={
    menu(){const m=M[mi++%M.length],O=shuf(m[1]).slice(0,api.k?3:2),ns=nums(O.length+1),r=ns[O.length],L=O.map((t,k)=>[`${t} ${ns[k]}번`]);L.splice(api.k>1?R(1,L.length):L.length,0,[`${m[0]} ${r}번`]);let t=.3,k=0;sm.textContent='안내를 듣고 번호를 누르세요';return{key:c=>c===String(r)?ok():bad(`${c}번은 다른 부서예요`),tick(dt){t-=dt;if(t<=0&&k<L.length){line(L[k++][0]);t=GAP;}else if(k>=L.length&&t<-7)bad('입력이 없어서 전화를 끊었어요');},ans:()=>k>=L.length?String(r):null};},
    code(){const c=Array.from({length:DG},()=>R(0,9)).join(''),rv=api.k>1&&Math.random()<.5,a=rv?[...c].reverse().join(''):c;let v='',t=[5,4.500,4.200,4.200,4.200][api.k],h=false;sm.textContent=rv?'고객 번호를 거꾸로 누르세요':'고객 번호를 외워서 누르세요';line('고객 번호는 한 번만 보여 드려요');tn.textContent=c;return{key(k){if(!h){h=true;}v+=k;tn.textContent='●'.repeat(v.length);if(a[v.length-1]!==k)return bad(v.length>DG-2?'마지막 자리가 틀렸어요':'없는 고객이시래요');if(v===a)ok();},tick(dt){t-=dt;if(t<=0&&!h){h=true;tn.textContent='';line('이제 누르세요');}if(t<-14)bad('입력이 없어서 전화를 끊었어요');},ans:()=>a[v.length]};},
    wait(){let w=R(3,5)+(api.k>1?2:0),t=1.4,ask=null,at=0,due=R(1,2);sm.textContent='순서대로 연결해 드리고 있어요';line(`앞에 ${w}명이 기다리고 있어요`);return{key:c=>{if(!ask)return bad('기다리시라고 했는데 누르셨어요');if(c===ask){ask=null;tn.textContent='';line('계속 기다려 주세요');}else bad('계속 기다리지 않는 번호를 누르셨어요');},tick(dt){if(ask){at-=dt;if(at<=0)bad('안 계신 것 같아서 끊었어요');return;}t-=dt;if(t<=0){t=1.1+Math.random()*.9;if(--due===0&&w>1){ask=String(R(1,9));at=[4,3,2.400,2.100,1.900][api.k];line(`계속 기다리시려면 ${ask}번`);due=R(2,3);return;}w--;if(api.k>1&&w===1&&Math.random()<.35){w=3;line('급한 분이 먼저 들어오셨어요. 앞에 3명');api.rage(3);return;}line(w>0?`앞에 ${w}명`:'연결합니다');if(w<=0)ok();}},ans:()=>ask};},
    hush(){let t=[4,5,6,6,7][api.k],b=1.6;sm.textContent='지금은 아무것도 누르지 마세요';line('번호를 확인하고 있어요');const L=shuf(['여보세요? 들리시면 1번','안 들리시면 2번','잘못 누르셨으면 별표','확인이 끝났으니 샵을 누르세요']);return{key:()=>bad('아무것도 누르지 말라고 했어요'),tick(dt){t-=dt;b-=dt;if(b<=0&&api.k){b=1.5;L.length&&line(L.pop());}if(t<=0)ok();},ans:()=>null};}};
  const mk=()=>{const T=['menu'],P=['code','menu','wait','hush'];while(T.length<N-1){const c=pick(P);if(c!==T[T.length-1]||c==='menu')T.push(c);}T.push('wait');return T;};
  const show=()=>{tl.innerHTML='';tn.textContent='';api.head(`${i+1}번째 안내`);sc=K[seq[i]]();if(api.k>1)pads();};
  function ok(){sc=null;i++;if(i>=N){if(lunch){lunch=0;i=N-2;tl.innerHTML='';line('상담원입니다. 지금은 점심시간이라');line('조금 앞에서 다시 기다려 주세요');api.rage(12);dn=2.4;return;}tl.innerHTML='';line('네, 상담원입니다. 무엇을 도와드릴까요?');i=0;return api.win();}dn=.35;}
  function bad(m){sc=null;const w=i;tl.innerHTML='';tn.textContent='';line('뚜 뚜 뚜');i=api.k?0:Math.max(0,i-1);if(api.k)seq=mk();api.fail(`${m}. ${w>3?`${w}번째까지 갔는데 처음부터예요`:'처음으로 돌아갈게요'}`,6+w*2);dn=1.1;}
  const press=c=>{if(sc)sc.key(c);};
  function pads(){const L=api.k>1?shuf(['1','2','3','4','5','6','7','8','9']):['1','2','3','4','5','6','7','8','9'];kp.innerHTML='';for(const c of[...L,'*','0','#']){const b=document.createElement('button');b.type='button';b.className='b';b.textContent=c;pd(b,()=>press(c));kp.appendChild(b);}}
  const mp={};for(const c of'0123456789*#')mp[c]={d:()=>press(c),u(){}};keys(api,mp);seq=mk();pads();show();
  api.tick(dt=>{if(dn>0){dn-=dt;if(dn<=0)show();return;}sc&&sc.tick(dt);});
  el.__ar={ai(){const a=sc&&sc.ans();if(a)press(a);}};
},{q:1});

add('maze','불 꺼진 미로','출구까지 걸어가세요. 빨간 눈은 피하고요.','<path d="M4 4h16v16H4zM8 4v8h4M12 20v-4h4V8"/>',(el,api)=>{
  const n=[5,6,7,7,8][api.k],LR=[3.4,2.6,2.1,1.8,1.6][api.k],RB=[1,1,2,2,3][api.k],MV=[0,1,1,2,2][api.k],VS=[1.3,1.6,1.8,2,2.1][api.k];let g,N,me,ex,rb,mvd,dir=null,want=null,down=0,rec=[],flick=0;
  const cv=canvas(el,W=>Math.min(W,innerHeight*.44));el.insertAdjacentHTML('beforeend',`<div class="pad dp">${['위','아래','왼쪽','오른쪽'].map((t,i)=>`<button type="button" class="b" aria-label="${t}">${ARR[i]}</button>`).join('')}</div>`);
  const DV=[[0,-1],[0,1],[-1,0],[1,0]],held=[];const H=[...el.querySelectorAll('.dp .b')].map((b,i)=>holdBtn(b,()=>{held.unshift(i);},()=>{const k=held.indexOf(i);if(k>=0)held.splice(k,1);}));keys(api,{ArrowUp:H[0],ArrowDown:H[1],ArrowLeft:H[2],ArrowRight:H[3]});
  let sx=null;cv.c.addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();sx=[e.clientX,e.clientY];try{cv.c.setPointerCapture(e.pointerId);}catch(_){}});cv.c.addEventListener('pointermove',e=>{if(!sx)return;const x=e.clientX-sx[0],y=e.clientY-sx[1];if(Math.hypot(x,y)<14)return;want=Math.abs(x)>Math.abs(y)?(x>0?3:2):(y>0?1:0);sx=[e.clientX,e.clientY];});for(const k of['pointerup','pointercancel'])cv.c.addEventListener(k,()=>{sx=null;want=null;});
  const load=nw=>{if(nw){g=MZ.make(n,root.__br||.5);N=g.length;}me={x:1,y:1,tx:1,ty:1};mvd=0;ex=MZ.far(g,1,1);const d=MZ.dist(g,1,1),C=[];d.forEach((r,y)=>r.forEach((v,x)=>{if(v>7&&x%2&&y%2)C.push([x,y]);}));rb=shuf(C).slice(0,RB).map(([x,y])=>({x,y,tx:x,ty:y,d:R(0,3)}));};load(true);
  const go=(o,v,dt,nxt)=>{let s=v*dt;while(s>0){const dx=o.tx-o.x,dy=o.ty-o.y,d=Math.abs(dx)+Math.abs(dy);if(d<1e-6){o.x=o.tx;o.y=o.ty;const k=nxt(o);if(k==null)return;o.tx=o.x+DV[k][0];o.ty=o.y+DV[k][1];continue;}const m=Math.min(s,d);o.x+=Math.sign(dx)*m;o.y+=Math.sign(dy)*m;s-=m;}},free=(x,y)=>g[y]&&g[y][x]===0;
  api.tick(dt=>{if(down>0){down-=dt;if(down<=0)load(api.k>1);return draw();}
    const w=want!=null?want:held[0];if(w!=null&&(me.x!==me.tx||me.y!==me.ty)){const bx=Math.sign(me.tx-me.x),by=Math.sign(me.ty-me.y);if(DV[w][0]===-bx&&DV[w][1]===-by){me.tx=Math.round(me.tx-bx);me.ty=Math.round(me.ty-by);}}
    go(me,4.6,dt,o=>w!=null&&free(o.x+DV[w][0],o.y+DV[w][1])?w:null);
    for(const r of rb)go(r,VS,dt,o=>{const L=[0,1,2,3].filter(k=>free(o.x+DV[k][0],o.y+DV[k][1])),back=[1,0,3,2][o.d],F=L.filter(k=>k!==back);let c=F.length?pick(F):back;if(api.k>1&&Math.random()<.15){const d=MZ.dist(g,Math.round(me.x),Math.round(me.y));c=L.reduce((a,k)=>d[o.y+DV[k][1]][o.x+DV[k][0]]<d[o.y+DV[a][1]][o.x+DV[a][0]]?k:a,c);}o.d=c;return c;});
    for(const r of rb)if(Math.abs(r.x-me.x)+Math.abs(r.y-me.y)<.75){down=1.2;const d=MZ.dist(g,Math.round(me.x),Math.round(me.y))[ex[1]][ex[0]];return api.fail(d<6?`출구가 ${d}걸음 앞이었어요. 안 보이셨겠지만요`:pick(['청소 로봇이 치웠어요','빨간 눈은 피하시라고 했는데요','어두워서 부딪혔나 봐요. 서로요']),10+mvd*5),draw();}
    if(Math.round(me.x)===ex[0]&&Math.round(me.y)===ex[1]&&Math.abs(me.x-ex[0])+Math.abs(me.y-ex[1])<.3){if(mvd<MV){mvd++;ex=MZ.far(g,ex[0],ex[1]);api.rage(10);api.say(pick(['출구가 이사 갔어요. 방금요','여기는 입구였어요','공사 중이라 다른 출구를 쓰세요']));}else return api.win();}
    if(api.k>1){flick-=dt;if(flick<-5-Math.random()*3)flick=.5;}const d=Math.round(Math.hypot(ex[0]-me.x,ex[1]-me.y));api.head(`출구까지 직선으로 ${d}걸음`);draw();});
  function draw(){cv.fit();const q=cv.x,s=Math.min(cv.w,cv.h)/N,ox=(cv.w-s*N)/2,oy=(cv.h-s*N)/2;q.fillStyle='#0b0c10';q.fillRect(0,0,cv.w,cv.h);q.save();q.translate(ox,oy);const lr=LR*(flick>0?.55:1)*(down>0?4:1);
    for(let y=0;y<N;y++)for(let x=0;x<N;x++){const d=Math.hypot(x-me.x,y-me.y);const a=clamp(1.25-d/lr,0,1);if(a<=0)continue;q.globalAlpha=a;q.fillStyle=g[y][x]?'#6b5a45':'#d8c9a6';q.fillRect(x*s,y*s,s+.6,s+.6);}
    const da=api.k===0?1:clamp(1.25-Math.hypot(ex[0]-me.x,ex[1]-me.y)/lr,0,1);q.globalAlpha=da;q.fillStyle='#3aa36b';q.fillRect((ex[0]+.12)*s,(ex[1]+.05)*s,s*.76,s*.9);q.fillStyle='#fff';q.beginPath();q.arc((ex[0]+.7)*s,(ex[1]+.52)*s,s*.08,0,7);q.fill();q.globalAlpha=1;
    for(const r of rb){const a=clamp(1.25-Math.hypot(r.x-me.x,r.y-me.y)/lr,0,1);if(a>0){q.globalAlpha=a;q.fillStyle='#4a4f5b';q.beginPath();q.arc((r.x+.5)*s,(r.y+.5)*s,s*.42,0,7);q.fill();q.globalAlpha=1;}q.fillStyle='#ff4a3a';for(const e of[-1,1]){q.beginPath();q.arc((r.x+.5+e*.16)*s,(r.y+.45)*s,Math.max(1.6,s*.09),0,7);q.fill();}}
    face(q,(me.x+.5)*s,(me.y+.5)*s,s*.42,down>0);q.restore();}
  el.__mz={get s(){return{g,me,ex,rb,down,mvd};},set want(v){want=v;},DV};
},{q:1});

add('golf','한 번에 넣기','공을 뒤로 당겼다 놓으세요. 기회는 구멍마다 한 번이에요.','<path d="M10 20V4l8 4-8 4M5 20h12"/>',(el,api)=>{
  const NH=[2,3,4,5,6][api.k],CAP=[230,200,175,165,155][api.k],AL=[130,80,46,36,28][api.k];let i=0,l,b,st='aim',t=0,dg=null,wt=0,tr=0,lk=0;const cv=canvas(el,W=>Math.min(W*220/300,innerHeight*.44));el.insertAdjacentHTML('beforeend','<p class="goal">세게 당기면 튕겨 나와요</p>');
  const load=()=>{l=GF.L[i];b={x:l.b[0],y:l.b[1],vx:0,vy:0};st='aim';dg=null;lk=0;api.head(`${i+1}번 구멍 / ${NH}`);};load();
  const P=e=>{const r=cv.c.getBoundingClientRect(),s=Math.min(r.width/300,r.height/220)||1;return[(e.clientX-r.left)/s,(e.clientY-r.top)/s];};
  cv.c.addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();if(st!=='aim')return;dg={a:P(e),b:P(e)};try{cv.c.setPointerCapture(e.pointerId);}catch(_){}});cv.c.addEventListener('pointermove',e=>{if(dg)dg.b=P(e);});cv.c.addEventListener('pointercancel',()=>dg=null);
  const vec=()=>{const x=dg.a[0]-dg.b[0],y=dg.a[1]-dg.b[1],d=Math.hypot(x,y),p=clamp(d/110,0,1);return d<8?null:{x:x/d,y:y/d,p};};
  const shoot=(x,y,p)=>{b.vx=x*p*GF.V;b.vy=y*p*GF.V;st='roll';};cv.c.addEventListener('pointerup',()=>{if(!dg)return;const v=vec();dg=null;if(v)shoot(v.x,v.y,v.p);});
  api.tick(dt=>{t+=dt;if(st==='roll'){let k=dt;while(k>0){const d=Math.min(k,1/120);k-=d;const r=GF.step(b,l,t,d,CAP);if(r==='in'){st='in';wt=.7;b.x=l.h[0];b.y=l.h[1];break;}if(r==='stop'){const d2=Math.round(Math.hypot(b.x-l.h[0],b.y-l.h[1])/3);st='miss';wt=1;const w=i;tr++;if(api.k===1)i=Math.max(0,i-1);else if(api.k>1)i=0;api.fail((b.lip?'너무 세서 구멍을 넘어갔어요':d2<8?`${d2}cm 모자랐어요. 입으로 불지 마세요`:pick(['구멍은 저쪽이에요','공이 가고 싶은 데로 갔네요','힘은 좋으셨어요']))+(w&&i<w?`. ${i+1}번 구멍부터 다시요`:''),7+w*4);break;}}}
    else if(st==='in'||st==='miss'){wt-=dt;if(wt<=0){if(st==='in'){i++;if(i>=NH){i=NH-1;st='end';return api.win();}api.say(pick(['다음 구멍은 조금 숨겨 뒀어요','한 번에 넣으셨네요. 다음엔 안 될 거예요']));}load();}}draw();});
  function draw(){cv.fit();const q=cv.x,s=Math.min(cv.w/300,cv.h/220);q.fillStyle=css('--soft');q.fillRect(0,0,cv.w,cv.h);q.save();q.translate((cv.w-300*s)/2,0);q.scale(s,s);q.fillStyle='#5c9a62';q.fillRect(0,0,300,220);q.fillStyle='rgba(255,255,255,.05)';for(let x=0;x<300;x+=40)q.fillRect(x,0,20,220);q.fillStyle='#1c2a1f';q.beginPath();q.arc(l.h[0],l.h[1],9,0,7);q.fill();
    GF.walls(l,t).forEach((w,k)=>{q.fillStyle=l.m&&k===l.w.length?'#c93a2b':'#7a5534';q.fillRect(...w);q.fillStyle='rgba(255,255,255,.16)';q.fillRect(w[0],w[1],w[2],3);});
    q.strokeStyle='#f3efe4';q.lineWidth=2;q.beginPath();q.moveTo(l.h[0],l.h[1]);q.lineTo(l.h[0],l.h[1]-30);q.stroke();q.fillStyle='#c93a2b';q.beginPath();q.moveTo(l.h[0],l.h[1]-30);q.lineTo(l.h[0]+15,l.h[1]-25);q.lineTo(l.h[0],l.h[1]-19);q.fill();
    const v=dg&&vec();if(v){q.strokeStyle='#fff';q.lineWidth=2.5;q.setLineDash([5,5]);q.beginPath();q.moveTo(b.x,b.y);q.lineTo(b.x+v.x*AL*v.p,b.y+v.y*AL*v.p);q.stroke();q.setLineDash([]);q.fillStyle='rgba(0,0,0,.35)';q.fillRect(b.x-20,b.y+12,40,5);q.fillStyle=v.p>.85?'#ff6a55':'#ffe08a';q.fillRect(b.x-20,b.y+12,40*v.p,5);}
    if(st==='in'&&wt<.35){q.restore();return;}q.fillStyle='rgba(0,0,0,.25)';q.beginPath();q.arc(b.x+1.5,b.y+2,6,0,7);q.fill();q.fillStyle='#fff';q.beginPath();q.arc(b.x,b.y,st==='in'?5:6,0,7);q.fill();q.restore();}
  el.__gf={shoot,get i(){return i;},get st(){return st;},get t(){return t;},CAP};
},{q:1});
})(typeof window!=='undefined'?window:globalThis);

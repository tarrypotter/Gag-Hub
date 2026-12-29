/* 연구소 화면: 실험실, 서류함, 판정서, 개그와 실험 방 */
(function(){
'use strict';
const KEY='gaglab.v2',q=s=>document.querySelector(s),qa=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(Math.random()*a.length)],shuf=a=>a.slice().sort(()=>Math.random()-.5);
const S={visited:[],fav:[],exp:{},hits:0,booms:0,tests:[],days:{},made:[],lv:2,back:0,quit:0,adv:{},co:{},smash:0,esc:{}};
try{const r=JSON.parse(localStorage.getItem(KEY)||'{}');if(r&&typeof r==='object')Object.assign(S,r);}catch(e){}
for(const k of ['visited','fav','tests','made'])if(!Array.isArray(S[k]))S[k]=[];
S.lv=[0,1,2,3,4].includes(S.lv)?S.lv:2;if(!S.v3){S.v3=1;if(S.lv===1)S.lv=2;}for(const k of ['exp','days','adv','co','esc'])if(!S[k]||typeof S[k]!=='object')S[k]={};
let saveT=0;const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}},saveSoon=()=>{clearTimeout(saveT);saveT=setTimeout(save,400);};
addEventListener('pagehide',save);
const buzz=p=>{try{if(localStorage.getItem('gaglab.buzz')!=='off'&&navigator.vibrate)navigator.vibrate(p);}catch(e){}};
const ID=new Set(SECS.map(s=>s[0])),nameOf=id=>(SECS.find(s=>s[0]===id)||['',''])[1],EX=id=>EXPS.find(e=>e.id===id);
const day=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const LV=['순한맛','매운맛','지옥맛','환장맛','저승맛'],bk=l=>l?'b'+l:'best',bestOf=id=>{const r=S.exp[id];return r&&r[bk(S.lv)];};
const sec=t=>t>=60?`${Math.floor(t/60)}분 ${Math.floor(t%60)}초`:`${t.toFixed(1)}초`;

/* ---------- 그림 ---------- */
const I={
 money:'<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.800"/><path d="M6 9v0M18 15v0"/>',
 ride:'<rect x="5" y="4" width="14" height="13" rx="3"/><path d="M5 11h14M8 20l1.500-3M16 20l-1.500-3M8.500 14v0M15.500 14v0"/>',
 work:'<rect x="3" y="8" width="18" height="11" rx="2"/><path d="M9 8V5h6v3M3 13h18"/>',
 device:'<rect x="3" y="5" width="18" height="11" rx="2"/><path d="M9 20h6M12 16v4"/>',
 login:'<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v3.500M15 12v2.500"/>',
 queue:'<path d="M4 8h16v3a1.500 1.500 0 0 0 0 3v3H4v-3a1.500 1.500 0 0 0 0-3zM14 8v9"/>',
 food:'<path d="M5 9h11v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4zM16 10.500h2a2 2 0 0 1 0 5h-2M8 3v3M12 3v3"/>',
 life:'<path d="M4 11l8-7 8 7v9H4zM10 20v-6h4v6"/>'};
const svg=(p,c)=>`<svg class="i ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const CN={money:'돈',ride:'타는 것',work:'회사와 학교',device:'기기',login:'로그인',queue:'예약과 줄',food:'먹고 사기',life:'생활'};
const CAT={money:'bk er pay refund tax autopay auction cp sp cancel shopping',ride:'lf sb pk tx map seat seat2 taxi2 parking2 passport',work:'wk pr calendar report mail exam rest form sv gd keyboard',device:'ld bt dn os pc eg cloud update volume2 battery2 download2 wifi2 update2 robot camera keyboard2 storage mt wf vo photo language select playlist',login:'su au pw ps captcha2 login locker password2',queue:'st qu queue2 ticket queue3 number ticket2 cb call tm',food:'vm ki dl coffee pa delivery2 order gift food delivery3 rv',life:'ac wt al sr tr stt door wake clean fitness timer2 game exit finale boss'};
const catOf={};for(const k in CAT)CAT[k].split(' ').forEach(i=>catOf[i]=k);
const face=(lv,c)=>{const m=['M8 14.500q4 3.500 8 0','M8.500 15.500h7','M8 16.500q4-3 8 0','M8 17q4-5 8 0z'][lv],e=lv<2?'<circle cx="8.700" cy="10.500" r="1.100"/><circle cx="15.300" cy="10.500" r="1.100"/>':'<path d="M7 9l3 1.700M17 9l-3 1.700" class="ln"/><circle cx="9" cy="11.800" r="1"/><circle cx="15" cy="11.800" r="1"/>';return `<svg class="face f${lv} ${c||''}" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12.500" r="9.500" class="bg"/>${e}<path d="${m}" class="ln"/>${lv===3?'<path d="M4 3q2 1 1 3M20 3q-2 1-1 3M12 .5v2" class="st"/>':''}</svg>`;};

/* ---------- 혈압 ---------- */
let bp=110,test=null;const lvl=()=>bp<128?0:bp<150?1:bp<175?2:3;
function paintBp(){const l=lvl();q('#gbp').textContent=Math.round(bp);q('#gbar').style.width=clamp((bp-90)/110*100,3,100)+'%';q('#gauge').dataset.l=l;if(q('#gface').dataset.l!==String(l)){q('#gface').dataset.l=l;q('#gface').innerHTML=face(l);}q('#gsay').textContent=['평온','슬슬 올라옴','꽤 킹받음','폭발 직전'][l];}
function rage(n){bp=Math.min(200,bp+n);S.hits++;saveSoon();if(test)test.r+=n;if(bp>=200)boom();paintBp();}
function boom(){S.booms++;save();bp=138;buzz([60,40,120]);const b=q('#boom');b.innerHTML=`<div>${face(3)}<b>${pick(['혈압계가 터졌습니다','측정 범위를 넘었습니다','연구원들이 대피했습니다'])}</b><span>지금까지 ${S.booms}번째</span></div>`;b.classList.add('on');setTimeout(()=>b.classList.remove('on'),1500);}
setInterval(()=>{if(bp>110&&!document.hidden){bp=Math.max(110,bp-.6);paintBp();}},1000);

/* ---------- 알림, 창 ---------- */
let tt=0;function toast(m){const t=q('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),2300);}
let sheetOn=false,sheetEnd=null,lastF=null;
function sheet(h,end){lastF=document.activeElement;q('#panel').onclick=q('#panel').onpointerdown=null;q('#panel').innerHTML=h;q('#sheet').hidden=false;requestAnimationFrame(()=>q('#sheet').classList.add('on'));sheetEnd=end||null;if(!sheetOn){sheetOn=true;history.pushState(Object.assign({},cur,{sheet:1}),'');}q('#panel').focus({preventScroll:true});}
function hideSheet(){sheetOn=false;q('#sheet').classList.remove('on');q('#sheet').hidden=true;const e=sheetEnd;sheetEnd=null;if(e)e();if(lastF&&lastF.isConnected)lastF.focus({preventScroll:true});}
let after=null,closing=false,pass=false,out=null;function closeSheet(then){if(!sheetOn){then&&then();return;}after=then||null;closing=true;history.back();}

/* ---------- 화면 옮기기 ---------- */
let cur={v:'home',tab:'lab'},homeY={};
const hashOf=s=>s.v==='g'?'#g='+s.id:s.v==='x'?'#x='+s.id:s.v==='q'?'#q='+s.id:' ';
function go(s,rep){if(cur.v==='home')homeY[cur.tab]=scrollY;const u=s.v==='home'||s.v==='t'?location.pathname+location.search:hashOf(s);history[rep?'replaceState':'pushState'](s,'',u);render(s);}
function back(){leave('tap');}
let dup=false;/* 뒤로만 눌러 나갈 때는 브라우저가 첫 화면 기록을 건너뛰어 앱 밖으로 나가므로, 그 자리를 첫 화면으로 바꾼다 */
function exitRoom(popped){if(popped===true&&(cur.v==='x'||cur.v==='g')){const t=destT||'lab';destT='';out=null;dup=true;return go({v:'home',tab:t},1);}pass=cur.v==='x'||cur.v==='g';out=null;if(history.state&&history.state.v&&history.state.v!=='home')history.back();else{const t=destT||'lab';destT='';go({v:'home',tab:t},1);}}
addEventListener('popstate',e=>{
  if(sheetOn&&out&&!closing){adv(true);return;}closing=false;
  if(sheetOn){hideSheet();const a=after;after=null;a&&a();return;}
  const s=e.state&&e.state.v?e.state:fromHash()||{v:'home',tab:'lab'};
  if(dup&&cur.v==='home'&&s.v==='home'){dup=false;history.back();return;}
  if(!pass&&(cur.v==='x'||cur.v==='g')&&s.v==='home'&&hard()){history.pushState(cur,'',hashOf(cur));leave('sys');return;}
  if(cur.v==='c'&&co&&!co.done&&s.v!=='c'){history.pushState(cur,'');askCo();return;}
  if(cur.v==='t'&&test&&!test.done&&s.v!=='t'){history.pushState(cur,'');askQuit();return;}
  if(destT&&s.v==='home'){const t=destT;destT='';s.tab=t;history.replaceState(s,'');}
  if(cur.v==='t')test=null;if(s.v==='c'&&!co){history.replaceState({v:'home',tab:'lab'},'');return render({v:'home',tab:'lab'});}
  render(s);
});
function fromHash(){const m=location.hash.match(/^#(g|x|q)=(.+)$/);if(!m)return null;if(m[1]==='g'&&ID.has(m[2]))return {v:'g',id:m[2]};if(m[1]==='x'&&EX(m[2]))return {v:'x',id:m[2]};if(m[1]==='q'&&unpack(m[2]))return {v:'q',id:m[2]};return null;}
function render(s){
  pass=false;out=null;pen=0;resetBack();stopExp();calmBo();cur={v:s.v,tab:s.tab||'lab',id:s.id};const home=s.v==='home';
  document.body.classList.toggle('inroom',!home);q('#room').hidden=home;q('#home').hidden=!home;
  if(!home&&s.v!=='t')test=null;if(s.v!=='c')co=null;
  if(home){window.activeGag=null;drawHome(cur.tab);scrollTo(0,homeY[cur.tab]||0);document.title='킹받는 연구소';}
  else{room(s);scrollTo(0,0);}
  qa('.nav [data-tab]').forEach(b=>b.setAttribute('aria-current',home&&b.dataset.tab===cur.tab?'page':'false'));
}

/* ---------- 순순히 안 보내 주는 뒤로 가기 ---------- */
let pen=0,runT=0,destT='';
const hard=()=>cur.v!=='x'&&cur.v!=='g'?0:xs&&xs.on?[0,3,5,7,10][S.lv]:[0,1,2,2,3][S.lv];
function resetBack(){clearInterval(runT);qa('.fakeb').forEach(x=>x.remove());const b=q('.rh [data-a=back]');if(b){b.style.cssText='';b.classList.remove('away');}}
const mkOut=(n,tap,done)=>({left:n,n,tap,seen:[],done,t0:Date.now(),s:0});
function leave(src,tab){
  if(!out){const n=hard();if(tab)destT=tab;if(!n)return exitRoom();out=mkOut(n+pen,Math.floor(n/2));}
  if(out.left<=0)return finish();
  if(src==='tap'&&out.tap>0){out.tap--;out.left--;return dodge();}
  resetBack();sheet('',()=>{full(0);out=null;});trick();}
function gate(fn){const n=[0,1,2,3,4][S.lv];if(!n||!sheetOn)return closeSheet(fn);out=mkOut(n,0,fn);sheetEnd=()=>{full(0);out=null;};trick();}
const full=on=>q('#sheet').classList.toggle('full',!!on);
/* 나가는 데 걸린 시간을 적고 정말로 내보낸다 */
function finish(popped){const o=out,f=()=>{const t=(Date.now()-o.t0)/1000;S.esc.n=(S.esc.n||0)+1;S.esc.b=S.esc.b?Math.min(S.esc.b,t):t;S.esc.w=Math.max(S.esc.w||0,t);save();(o.done||exitRoom)(!!popped);setTimeout(()=>toast(pick([`나가시는 데 ${sec(t)} 걸렸어요`,`탈출 성공. ${sec(t)} 만이에요`,'벌써요? 또 오세요'])),120);};if(!sheetOn)return f();if(popped){hideSheet();f();}else closeSheet(f);}
function adv(popped){const o=out;if(!o)return;if(o.left<=0)return finish(popped);
  if(S.lv>2&&!o.det&&cur.v==='x'&&!o.done&&o.left<=o.n/2){o.det=1;const f=()=>{const y=pick(EXPS.filter(e=>e.id!==cur.id&&e.hell));go({v:'x',id:y.id},1);out=o;o.tap=1;buzz([40,30,40]);toast(`뒤로 가다가 ‘${y.t}’로 나왔어요`);};if(popped){hideSheet();f();}else closeSheet(f);return;}
  if(popped)history.pushState(Object.assign({},cur,{sheet:1}),'');else rage(3);trick();}
function dodge(){resetBack();const b=q('.rh [data-a=back]'),r=b.getBoundingClientRect(),W=innerWidth,H=innerHeight,k=pick(['jump','drop','tiny','turn','many','many','run','run']);b.classList.add('away');rage(4);buzz(15);
  const to=(x,y,o)=>{b.style.translate=`${Math.round(x-r.left)}px ${Math.round(y-r.top)}px`;Object.assign(b.style,o||{});},rx=()=>14+Math.random()*(W-r.width-28),ry=()=>90+Math.random()*Math.max(40,H*.6);
  if(k==='drop')to(r.left,H-r.height-18,{rotate:'-24deg'});else if(k==='tiny')to(rx(),ry(),{scale:'.65'});else if(k==='turn')to(W-r.width-12,r.top,{rotate:'180deg'});else to(rx(),ry());
  if(k==='run')runT=setInterval(()=>{if(b.isConnected&&!document.hidden)to(rx(),ry());},[0,1500,1200,1000,850][S.lv]);
  if(k==='many')for(let i=0;i<S.lv+2;i++){const f=document.createElement('button');f.type='button';f.className='ib away fakeb';f.setAttribute('aria-label','뒤로처럼 생긴 단추');f.innerHTML=b.innerHTML;f.style.left=rx()+'px';f.style.top=ry()+'px';f.onclick=()=>{f.remove();rage(3);toast(pick(['뒤로처럼 생긴 단추였어요','이건 장식이에요','아깝네요. 옆 거였어요']));};b.after(f);}
  toast({jump:'뒤로 단추가 자리를 옮겼어요',drop:'뒤로 단추가 떨어졌어요',tiny:'뒤로 단추가 주눅 들었어요',turn:'뒤로 돌았어요',many:'이 가운데 하나만 진짜예요',run:'뒤로 단추가 산책을 나갔어요'}[k]);}
const TR=['sure','why','load','slide','wait','word','coin','fake','hold','form','still','chase','order','lift','quiz'];
function trick(force){
  if(!out)return;full(0);q('#toast').classList.remove('on');out.left--;let K=TR.filter(k=>!out.seen.includes(k)&&(k!=='fake'||!out.done));if(!K.length){out.seen=[];K=TR.slice(0,7);}const k=force||(S.lv>1&&!out.done&&!out.seen.includes('fake')&&out.left<=1?'fake':pick(K));out.seen.push(k);const p=q('#panel'),me=out,id=++out.s;p.scrollTop=0;p.onclick=p.onpointerdown=null;
  const live=()=>out===me&&sheetOn&&me.s===id,ok=()=>{if(live()){me.s++;adv();}},no=()=>{pen=Math.min(3,pen+1);closeSheet();toast('안 가실 줄 알았어요');},later=(f,t)=>setTimeout(()=>{if(live())f();},t);
  const put=(t,m,bs)=>{p.dataset.k=k;p.innerHTML=`<h2>${t}</h2><p>${m}</p>${bs.length?`<div class="${bs.length>2?'outs':'row2'}">${bs.map((b,i)=>`<button type="button" class="b ${b[2]||''}" data-o="${i}">${b[0]}</button>`).join('')}</div>`:''}`;p.querySelectorAll('[data-o]').forEach((e,i)=>e.onclick=()=>bs[i][1](e));},add=h=>p.insertAdjacentHTML('beforeend',h),$=s=>p.querySelector(s);
  const stay=['계속 있기',no,'hot'],msg=t=>{$('p').textContent=t;rage(2);};
  if(k==='sure'){const T=[['정말 가세요?','방금까지 재밌게 계셨잖아요'],['진짜로요?','혹시 잘못 누르셨을까 봐서요'],['저 때문인가요?','고칠게요. 뭐든지요'],['마지막으로 여쭤볼게요','이번엔 정말 마지막이에요']],N=[1,2,2,3,4][S.lv];let n=0;put(T[0][0],T[0][1],[['나가기',()=>{if(++n>=N)return ok();$('h2').textContent=T[n][0];msg(T[n][1]);const r=$('.row2');r.append(r.firstChild);}],stay]);}
  else if(k==='why'){let n=0;const M=['그 이유는 오늘 접수가 끝났어요. 다른 이유를 골라 주세요','그건 이유가 아니라 핑계래요. 하나만 더요'],f=e=>{if(n<(S.lv>2?2:1)){msg(M[n++]);e.disabled=true;}else ok();};put('왜 나가세요?','하나만 고르시면 돼요',[['바빠서',f],['화나서',f],['무서워서',f],['엄마가 불러서',f]]);}
  else if(k==='load'){put('나가는 중','0%',[]);add('<div class="ld"><i></i></div>');const L=S.lv>2?[0,34,71,99,99,99,12,60,99,40,80,100]:[0,34,71,99,99,12,60,100];let i=0;const f=()=>{const v=L[i++];$('p').textContent=v+'%';$('.ld i').style.width=v+'%';if(v<L[i-2]){$('h2').textContent=v===12?'반대로 가고 있었네요':'두고 온 게 있어서 돌아가는 중';rage(2);}later(i>=L.length?ok:f,430);};f();}
  else if(k==='slide'){put('밀어서 나가기','끝까지 밀어 주세요',[]);add('<input type="range" class="rng" min="0" max="100" value="0" aria-label="밀어서 나가기">');const r=$('input');let n=0;r.onchange=()=>{if(+r.value<96){r.value=0;msg('끝까지요, 끝까지');}else if(n++<(S.lv>2?2:1)){r.value=0;r.style.direction=n%2?'rtl':'ltr';msg(n%2?'이쪽은 들어오는 쪽이었어요. 반대로 밀어 주세요':'아니다, 처음 그쪽이 맞았어요');}else ok();};}
  else if(k==='wait'){let n=S.lv>2?5:3;put('나가는 줄이 있어요',`앞에 ${n}명이 나가고 있어요`,[stay]);let cut=S.lv>1;const M=['거의 다 신었어요','한 명이 신발을 신고 있어요','한 명이 인사가 길어요','한 명이 우산을 찾고 있어요'];const f=()=>{n--;if(n===1&&cut){cut=false;n=3;msg('일행이라면서 두 명이 끼어들었어요. 앞에 3명');}else if(n>0)$('p').textContent=`앞에 ${n}명. ${M[n-1]||'천천히 줄고 있어요'}`;else return ok();later(f,1100);};later(f,1100);}
  else if(k==='word')S.lv>2?put('나가지 않는 것을 취소하지 않으시겠어요?','‘아니요’를 누르면 나가져요. 아마도요',shuf([['네',no],['아니요',ok,'hot']])):put('나가지 않는 것을 취소할까요?','취소하면 나가져요',shuf([['취소를 취소',no],['취소',ok,'hot']]));
  else if(k==='coin')put('나가는 건 0원이에요','딱 맞게 내 주세요',shuf([['0원',ok],['1원',()=>msg('거스름돈이 없어요')],['10원',()=>msg('너무 많이 내셨어요')],['공짜 아니에요?',()=>msg('0원은 0원이에요')]]));
  else if(k==='fake'){p.dataset.k=k;full(1);p.innerHTML='<div class="fk wrap" inert>'+q('.nav').outerHTML+q('#home').innerHTML+'</div>';p.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));$('[data-tab=lab]').setAttribute('aria-current','page');let d=0;const f=()=>{if(d++||!live())return;full(0);rage(8);buzz([30,40,80]);put('아직 안이에요','첫 화면을 그대로 그려 둔 그림이었어요. 잘 그렸죠?',[['진짜로 나가기',ok]]);};later(()=>{p.onclick=f;},250);later(f,7000);}
  else if(k==='hold'){let n=0,h=0,on=false,l=0;const N=[2,2.5,3,4,5][S.lv];put('꾹 눌러서 나가기',`${N}초 동안 떼지 마세요`,[]);add('<button type="button" class="b hot wide hb">누르고 있기</button>');const b=$('.hb'),lp=()=>{if(!on||!live())return;const w=performance.now();h+=(w-l)/1000;l=w;if(S.lv>1&&!n&&h>N*.85){n=1;h=N*.2;msg('방금 살짝 뜨셨어요. 조금 뒤로 돌릴게요');}b.style.setProperty('--h',h/N);if(h>=N){on=false;return ok();}requestAnimationFrame(lp);},dn=e=>{if(e.cancelable)e.preventDefault();if(on)return;on=true;l=performance.now();lp();},up=()=>{if(!on)return;on=false;h=0;b.style.setProperty('--h',0);if(live())msg('떼셨네요. 처음부터요');};b.addEventListener('pointerdown',dn);for(const v of['pointerup','pointerleave','pointercancel','keyup'])b.addEventListener(v,up);b.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)dn(e);});b.addEventListener('contextmenu',e=>e.preventDefault());}
  else if(k==='form'){const T=['즐거웠습니다','곧 다시 오겠습니다','나가는 건 제 잘못입니다','이 창이 마음에 듭니다'];let n=S.lv>1?2:1;put('퇴실 신청서','모두 확인하고 눌러 주세요',[]);add(T.map((t,i)=>`<button type="button" class="ck" aria-pressed="false" data-i="${i}">${t}</button>`).join('')+'<button type="button" class="b hot wide sb">신청</button>');const C=[...p.querySelectorAll('.ck')];C.forEach((c,i)=>c.onclick=()=>{const v=c.getAttribute('aria-pressed')!=='true';c.setAttribute('aria-pressed',v);if(v&&n>0&&C.every(x=>x.getAttribute('aria-pressed')==='true')){n--;C[(i+1+n)%4].setAttribute('aria-pressed',false);msg('하나가 저절로 풀렸어요. 가끔 그래요');}});$('.sb').onclick=()=>C.every(x=>x.getAttribute('aria-pressed')==='true')?ok():msg('빠진 칸이 있어요');}
  else if(k==='still'){const N=[3,4,5,6,8][S.lv];let t=N;put('가만히 계시면 나가져요',`${N}초만 아무것도 누르지 마세요`,[]);add(`<div class="huge">${N}</div>`);add('<button type="button" class="b hot wide">빨리 나가기</button>');p.onpointerdown=()=>{if(!live())return;if(t<N)msg('누르셨네요. 처음부터 셀게요');t=N;$('.huge').textContent=N;};const f=()=>{t--;$('.huge').textContent=Math.max(0,t);if(t<=0)return ok();later(f,1000);};later(f,1000);}
  else if(k==='chase'){let n=[3,4,6,8,10][S.lv];put('나가기를 잡아 주세요','도망은 가도 멀리는 못 가요',[]);add('<div class="chb"><button type="button" class="b hot">나가기</button></div>');const b=$('.chb .b'),mv=()=>{b.style.left=Math.random()*68+'%';b.style.top=Math.random()*76+'%';};mv();b.onclick=()=>{if(--n<=0)return ok();rage(2);mv();b.textContent=n===1?'이제 지쳤어요':n%3?'나가기':'여기예요';};}
  else if(k==='order'){const N=[4,5,6,8,9][S.lv];let w=1;put('작은 수부터 누르면 문이 열려요',`1부터 ${N}까지`,[]);add('<div class="odr"></div>');const d=$('.odr'),dr=()=>{d.innerHTML='';for(const i of shuf([...Array(N).keys()])){const b=document.createElement('button');b.type='button';b.className='b';b.textContent=i+1;b.disabled=i+1<w;b.onclick=()=>{if(i+1===w){if(++w>N)return ok();if(S.lv>1)dr();else b.disabled=true;}else{w=1;msg('순서가 틀렸어요. 1부터 다시요');dr();}};d.append(b);}};dr();}
  else if(k==='lift'){let f=-3,sk=S.lv>1?2:1;const nm=()=>f<0?`지하 ${-f}층`:`${f}층`;put('승강기를 타고 나가세요','출구는 1층이에요',[]);add('<div class="huge lf"></div><div class="row2"><button type="button" class="b u">위로</button><button type="button" class="b d">아래로</button></div><button type="button" class="b hot wide o">문 열기</button>');const s=()=>{$('.lf').textContent=nm();};s();$('.u').onclick=()=>{let n=f+1||1;if(n===1&&sk>0){sk--;n=2;msg('1층은 그냥 지나쳤어요');}f=Math.min(9,n);s();};$('.d').onclick=()=>{let n=f-1||-1;if(n===1&&sk>0){sk--;n=-1;msg('또 지나쳤네요. 미안해요');}f=Math.max(-5,n);s();};$('.o').onclick=()=>f===1?ok():msg(f<0?'문밖이 벽이에요':'여기서 나가시면 다쳐요');}
  else{let n=S.lv>2?2:1;const mk=()=>{const a=12+Math.floor(Math.random()*30),b=13+Math.floor(Math.random()*30),c=2+Math.floor(Math.random()*8),r=a+b-c;put('나가는 암호',`${a} 더하기 ${b} 빼기 ${c}는 얼마일까요?`,shuf([r,r+10,r+c,r-1]).map(v=>[String(v),()=>{if(v!==r){mk();return msg($('p').textContent+' 방금 건 틀렸어요');}if(--n<=0)return ok();mk();}]));};mk();}
  p.focus({preventScroll:true});}

/* ---------- 실험실 ---------- */
const DAY=EXPS.filter(e=>!e.long&&e.id!=='run'),todayX=()=>{const d=new Date();return DAY[Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)%DAY.length];};
function streak(){let n=0,d=new Date();if(!S.days[day(d)])d.setDate(d.getDate()-1);while(S.days[day(d)]){n++;d.setDate(d.getDate()-1);}return n;}
const xCard=e=>{const r=S.exp[e.id];return `<button type="button" class="xc ${e.hell?'hl':''} ${e.nw===2?'nw2':''} ${bestOf(e.id)?'ok':''}" data-x="${e.id}">${svg(e.ic)}<b>${e.t}</b><span>${e.d}</span><em>${S.lv>2&&r&&r[kk()]?'도장 압수됨':bestOf(e.id)?sec(bestOf(e.id)):e.long&&S.adv['tower'+S.lv]&&S.adv['tower'+S.lv].m?`최고 ${S.adv['tower'+S.lv].m}m`:r&&r.f?`${r.f}번 실패`:'아직 못 끝냄'}</em></button>`;};
let fq='',fc='all';
function drawHome(tab){
  const h=q('#home');h.dataset.tab=tab;
  if(tab==='lab'){
    const t=todayX(),dn=S.days[day()],k=streak(),HX=EXPS.filter(e=>e.hell),MX=EXPS.filter(e=>!e.hell),dc=a=>a.filter(e=>bestOf(e.id)).length,left=SECS.filter(s=>!S.visited.includes(s[0])).length;
    h.innerHTML=`<header class="hd"><h1>킹받는 연구소</h1></header>
    <div class="top2"><button type="button" class="hero" data-a="test">${face(2)}<div><b>인내심 검사</b><span>일곱 가지를 견디면 판정서가 나와요</span></div><i class="stamp">${S.tests[0]?S.tests[0].s+'점':'미검사'}</i></button>
    <button type="button" class="today" data-x="${t.id}">${svg(t.ic)}<div><small>오늘의 실험${k?` · ${k}일째 참는 중`:''}</small><b>${t.t}</b></div><em>${dn?'완료':'하기'}</em></button></div>
    <div class="lvs" role="group" aria-label="맵기">${LV.map((n,i)=>`<button type="button" data-lv="${i}" aria-pressed="${S.lv===i}"><b>${n}</b><span>${['방해 없음','다 와서 무너짐','사람 할 짓이 아님','받은 도장도 뺏어 감','저주까지 걸어 드림'][i]}</span></button>`).join('')}</div>
    <button type="button" class="mk co" data-a="course">${svg('<path d="M12 20C5 15 4 11 4 9a4 4 0 0 1 8-1 4 4 0 0 1 8 1c0 2-1 6-8 11z"/>')}<div><b>목숨 걸고 다섯 판</b><span>${coSay()}</span></div></button>
    <h2 class="h">지옥 실험 <small>${dc(HX)} / ${HX.length}</small></h2><div class="xg">${HX.slice().sort((a,b)=>(b.nw||0)-(a.nw||0)).map(xCard).join('')}</div>
    <h2 class="h">생활 실험 <small>${dc(MX)} / ${MX.length}</small></h2><div class="xg">${MX.map(xCard).join('')}</div>
    <h2 class="h">화풀이</h2><button type="button" class="mk" data-a="smash">${svg('<path d="M6 9V4h12v5M6 17H4V9h16v8h-2M8 14h8v6H8z"/>')}<div><b>프린터 부수기</b><span>용지 걸림 한 번에 주먹 한 번. ${S.smash?`지금까지 ${S.smash}대`:'혈압이 내려가요'}</span></div></button>
    <h2 class="h">친구 괴롭히기</h2><button type="button" class="mk" data-a="make">${svg('<path d="M4 5h16v11H9l-5 4zM9 10.500h6"/>')}<div><b>거절할 수 없는 질문 만들기</b><span>'아니요'를 누르려고 하면 도망갑니다. 링크로 보내세요</span></div></button>
    <h2 class="h">눌러도 소용없는 서류 100장</h2><div class="xg s">${shuf(SECS.filter(s=>!S.visited.includes(s[0])).concat(SECS)).slice(0,4).filter((s,i,a)=>a.indexOf(s)===i).map(fCard).join('')}</div><button type="button" class="b wide" data-a="rnd">${left?`안 본 서류 ${left}장 가운데 아무거나`:'아무거나 한 장'}</button>`;
  }else if(tab==='files'){
    h.innerHTML=`<header class="hd"><h1>서류함</h1><button type="button" class="b sm" data-a="rnd">아무거나</button></header><label class="find">${svg('<circle cx="11" cy="11" r="6"/><path d="M16 16l4 4"/>')}<input id="fq" type="search" placeholder="이름이나 내용으로 찾기" value="${esc(fq)}" autocomplete="off" aria-label="서류 찾기"></label>
    <div class="chips" role="group" aria-label="종류">${[['all','모두'],['new','안 본 것'],['fav','찜'],...Object.entries(CN)].map(([k,n])=>`<button type="button" data-c="${k}" aria-pressed="${fc===k}">${n}</button>`).join('')}</div><div class="xg f" id="fl"></div>`;
    drawFiles();q('#fq').oninput=e=>{fq=e.target.value;drawFiles();};
  }else drawMe(h);
}
const intro={};
const fCard=s=>{const id=s[0];return `<button type="button" class="fc ${S.visited.includes(id)?'seen':''}" data-g="${id}">${svg(I[catOf[id]||'life'])}<b>${s[1]}</b><span>${esc(intro[id]||'')}</span>${S.fav.includes(id)?'<i class="fv" aria-label="찜"></i>':''}</button>`;};
function drawFiles(){const t=fq.trim().toLowerCase(),L=SECS.filter(s=>(fc==='all'||(fc==='fav'?S.fav.includes(s[0]):fc==='new'?!S.visited.includes(s[0]):catOf[s[0]]===fc))&&(!t||(s[1]+' '+(intro[s[0]]||'')).toLowerCase().includes(t)));
  q('#fl').innerHTML=L.length?L.map(fCard).join(''):`<p class="none">${fc==='fav'&&!t?'별을 누른 서류가 여기에 모여요.':fc==='new'&&!t?'백 장을 다 보셨어요. 대단하고 걱정됩니다.':'찾는 서류가 없어요. 원래 없었을 수도 있고요.'}</p>`;}

/* ---------- 판정서 ---------- */
const GR=[[90,'돌부처급','화를 어디에 두고 오셨나요'],[75,'잘 참는 사람','속으로는 세 번 욕했습니다'],[55,'보통 사람','건강하게 화가 납니다'],[35,'빨리 끓는 사람','양은냄비와 비슷합니다'],[0,'이미 끓은 사람','휴대폰은 무사한가요']];
const grade=s=>GR.find(g=>s>=g[0]);
function drawMe(h){
  const t=S.tests[0],best=S.tests.reduce((a,x)=>Math.max(a,x.s),0),xs=EXPS.filter(e=>S.exp[e.id]&&S.exp[e.id].n);
  h.innerHTML=`<header class="hd"><h1>판정서</h1></header><div class="me"><section class="paper">${t?`<small>${t.d} 검사</small><h2>${grade(t.s)[1]}</h2><p>${grade(t.s)[2]}</p><div class="big2">${t.s}<i>점</i></div>`:`<h2>아직 검사하지 않음</h2><p>인내심 검사를 받으면 여기에 도장이 찍혀요</p>`}<dl><div><dt>본 서류</dt><dd>${S.visited.length} / 100</dd></div><div><dt>끝낸 실험</dt><dd>${xs.length} / ${EXPS.length}</dd></div><div><dt>킹받은 횟수</dt><dd>${S.hits.toLocaleString()}</dd></div><div><dt>혈압계 터뜨림</dt><dd>${S.booms}</dd></div><div><dt>수포로 돌아감</dt><dd>${S.back.toLocaleString()}</dd></div><div><dt>포기</dt><dd>${S.quit}</dd></div><div><dt>압수당한 도장</dt><dd>${EXPS.filter(e=>S.exp[e.id]&&(S.exp[e.id].k3||S.exp[e.id].k4)).length}</dd></div><div><dt>다섯 판 완주</dt><dd>${Object.values(S.co).reduce((a,x)=>a+(x.n||0),0)}</dd></div>${S.esc.n?`<div><dt>가장 오래 걸린 탈출</dt><dd>${sec(S.esc.w)}</dd></div>`:''}<div><dt>부순 프린터</dt><dd>${S.smash}</dd></div></dl>${t?'<i class="seal">킹받음<br>확인</i>':''}</section>
  <div class="row2">${t?`<button type="button" class="b" data-a="card">그림으로 보내기</button>`:''}<button type="button" class="b hot" data-a="test">${t?'다시 검사받기':'검사받기'}</button></div>
  ${S.tests.length>1?`<h2 class="h">지난 검사 <small>최고 ${best}점</small></h2><ul class="ls">${S.tests.slice(0,10).map(x=>`<li><span>${x.d}</span><b>${grade(x.s)[1]}</b><em>${x.s}점</em></li>`).join('')}</ul>`:''}
  <h2 class="h">실험 기록</h2>${xs.length?`<ul class="ls">${xs.map(e=>`<li><span>${e.t}</span><b>${S.exp[e.id].n}번 끝냄</b><em>${[4,3,2,1,0].filter(l=>S.exp[e.id][bk(l)]).slice(0,1).map(l=>`${l?LV[l]+' ':''}${sec(S.exp[e.id][bk(l)])}`)[0]||''}</em></li>`).join('')}</ul>`:'<p class="none">끝낸 실험의 가장 빠른 시간이 여기에 남아요.</p>'}
  <h2 class="h">설정</h2><div class="set"><div><span>화면</span><div class="seg">${[['auto','기기대로'],['light','밝게'],['dark','어둡게']].map(([k,n])=>`<button type="button" data-th="${k}" aria-pressed="${(localStorage.getItem('gaglab.theme')||'auto')===k}">${n}</button>`).join('')}</div></div>${navigator.vibrate?`<div><span>진동</span><div class="seg"><button type="button" data-bz="on" aria-pressed="${localStorage.getItem('gaglab.buzz')!=='off'}">켜기</button><button type="button" data-bz="off" aria-pressed="${localStorage.getItem('gaglab.buzz')==='off'}">끄기</button></div></div>`:''}<div><span>모기 소리</span><div class="seg"><button type="button" data-sd="on" aria-pressed="${localStorage.getItem('gaglab.sound')!=='off'}">켜기</button><button type="button" data-sd="off" aria-pressed="${localStorage.getItem('gaglab.sound')==='off'}">끄기</button></div></div>${inst?'<button type="button" data-a="inst"><span>앱으로 설치</span></button>':''}<button type="button" data-a="wipe"><span>기록 모두 지우기</span></button></div></div>`;
}
function setTheme(k){try{k==='auto'?localStorage.removeItem('gaglab.theme'):localStorage.setItem('gaglab.theme',k);}catch(e){}const d=k==='dark'||(k==='auto'&&matchMedia('(prefers-color-scheme:dark)').matches);document.documentElement.dataset.theme=d?'dark':'light';q('meta[name=theme-color]').content=d?'#191b20':'#f3efe4';}
try{matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{if(!localStorage.getItem('gaglab.theme'))setTheme('auto');});}catch(e){}

/* ---------- 방 ---------- */
let xs=null;
function stopExp(){if(xs){xs.on=false;cancelAnimationFrame(xs.raf);xs.to.forEach(clearTimeout);xs.end.forEach(f=>f());xs=null;}q('#exp').innerHTML='';}
function room(s){
  const g=s.v==='g'||(s.v==='t'&&test&&test.seq[test.i]&&test.seq[test.i][0]==='g'),st=s.v==='t'&&test?test.seq[test.i]:s.v==='c'&&co?['x',co.seq[co.i]]:[s.v,s.id];if(s.v==='c'&&!co)return go({v:'home',tab:'lab'},1);
  q('#gags').hidden=!g;q('#exp').hidden=g;q('#rf').hidden=s.v!=='g';q('#favb').hidden=s.v!=='g';q('#room [data-a=share]').hidden=s.v==='t'||s.v==='q'||s.v==='c';q('#gauge').hidden=s.v==='q';calmBo();q('#room').dataset.v=s.v;paintBp();
  if(s.v==='q'){q('#rno').textContent='';q('#rname').textContent='질문이 도착했어요';return ask(s.id);}
  if(s.v==='t'&&!test){q('#rno').textContent='';q('#rname').textContent='인내심 검사';q('#gags').hidden=true;return go({v:'home',tab:'me'},1);}
  if(s.v==='t'&&test.done)return testEnd();
  q('#rno').textContent=s.v==='c'?`${LV[S.lv]} · ${co.i+1} / 5`:s.v==='t'?`인내심 검사 ${test.i+1} / ${test.seq.length}`:g?`서류 ${SECS.findIndex(x=>x[0]===st[1])+1}호 · ${CN[catOf[st[1]]]}`:`${LV[S.lv]} 실험`;
  if(g){openGag(st[1]);}
  else{q('#rname').textContent=EX(st[1]).t;runExp(EX(st[1]));}
  document.title=q('#rname').textContent+' · 킹받는 연구소';
  drawSide(s,st[1]);
}
function openGag(id){window.activeGag=id;qa('#gags .sec').forEach(x=>x.classList.toggle('on',x.id==='s-'+id));q('#rname').textContent=nameOf(id);const f=S.fav.includes(id);q('#favb').setAttribute('aria-pressed',f);if(!S.visited.includes(id)){S.visited.push(id);saveSoon();}}
function drawSide(s,id){let a=q('#side');if(!a){a=document.createElement('aside');a.id='side';q('#room').appendChild(a);}a.hidden=s.v==='t'||s.v==='c';if(a.hidden)return;
  a.innerHTML=s.v==='x'?`<h2>다른 실험</h2>${EXPS.map(e=>`<button type="button" data-x="${e.id}" aria-current="${e.id===id}">${svg(e.ic)}<span>${e.t}</span><em>${bestOf(e.id)?sec(bestOf(e.id)):''}</em></button>`).join('')}`:`<h2>서류 목록</h2>${SECS.map(x=>`<button type="button" data-g="${x[0]}" aria-current="${x[0]===id}" class="${S.visited.includes(x[0])?'seen':''}">${svg(I[catOf[x[0]]])}<span>${x[1]}</span></button>`).join('')}`;
  const c=a.querySelector('[aria-current=true]');if(c)a.scrollTop=Math.max(0,c.offsetTop-140);}

/* ---------- 실험 돌리기 ---------- */
function runExp(e){
  stopExp();const x=xs={on:true,to:[],raf:0,tick:[],end:[],t:0,r:0,f:0,last:0,e},b=q('#exp');
  b.innerHTML='<div class="eh"><span data-h></span><time>0.0초</time></div><div class="eb" data-e="'+e.id+'"></div><p class="say" aria-live="polite"></p><p class="nag" hidden></p><button type="button" class="gv" data-a="give" hidden>포기하기</button>';
  const say=b.querySelector('.say'),hd=b.querySelector('[data-h]'),tm=b.querySelector('time');hd.textContent=e.d;
  const api={lv:Math.min(2,S.lv),k:S.lv,mad:S.lv>2,key:S.lv,paused:()=>sheetOn,time(v){x.t=v;},now:()=>x.t,end(f){x.end.push(f);},save:k=>S.adv[k]||(S.adv[k]={}),store:saveSoon,sound:()=>localStorage.getItem('gaglab.sound')!=='off',
    fail(m,n){if(!x.on)return;x.f++;S.back++;if(cur.v==='c')hurt(x);const r=S.exp[e.id]||(S.exp[e.id]={n:0});r.f=(r.f||0)+1;api.rage(n||6);api.say(m);if(x.f>=3&&cur.v==='x')b.querySelector('.gv').hidden=false;if(cur.v==='c')return;if(S.lv>2&&x.f%(e.id==='claw'?15:S.lv===4?2:5)===0)take(e);else if(x.f%4===2)nag(x.f);},
    win(){if(!x.on)return;x.on=false;buzz(30);setTimeout(()=>won(e,x),420);b.classList.add('won');setTimeout(()=>b.classList.remove('won'),420);},rage(n){if(!x.on)return;x.r+=n;rage(n*.8);buzz(12);const p=b.querySelector('.eb');p.classList.remove('shk');void p.offsetWidth;p.classList.add('shk');},say(s){say.textContent=s;say.classList.remove('nw');void say.offsetWidth;say.classList.add('nw');},head(s){hd.textContent=s;},tick(f){x.tick.push(f);},later(f,ms){const i=setTimeout(()=>{if(xs===x)f();},ms);x.to.push(i);return i;}};
  x.api=api;e.mount(b.querySelector('.eb'),api);if(cur.v==='c')hearts();if(S.lv===4)curse(api);
  const loop=n=>{if(xs!==x||!x.on)return;const dt=x.last?Math.min(.1,(n-x.last)/1000):0;x.last=n;if(!document.hidden&&!sheetOn){x.t+=dt;x.tick.forEach(f=>f(dt));if(x.on)tm.textContent=x.t.toFixed(1)+'초';}x.raf=requestAnimationFrame(loop);};x.raf=requestAnimationFrame(loop);window.__exp=x;
}
function won(e,x){
  if(xs!==x)return;calmBo();const K=bk(S.lv),r=S.exp[e.id]||(S.exp[e.id]={n:0}),nw=!r[K]||x.t<r[K],Q=S.lv>2?kk():'',old=r[K]||(Q&&r[Q])||0;r.n++;if(Q&&r[Q]){r[K]=Math.min(r[Q],+x.t.toFixed(1));delete r[Q];}else if(nw)r[K]=+x.t.toFixed(1);if(e===todayX())S.days[day()]=e.id;save();
  if(test&&cur.v==='t')return testNext();if(cur.v==='c')return coNext();
  if(S.lv)return stampIt(()=>result());result();
  function result(){const i=EXPS.indexOf(e),n=EXPS.slice(i+1).concat(EXPS.slice(0,i)).find(y=>!bestOf(y.id))||EXPS[(i+1)%EXPS.length];
  q('#exp').innerHTML=`<div class="res"><i class="seal">통과<br>인정</i><h2>${e.t}</h2><div class="big2">${sec(x.t)}</div><p>${nw?(old?`가장 빠른 기록이에요. 전에는 ${sec(old)}`:'처음으로 끝냈어요'):`가장 빠른 기록은 ${sec(r[K])}`} · 실패 ${x.f}번</p><div class="row2"><button type="button" class="b" data-a="again">다시 하기</button><button type="button" class="b" data-a="xshare">친구에게 시키기</button></div><button type="button" class="b hot wide" data-x="${n.id}">다음 실험, ${n.t}</button></div>`;}
}

/* ---------- 개그의 단추가 부리는 심술 ---------- */
const PLAIN=new Set('st vm sv lf ld cb su sr tr ki dn stt al'.split(' '));
const QUIRK=[
  b=>{b.classList.toggle('rev');},
  (b,t)=>{const z=clamp((+t.dataset.z||1)-.13,.35,1);t.dataset.z=z<=.4?1:z;t.style.scale=t.dataset.z;},
  (b,t,n)=>{if(n%2===0)t.style.translate=`${Math.round(Math.random()*60-30)}px ${Math.round(Math.random()*46)}px`;else t.style.translate='';},
  (b,t)=>{if(t.dataset.o)return;t.dataset.o=t.textContent;t.classList.add('wait');t.textContent='처리하는 척하는 중';setTimeout(()=>{t.textContent=t.dataset.o;delete t.dataset.o;t.classList.remove('wait');},1300);},
  (b,t,n,p)=>{p.style.rotate=(n%12)*(n%2?1:-1)*.7+'deg';},
  (b,t,n,p)=>{p.style.rotate=n%8===7?'180deg':'';},
  (b,t,n)=>{t.style.transformOrigin='8% 12%';const k=n%4;t.style.rotate=k===3?'':[0,9,22][k]+'deg';t.style.translate=k===3?'0 9px':'';},
  (b,t,n,p)=>{const m=p.querySelector('.msg');if(m)m.style.fontSize=[15,13,11,9,7,20][n%6]+'px';}];
const cnt={};
window.gagHit=(id)=>{rage(1.6+Math.random()*1.8);buzz(8);cnt[id]=(cnt[id]||0)+1;
  if(!PLAIN.has(id)){const s=q('#s-'+id),p=s.querySelector('.panel'),b=p.querySelector('.btns'),t=document.activeElement&&b&&b.contains(document.activeElement)?document.activeElement:lastBtn&&b&&b.contains(lastBtn)?lastBtn:b&&b.querySelector('button');if(b&&t)QUIRK[SECS.findIndex(x=>x[0]===id)%QUIRK.length](b,t,cnt[id],p);}
  if(S.lv&&!PLAIN.has(id)&&cnt[id]>(S.lv>1?1:3))QUIRK[(SECS.findIndex(x=>x[0]===id)+3)%QUIRK.length](q('#s-'+id+' .btns'),lastBtn&&lastBtn.closest('#s-'+id+' .btns')?lastBtn:q('#s-'+id+' .btns button'),cnt[id],q('#s-'+id+' .panel'));
  if(test&&cur.v==='t'&&test.seq[test.i][0]==='g'){test.k++;drawNeed();}};
let lastBtn=null;document.addEventListener('pointerdown',e=>{lastBtn=e.target.closest&&e.target.closest('button');},true);

/* ---------- 인내심 검사 ---------- */
function startTest(){const gs=shuf(SECS.filter(s=>!PLAIN.has(s[0]))).slice(0,4),es=shuf(['usb','tape','robot9','cannon','hundred','phone','popup','line3','birth','count','ten','cancel','sticker','mosq','pairs','still','broom','stack','claw','btn','rope','rps','cup','ars','golf']).slice(0,3);
  test={seq:[0,1,2,3,4,5,6].map(i=>i%2?['x',es[(i-1)/2]]:['g',gs[i/2][0]]),i:0,k:0,r:0,t0:Date.now(),done:false};bp=110;go({v:'t'});drawNeed();}
function drawNeed(){let n=q('#need');if(!n){n=document.createElement('div');n.id='need';q('#stage').appendChild(n);}const on=test&&cur.v==='t'&&!test.done&&test.seq[test.i][0]==='g';n.hidden=!on;if(!on)return;const l=5-test.k;n.innerHTML=l>0?`<p>${l}번 더 눌러야 다음으로 넘어가요</p>`:'<button type="button" class="b hot wide" data-a="tnext">다음 검사</button>';}
function testNext(){if(!test)return;test.i++;test.k=0;if(test.i>=test.seq.length){test.done=true;const min=(Date.now()-test.t0)/60000;test.s=Math.round(clamp(100-test.r*[.22,.15,.12,.1,.08][S.lv]-Math.max(0,min-3)*4,3,100));S.tests.unshift({s:test.s,d:day(),m:+min.toFixed(1)});S.tests.length=Math.min(30,S.tests.length);save();}render({v:'t'});drawNeed();}
function askQuit(){sheet('<h2>검사를 그만둘까요?</h2><p>여기까지 참은 것도 기록에는 안 남아요.</p><div class="row2"><button type="button" class="b" data-a="quit">그만두기</button><button type="button" class="b hot" data-a="close">계속 참기</button></div>');}
function testEnd(){const g=grade(test.s);q('#gags').hidden=true;q('#exp').hidden=false;q('#rno').textContent='인내심 검사';q('#rname').textContent='결과';q('#side')&&(q('#side').hidden=true);q('#exp').innerHTML=`<div class="res"><i class="seal">킹받음<br>확인</i><small>귀하의 인내심은</small><h2>${g[1]}</h2><div class="big2">${test.s}<i>점</i></div><p>${g[2]}</p><div class="row2"><button type="button" class="b" data-a="test">다시 검사</button><button type="button" class="b hot" data-a="card">그림으로 보내기</button></div><button type="button" class="b wide" data-a="tome">판정서 보기</button></div>`;}

/* ---------- 목숨 걸고 다섯 판 ---------- */
const COP=['run','count','sticker','broom','stack','park','btn','rope','rps','cup','ars','golf','maze','wire'],HP=[12,10,8,6,4];let co=null;const kk=()=>'k'+S.lv;
function coSay(){const c=S.co[S.lv];return c&&c.n?`${c.n}번 완주했어요. 가장 빠른 건 ${sec(c.t)}`:c&&c.m?`${c.m}판까지 갔어요. 목숨이 다하면 첫 판부터예요`:`목숨 ${HP[S.lv]}개. 다하면 첫 판부터예요`;}
function coMake(){co={seq:shuf(COP).slice(0,4).concat('still'),i:0,hp:HP[S.lv],t:0,re:0,done:false};}
function startCo(){coMake();go({v:'c'});}
function hearts(){const e=q('#exp .eh');if(!e||!co)return;let h=q('#exp .hp');if(!h){h=document.createElement('div');h.className='hp';e.before(h);}h.innerHTML=Array.from({length:HP[S.lv]},(_,i)=>`<i class="${i<co.hp?'on':''}"></i>`).join('');h.setAttribute('aria-label',`남은 목숨 ${co.hp}개`);}
function hurt(x){co.hp--;hearts();buzz([40,40,40]);if(co.hp>0)return;x.on=false;co.t+=x.t;co.re++;S.quit+=0;const w=co.i;setTimeout(()=>{if(xs!==x||!co)return;calmBo();q('#exp').innerHTML=`<div class="res"><i class="seal">목숨<br>끝</i><h2>${pick(['여기까지였네요','다 쓰셨어요','아까웠어요. 아마도'])}</h2><div class="big2">${w+1}<i>판째</i></div><p>${w>3?'마지막 판이었는데요. 가만히만 있으면 됐는데요':w>1?`앞에 깬 ${w}판도 없던 일이 됐어요`:'이제 순서도 바꿔서 처음부터예요'}</p><button type="button" class="b hot wide" data-a="course">첫 판부터 다시</button><button type="button" class="b wide" data-a="coquit">그만두기</button></div>`;co.done=true;},900);}
function coNext(){const c=S.co[S.lv]||(S.co[S.lv]={});co.t+=xs.t;co.i++;c.m=Math.max(c.m||0,co.i);save();
  if(co.i<5){q('#exp').innerHTML=`<div class="res"><h2>${co.i}판 통과</h2><p>${pick(['목숨은 안 채워 드려요','쉬는 시간은 없어요','다음은 더 재밌어요. 저는요'])}</p></div>`;const me=co;setTimeout(()=>{if(co===me&&cur.v==='c')render(cur);},1300);return;}
  stampIt(()=>{const old=c.t;c.n=(c.n||0)+1;c.t=old?Math.min(old,co.t):co.t;co.done=true;save();q('#exp').innerHTML=`<div class="res"><i class="seal">완주<br>인정</i><h2>다섯 판 완주</h2><div class="big2">${sec(co.t)}</div><p>${LV[S.lv]}, 목숨 ${co.hp}개 남기고 끝냈어요</p><button type="button" class="b hot wide" data-a="course">한 번 더</button><button type="button" class="b wide" data-a="coquit">나가기</button></div>`;});}
function askCo(){sheet(`<h2>여기서 그만둘까요?</h2><p>${co.i?`깬 ${co.i}판이 없던 일이 돼요.`:'아직 한 판도 안 깨셨어요.'}</p><div class="row2"><button type="button" class="b" data-a="coquit">그만두기</button><button type="button" class="b hot" data-a="close">계속하기</button></div>`);}
/* ---------- 저승맛의 저주 ---------- */
const CUR=[['cv1','이번 저주는 기울어진 화면이에요'],['cv2','이번 저주는 작아진 화면이에요'],['cv3','이번 저주는 깜빡이는 전등이에요'],['cv4','이번 저주는 거꾸로 적힌 안내예요'],['cv5','이번 저주는 색이 빠진 화면이에요']];
function curse(api){const c=pick(CUR);q('#exp').classList.add(c[0]);toast(c[1]);api.end(()=>q('#exp').classList.remove(c[0]));}

/* ---------- 판정서 그림 ---------- */
async function card(Q){
  Q=Q&&Q.t?Q:null;const t=Q?{d:day(),s:''}:S.tests[0];if(!t)return;const g=Q?[0,Q.t,`${Q.s} 만에 포기하셨습니다`]:grade(t.s);try{const w='인내심판정서포기킹받음확인번0123456789 '+g[1];await Promise.all([document.fonts.load('80px "Black Han Sans"',w),document.fonts.load('600 40px "SUIT Variable"',w)]);}catch(e){}
  const c=document.createElement('canvas');c.width=1080;c.height=1350;const x=c.getContext('2d'),F='"SUIT Variable",SUIT,sans-serif',D='"Black Han Sans",'+F;
  x.fillStyle='#f6f1e4';x.fillRect(0,0,1080,1350);x.strokeStyle='#23304d';x.lineWidth=6;x.strokeRect(54,54,972,1242);x.lineWidth=2;x.strokeRect(70,70,940,1210);
  x.fillStyle='#23304d';x.textAlign='center';x.font='88px '+D;x.fillText(Q?'포기 확인서':'인내심 판정서',540,220);x.font='600 34px '+F;x.fillText('킹받는 연구소',540,282);
  x.beginPath();x.moveTo(150,330);x.lineTo(930,330);x.stroke();x.font='600 40px '+F;x.fillText(Q?'위 사람은 아래 실험을':'위 사람의 인내심은',540,430);x.font=(g[1].length>7?92:116)+'px '+D;x.fillStyle='#c93a2b';x.fillText(g[1],540,570);
  x.fillStyle='#23304d';x.font='200px '+D;const sn=String(Q?Q.f:t.s);x.fillText(sn,500,800);const w=x.measureText(sn).width;x.font='600 48px '+F;x.textAlign='left';x.fillText(Q?'번 실패':'점',500+w/2+18,800);x.textAlign='center';x.font='600 42px '+F;x.fillText(g[2],540,890);
  x.font='500 34px '+F;[['본 서류',S.visited.length+' / 100'],['끝낸 실험',EXPS.filter(e=>S.exp[e.id]&&S.exp[e.id].n).length+' / '+EXPS.length],['수포로 돌아간 횟수',S.back.toLocaleString()+'번']].forEach(([a,b],i)=>{const y=990+i*62;x.textAlign='left';x.fillText(a,190,y);x.textAlign='right';x.fillText(b,660,y);});
  x.textAlign='left';x.fillText(t.d.replace(/-/g,'. '),190,1210);
  x.save();x.translate(830,1080);x.rotate(-.2);x.strokeStyle=x.fillStyle='#c93a2b';x.globalAlpha=.86;x.lineWidth=10;x.beginPath();x.arc(0,0,118,0,7);x.stroke();x.lineWidth=3;x.beginPath();x.arc(0,0,100,0,7);x.stroke();x.textAlign='center';x.font='58px '+D;x.fillText(Q?'포기':'킹받음',0,-4);x.fillText('확인',0,60);x.restore();
  c.toBlob(async b=>{const nm=Q?'포기 확인서':'인내심 판정서',f=new File([b],nm+'.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]})&&matchMedia('(pointer:coarse)').matches){try{await navigator.share({files:[f]});}catch(e){}return;}const u=URL.createObjectURL(b);sheet(`<h2>${nm}</h2><img class="pv" alt="${nm}" src="${u}"><div class="row2"><button type="button" class="b" data-a="close">닫기</button><a class="b hot" download="${nm}.png" href="${u}">그림 저장</a></div>`,()=>setTimeout(()=>URL.revokeObjectURL(u),1500));},'image/png');
}

/* ---------- 거절할 수 없는 질문 ---------- */
function pack(o){const s=JSON.stringify([o.q,o.y,o.n,o.m]);return btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');}
function unpack(t){try{const a=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))));if(!Array.isArray(a)||typeof a[0]!=='string'||!a[0])return null;const L=[60,14,14,60],D=['','네','아니요','그럴 줄 알았어요'];const v=L.map((n,i)=>String(a[i]||D[i]).slice(0,n));return {q:v[0],y:v[1],n:v[2],m:v[3]};}catch(e){return null;}}
const mkL=()=>S.made.slice(0,3).map((m,i)=>`<li><span>${esc(m.q)}</span><button type="button" class="b sm" data-mk="${i}">보내기</button></li>`).join('');
function make(){sheet(`<h2>거절할 수 없는 질문</h2><label class="fl">질문<input id="mq" maxlength="60" placeholder="오늘 저녁 네가 사는 거지?"></label><div class="row2"><label class="fl">잘 눌리는 답<input id="my" maxlength="14" value="네"></label><label class="fl">도망가는 답<input id="mn" maxlength="14" value="아니요"></label></div><label class="fl">누른 뒤에 나올 말<input id="mm" maxlength="60" placeholder="그럴 줄 알았어요"></label><div class="row2"><button type="button" class="b" data-a="mtry">먼저 해 보기</button><button type="button" class="b hot" data-a="msend">링크 보내기</button></div>${S.made.length?`<h3>전에 만든 질문</h3><ul class="ls">${mkL()}</ul>`:''}`);}
function readMk(){const o={q:q('#mq').value.trim(),y:q('#my').value.trim()||'네',n:q('#mn').value.trim()||'아니요',m:q('#mm').value.trim()||'그럴 줄 알았어요'};if(!o.q){q('#mq').focus();toast('질문을 적어 주세요');return null;}S.made=[o,...S.made.filter(m=>m.q!==o.q)].slice(0,6);save();return o;}
const base=()=>location.origin+location.pathname;
function sendQ(o){share(o.q,base()+'#q='+pack(o));}
function ask(id){
  const o=unpack(id),b=q('#exp');b.innerHTML='<div class="ask"><h2></h2><div class="ar"><button type="button" class="b hot" data-y></button><button type="button" class="b" data-n></button></div></div>';
  b.querySelector('h2').textContent=o.q;const y=b.querySelector('[data-y]'),n=b.querySelector('[data-n]'),ar=b.querySelector('.ar');y.textContent=o.y;n.textContent=o.n;let k=0;
  const T=['정말요?','다시 생각해 보세요','그 단추는 고장이에요','손이 미끄러졌나 봐요','옆 단추가 더 커요','마음은 알겠어요'];
  const run=e=>{if(e&&e.cancelable)e.preventDefault();k++;const W=ar.clientWidth,H=ar.clientHeight,w=n.offsetWidth,h=n.offsetHeight;n.classList.add('fly');n.style.left=Math.random()*Math.max(0,W-w)+'px';n.style.top=(H*.5+Math.random()*Math.max(0,H*.5-h))+'px';y.style.fontSize=Math.min(44,17+k*3)+'px';y.style.padding=Math.min(34,14+k*2)+'px 20px';n.style.scale=Math.max(.45,1-k*.05);if(k%2===0)toast(T[(k/2-1)%T.length]);buzz(10);};
  n.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')run();});n.addEventListener('pointerdown',run);n.onclick=e=>{e.preventDefault();if(e.detail===0)run();};
  y.onclick=()=>{buzz([20,30,40]);b.innerHTML='<div class="res"><i class="seal">답변<br>접수</i><h2></h2><p></p><button type="button" class="b hot wide" data-a="mine">나도 질문 만들기</button></div>';b.querySelector('h2').textContent=o.m;b.querySelector('p').textContent=k?`도망간 단추를 ${k}번 쫓아갔어요`:'한 번에 고르셨네요';};
}

/* ---------- 보내기 ---------- */
function share(text,url){if(navigator.share&&matchMedia('(pointer:coarse)').matches){navigator.share({title:'킹받는 연구소',text,url}).catch(()=>{});return;}
  const ok=()=>toast('링크를 복사했어요'),no=()=>sheet(`<h2>이 주소를 보내세요</h2><input class="field" readonly value="${esc(url)}" onfocus="this.select()"><button type="button" class="b wide" data-a="close">닫기</button>`);
  if(navigator.clipboard)navigator.clipboard.writeText(url).then(ok,no);else no();}
function shareCur(){if(cur.v==='g')share(nameOf(cur.id)+' 한번 써 보세요',base()+'#g='+cur.id);else if(cur.v==='x'){const r=S.exp[cur.id];share(r&&bestOf(cur.id)?`${EX(cur.id).t} ${LV[S.lv]}, 저는 ${sec(bestOf(cur.id))} 걸렸어요`:`${EX(cur.id).t}, 끝낼 수 있어요?`,base()+'#x='+cur.id);}}

/* ---------- 연구원의 한마디, 포기, 도장 ---------- */
const NAG=[['괜찮아요. 처음엔 다들 그래요','설명은 한 번 더 읽어도 돼요. 창피한 거 아니에요','그건 연습이었다고 칠까요?','천천히 하세요. 시간은 많으시잖아요','거의 다 왔었는데요. 거의요'],['방금 건 저도 했을 것 같은데요','혹시 일부러 그러시는 건가요?','손가락이 문제일까요, 마음이 문제일까요','한 번만 더 하면 될 것 같죠? 저도 그렇게 말했었어요'],['다른 분들은 진작에 끄셨어요','이쯤 되면 실험은 제가 받는 기분이에요','휴대폰은 잘못이 없어요. 내려놓으세요','오늘 다른 계획은 없으셨어요?','이걸 만든 사람은 한 번에 깼대요. 거짓말이지만요','지금 끄면 지는 거예요. 안 꺼도 지고 있지만요','배터리가 먼저 포기할 것 같아요','실패 횟수는 제가 다 적고 있어요. 걱정 마세요','아까 그 실수, 방금 또 하셨어요','표정이 안 보여도 보이는 것 같아요']];
function take(e){const L=EXPS.filter(y=>y.id!==e.id&&S.exp[y.id]&&S.exp[y.id][bk(S.lv)]);if(!L.length)return nag(99);const y=pick(L),r=S.exp[y.id];r[kk()]=r[bk(S.lv)];delete r[bk(S.lv)];save();buzz([80,50,80]);const p=q('#exp .nag');if(p){p.innerHTML=face(3)+`<span>‘${y.t}’ 도장을 압수했어요. 다시 깨시면 돌려 드려요</span>`;p.hidden=false;clearTimeout(ng);ng=setTimeout(()=>{p.hidden=true;},7000);}}
let ng=0;function nag(f){const p=q('#exp .nag');if(!p)return;p.innerHTML=face(1)+`<span>${pick(NAG[f<6?0:f<15?1:2])}</span>`;p.hidden=false;clearTimeout(ng);ng=setTimeout(()=>{p.hidden=true;},5200);}
function give(){const x=xs;if(!x||!x.on)return;sheet(`<h2>포기할까요?</h2><p>${x.f}번 실패했고 ${sec(x.t)} 걸렸어요. 다음 판에 될 수도 있었지만요.</p><div class="row2"><button type="button" class="b" data-a="give2">포기</button><button type="button" class="b hot" data-a="close">한 번만 더</button></div>`);}
function give2(){if(S.lv>2&&!q('#panel .gq')){const p=q('#panel');p.innerHTML='<h2>포기 신청이 밀려 있어요</h2><p class="gq">앞에 3명이 포기하고 있어요</p><div class="row2"><button type="button" class="b" data-a="close">그냥 계속하기</button></div>';let n=3;const f=()=>{const g=q('#panel .gq');if(!sheetOn||!g)return;if(--n>0){g.textContent=`앞에 ${n}명이 포기하고 있어요`;setTimeout(f,1100);}else give2();};setTimeout(f,1100);return;}const x=xs;closeSheet(()=>{if(!x||xs!==x)return;const e=x.e,t=x.t,f=x.f;S.quit++;save();lastQ={t:e.t,s:sec(t),f};stopExp();calmBo();q('#exp').innerHTML=`<div class="res"><i class="seal">포기<br>확인</i><h2>${e.t}</h2><div class="big2">${sec(t)}</div><p>만에 포기하셨어요. 실패 ${f}번, 지금까지 포기 ${S.quit}번</p><button type="button" class="b wide" data-a="qcard">포기 확인서 보내기</button><div class="row2"><button type="button" class="b" data-a="back">나가기</button><button type="button" class="b hot" data-a="again">포기를 포기하기</button></div></div>`;});}
let lastQ=null;let stT=0;function stampIt(done){const need=[0,1.8,3,4,5][S.lv];let rej=[0,Math.random()<.35?1:0,1,2,3][S.lv];let h=0,on=false,n=0,last=0;q('#exp').innerHTML='<div class="res stp"><h2>도장만 찍으면 끝나요</h2><p>빨간 도장을 꾹 누르고 계세요</p><button type="button" class="stb" aria-label="도장 찍기">통과<br>인정</button><p class="say"></p></div>';const b=q('.stb'),s=q('.stp .say'),me={};stampIt.me=me;
  const up=()=>{if(!on)return;on=false;b.style.scale=1;b.style.setProperty('--p',0);if(h<need){n++;rage(5);s.textContent=h>need*.75?pick(['조금만 더 누르시지','거의 찍혔는데 번졌어요']):pick(['살짝 찍혔어요. 다시요','도장은 꾹 찍어야 해요']);}h=0;};
  const dn=e=>{if(e&&e.cancelable)e.preventDefault();on=true;h=0;last=performance.now();loop();};
  const loop=()=>{if(!on||stampIt.me!==me||!b.isConnected)return;const w=performance.now();h+=(w-last)/1000;last=w;b.style.scale=1-Math.min(.16,h/need*.16);b.style.setProperty('--p',Math.min(1,h/need));if(h>=need){on=false;b.style.scale=1;b.style.setProperty('--p',0);h=need;if(rej-->0){rage(9);buzz([60,40,60]);const t=q('.stp h2'),w=b.style;t.textContent='반려됐어요';q('.stp p').textContent=pick(['도장이 3도쯤 기울었대요','도장이 너무 진하대요','결재하시는 분이 방금 퇴근하셨어요','어제 날짜로 찍어야 한대요','빨간색 말고 붉은색으로 찍어 달래요','왼손으로 찍은 것 같대요','종이가 뒷면이었대요']);s.textContent='다시 찍어 주세요';w.translate=`${Math.round(Math.random()*120-60)}px 0`;w.rotate=Math.round(Math.random()*40-20)+'deg';return;}buzz([30,30,60]);return done();}requestAnimationFrame(loop);};
  b.addEventListener('pointerdown',dn);for(const k of['pointerup','pointercancel','pointerleave'])b.addEventListener(k,up);b.addEventListener('contextmenu',e=>e.preventDefault());b.addEventListener('keydown',e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)dn(e);});b.addEventListener('keyup',up);window.__stamp=done;}

/* ---------- 끼어들기 ---------- */
const MSG=['잘 되고 있어요? 소리가 들려서요','그거 아까 다른 분은 한 번에 하셨어요','지금 하시는 거 말고 다른 것도 재밌어요','혹시 손 씻으셨어요? 화면이 미끄러워서요','중요한 알림은 아니에요. 그냥 떠 봤어요','이 알림을 닫으면 다음 알림이 와요','커피 드실래요? 저는 마셨어요','집중하시는데 죄송해요. 별일은 아니에요','방금 그 부분, 원래 더 쉬웠어요'];
let boIn=14;function calmBo(){qa('.bo,.bn,.flyb').forEach(x=>x.remove());q('#stage').classList.remove('tilt','flip','dimm','tiny','mirr');boIn=[1e9,10+Math.random()*8,5+Math.random()*6,4+Math.random()*4,2.500+Math.random()*3][S.lv];}
function bother(kind){const rm=q('#room'),ex=xs&&xs.on?xs.e:null,quiet=ex&&ex.q,k=kind||pick(quiet?['banner','banner','fly']:['banner','still','net','fly','dim','tilt','rate','lock','tiny'].concat(S.lv>1?['flip','mirr','sorry']:[]));
  const put=(c,h)=>{const d=document.createElement('div');d.className=c;d.innerHTML=h;rm.appendChild(d);return d;};
  if(k==='banner'){const d=put('bn',`${face(0)}<div><b>연구원</b><span>${pick(MSG)}</span></div><button type="button" aria-label="닫기">×</button>`);d.querySelector('button').onclick=()=>{d.remove();rage(2);};setTimeout(()=>d.remove(),quiet?3200:6500);}
  else if(k==='still'){const d=put('bo','<div><b>아직 계신가요?</b><p>10초 동안 웃지 않으셔서요</p><div class="row2"><button type="button" class="b">아니요</button><button type="button" class="b">네</button></div></div>');const bs=d.querySelectorAll('button');rage(3);bs[1].onclick=()=>d.remove();bs[0].onclick=()=>{d.querySelector('b').textContent='그럼 누가 누르셨어요?';d.querySelector('p').textContent='다시 여쭤볼게요';bs[0].textContent='네';bs[1].textContent='저요';bs[0].onclick=()=>{rage(3);bs[0].textContent='그게 저예요';bs[0].onclick=()=>d.remove();};};}
  else if(k==='rate'){const d=put('bo','<div><b>잠깐, 별점을 남겨 주세요</b><p>한 번만 물어볼게요</p><div class="sts">'+[1,2,3,4,5].map(n=>`<button type="button" aria-label="별 ${n}개">★</button>`).join('')+'</div></div>'),bs=[...d.querySelectorAll('button')];rage(2);let n=0;bs.forEach((b,i)=>b.onclick=()=>{bs.forEach((x,j)=>x.classList.toggle('on',j<=i));if(i<4){n++;rage(3);d.querySelector('p').textContent=n>2?'계속 다섯 개보다 적으시네요. 될 때까지 기다릴게요':'저장에 실패했어요. 별 다섯 개는 저장이 되더라고요';}else{d.querySelector('b').textContent='솔직한 별점 고마워요';setTimeout(()=>d.remove(),700);}});}
  else if(k==='lock'){const d=put('bo','<div><b>밀어서 계속하기</b><p>오래 쓰셔서 잠갔어요</p><input type="range" class="rng" min="0" max="100" value="0" aria-label="밀어서 계속하기"></div>'),r=d.querySelector('input');let c=S.lv>1?2:1;const end=()=>{if(+r.value>97){if(c-->0){r.value=0;rage(3);d.querySelector('p').textContent=c?'조금 빨라서 못 봤어요. 다시요':'반대쪽이 아닌지 확인했어요. 한 번 더요';}else d.remove();}else{r.value=0;d.querySelector('p').textContent='끝까지 밀어야 해요';}};r.onchange=end;}
  else if(k==='sorry'){const d=put('bo','<div><b>방해해서 죄송해요</b><p>사과드리려고 불렀어요</p><button type="button" class="b wide">괜찮아요</button></div>'),b=d.querySelector('button'),T=['정말 괜찮으세요?','화나신 거 아니죠?','목소리가 화나신 것 같아서요'];let n=0;b.onclick=()=>{if(n<T.length){rage(3);d.querySelector('b').textContent=T[n++];d.querySelector('p').textContent=n>2?'이번이 마지막 사과예요':'한 번 더 사과드릴게요';}else d.remove();};}
  else if(k==='net'){const d=put('bo','<div><b>다시 연결하는 중</b><p data-p>1%</p><div class="ld"><i></i></div></div>');let v=1;const iv=setInterval(()=>{v+=v<90?13:3;if(v>=99){v=99;clearInterval(iv);setTimeout(()=>{if(!d.isConnected)return;d.querySelector('b').textContent='원래 연결돼 있었어요';d.querySelector('p').textContent='확인해 봤어요';setTimeout(()=>d.remove(),900);},800);}d.querySelector('[data-p]').textContent=v+'%';d.querySelector('i').style.width=v+'%';},130);}
  else if(k==='fly'){const d=put('flyb','<svg viewBox="0 0 24 24"><ellipse cx="12" cy="13" rx="3.400" ry="5"/><circle cx="12" cy="7" r="2.200"/><path d="M12 11C6 8 4 16 9 18M12 11c6-3 8 5 3 7M8 12l-4-2M8 15l-4 2M16 12l4-2M16 15l4 2"/></svg>');let n=0;const mv=()=>{if(!d.isConnected)return;if(n++>9)return d.remove();const x=8+Math.random()*80,y=20+Math.random()*62;d.style.left=x+'%';d.style.top=y+'%';d.style.rotate=Math.random()*360+'deg';setTimeout(mv,600+Math.random()*900);};mv();}
  else{const c={dim:'dimm',tilt:'tilt',flip:'flip',tiny:'tiny',mirr:'mirr'}[k];q('#stage').classList.add(c);if(k!=='dim')toast({flip:'잠깐 뒤집어 볼게요',tilt:'액자가 비뚤어졌네요',tiny:'멀리서 보면 희극이래요',mirr:'거울을 갖다 놨어요'}[k]);setTimeout(()=>q('#stage').classList.remove(c),k==='flip'?4200:5200);}}
setInterval(()=>{if(!S.lv||document.hidden||sheetOn||cur.v==='home'||cur.v==='q'||(cur.v!=='g'&&!(xs&&xs.on)&&!(cur.v==='t'&&test&&!test.done)))return;if(q('.bo'))return;if(--boIn<=0){boIn=[0,12+Math.random()*9,7+Math.random()*6,5+Math.random()*4,3+Math.random()*3][S.lv];bother();}},1000);

/* ---------- 프린터 ---------- */
function smash(){let hp=24,n=0;sheet('<h2>프린터 부수기</h2><div class="prn" role="button" tabindex="0" aria-label="프린터 때리기"><svg viewBox="0 0 240 170"><path d="M60 50V16h120v34" class="pp"/><rect x="24" y="50" width="192" height="76" rx="8" class="pb"/><rect x="58" y="96" width="124" height="54" class="pp"/><path d="M72 112h70M72 126h92" class="pl"/><rect x="40" y="64" width="50" height="14" rx="3" class="ps"/><circle cx="196" cy="71" r="5" class="pr"/><g class="cr"></g></svg></div><p data-m>용지가 걸렸어요. 용지는 없어요</p>');const p=q('.prn'),g=q('.prn .cr'),m=q('.panel2 [data-m]'),L=['잉크가 부족해요','A4가 아닌 것 같아요','때려도 인쇄는 안 돼요','흑백으로 인쇄하려면 파란 잉크가 필요해요','드라이버를 찾는 중이에요','이제 좀 시원하세요?'];
  const hit=(x,y)=>{if(hp<=0)return;hp--;n++;bp=Math.max(110,bp-3);paintBp();buzz(18);let d=`M${x} ${y}`;for(let i=0;i<4;i++){x+=Math.random()*44-22;y+=Math.random()*36-18;d+=`L${x.toFixed(0)} ${y.toFixed(0)}`;}g.insertAdjacentHTML('beforeend',`<path d="${d}"/>`);p.classList.remove('hit');void p.offsetWidth;p.classList.add('hit');if(n%4===0)m.textContent=pick(L);if(hp<=0){S.smash++;save();p.classList.add('dead');m.textContent=`부서졌어요. ${S.smash}대째예요. 마지막으로 한 장이 나왔네요. ‘종이 걸림’`;}};
  p.addEventListener('pointerdown',e=>{if(e.cancelable)e.preventDefault();const r=p.getBoundingClientRect();hit((e.clientX-r.left)/(r.width||1)*240,(e.clientY-r.top)/(r.height||1)*170);});p.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();hit(60+Math.random()*120,50+Math.random()*70);}});}

/* ---------- 숨 쉬기 ---------- */
function calm(){sheet('<h2>숨 쉬기</h2><div class="br"><i></i><b>들이쉬고</b></div><p>세 번 쉬면 혈압이 내려가요</p>',()=>clearInterval(iv));let n=0;const w=['내쉬고','들이쉬고'];const iv=setInterval(()=>{n++;if(n>=6){clearInterval(iv);bp=Math.max(110,bp-45);paintBp();closeSheet(()=>toast('조금 나아졌어요. 다시 킹받으러 가세요'));return;}const b=q('.br b');if(b)b.textContent=w[(n+1)%2];},2200);}

function rnd(){const p=SECS.map(s=>s[0]).filter(i=>!S.visited.includes(i)&&i!==cur.id),id=pick(p.length?p:SECS.map(s=>s[0]).filter(i=>i!==cur.id));go({v:'g',id},cur.v==='g');}
const step=d=>{const i=SECS.findIndex(s=>s[0]===cur.id);go({v:'g',id:SECS[(i+d+SECS.length)%SECS.length][0]},1);};
const A={back,rnd,close:()=>closeSheet(),prev:()=>step(-1),next:()=>step(1),share:shareCur,xshare:shareCur,calm,make,give,give2,smash,qcard:()=>card(lastQ),course:()=>{if(cur.v==='c'){co=null;coMake();render(cur);}else startCo();},coquit:()=>(co&&!co.done?gate:closeSheet)(()=>{co=null;go({v:'home',tab:'lab'},1);}),
  fav(){const i=S.fav.indexOf(cur.id);if(i<0)S.fav.push(cur.id);else S.fav.splice(i,1);save();q('#favb').setAttribute('aria-pressed',i<0);toast(i<0?'찜했어요':'찜에서 뺐어요');},
  test:()=>{if(cur.v==='t'){test=null;history.replaceState({v:'home',tab:'lab'},'');cur={v:'home',tab:'lab'};}startTest();},tnext:testNext,again:()=>render(cur),card:()=>card(),tome:()=>{test=null;go({v:'home',tab:'me'},1);},quit:()=>gate(()=>{test=null;go({v:'home',tab:'lab'},1);}),
  mtry(){const o=readMk();if(o)closeSheet(()=>go({v:'q',id:pack(o)}));},msend(){const o=readMk();if(o)sendQ(o);},mine:()=>{go({v:'home',tab:'lab'},1);make();},
  inst(){if(inst){inst.prompt();inst=null;}},wipe(){sheet('<h2>기록을 모두 지울까요?</h2><p>본 서류, 찜, 실험 기록, 판정서가 지워지고 되돌릴 수 없어요.</p><div class="row2"><button type="button" class="b" data-a="close">그대로 두기</button><button type="button" class="b hot" data-a="wipe2">지우기</button></div>');},
  wipe2(){Object.assign(S,{visited:[],fav:[],exp:{},hits:0,booms:0,tests:[],days:{},made:[],back:0,quit:0,adv:{},co:{},smash:0,esc:{}});save();closeSheet(()=>{render(cur);toast('모두 지웠어요. 화도 같이 지워졌길');});}};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-a],[data-x],[data-g],[data-tab],[data-c],[data-th],[data-bz],[data-mk],[data-lv],[data-sd]');if(!t||t.closest('#gags'))return;const d=t.dataset;
  if(d.a){if(A[d.a])A[d.a]();}
  else if(d.x)go({v:'x',id:d.x},cur.v!=='home');
  else if(d.g)go({v:'g',id:d.g},cur.v!=='home');
  else if(d.tab){if(cur.v==='home'){if(d.tab===cur.tab)scrollTo({top:0,behavior:'smooth'});else go({v:'home',tab:d.tab},1);}else if(cur.v==='t'&&test&&!test.done)askQuit();else if(cur.v==='c'&&co&&!co.done)askCo();else if(hard()&&!sheetOn)leave('sys',d.tab);else{test=null;go({v:'home',tab:d.tab},1);}}
  else if(d.c){fc=d.c;qa('.chips [data-c]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.c===fc));drawFiles();}
  else if(d.th){setTheme(d.th);qa('[data-th]').forEach(b=>b.setAttribute('aria-pressed',b===t));}
  else if(d.bz){localStorage.setItem('gaglab.buzz',d.bz);qa('[data-bz]').forEach(b=>b.setAttribute('aria-pressed',b===t));buzz(20);}
  else if(d.mk)sendQ(S.made[+d.mk]);else if(d.sd){localStorage.setItem('gaglab.sound',d.sd);qa('[data-sd]').forEach(b=>b.setAttribute('aria-pressed',b===t));}
  else if(d.lv){S.lv=+d.lv;save();const y=scrollY;drawHome('lab');scrollTo(0,y);toast(['방해 없이 조용히 화나실 수 있어요','이제 다 와서 무너져요','말씀드렸어요. 사람이 할 짓이 아니라고','다섯 번 실패할 때마다 환장맛 도장을 하나씩 가져갈게요','두 번 실패할 때마다 도장을 하나씩 가져갈게요. 저주는 덤이에요'][S.lv]);buzz(20);}});
document.addEventListener('keydown',e=>{if(e.isComposing)return;if(e.key==='Escape'){if(sheetOn)closeSheet();else if(cur.v!=='home')back();return;}if(e.target.closest&&e.target.closest('input,textarea,select')||e.ctrlKey||e.metaKey||e.altKey||sheetOn||cur.v!=='g')return;if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1);else if(e.key==='r'||e.key==='R')rnd();else if(e.key==='f'||e.key==='F')A.fav();});

let inst=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e;if(cur.v==='home'&&cur.tab==='me')drawMe(q('#home'));});

/* ---------- 시작 ---------- */
qa('#gags .sec').forEach(s=>{const id=s.id.slice(2),p=s.querySelector('.intro');intro[id]=p?p.textContent.trim():({ac:'켜면 더워집니다.',ld:'다 됐다는데 안 됩니다.',lf:'원하는 층만 안 섭니다.',dl:'기사님은 늘 근처입니다.',su:'조건을 채우면 조건이 늘어요.',wt:'우산이 필요 없다면 필요합니다.',cb:'질문만 못 알아듣습니다.',sv:'아니요는 예로 저장됩니다.',sb:'1분 남은 지 9분째입니다.',pk:'결제하는 동안 요금이 올라요.',tx:'3분 뒤 도착을 30분째.',mt:'점검이 끝나면 점검합니다.',vm:'돈만 정확히 받습니다.',wf:'연결은 됐는데 인터넷이 없어요.'})[id]||'';const h=s.querySelector('h2');h.remove();s.insertAdjacentHTML('afterbegin',`<div class="gh">${svg(I[catOf[id]||'life'])}<p>${esc(intro[id])}</p></div>`);if(p)p.remove();});
q('#brand').innerHTML=face(2);
const h0=fromHash();history.replaceState({v:'home',tab:'lab'},'',location.pathname+location.search);const tb=new URLSearchParams(location.search).get('tab');
render({v:'home',tab:['files','me'].includes(tb)?tb:'lab'});if(h0)go(h0);
addEventListener('hashchange',()=>{const s=fromHash();if(s&&(s.v!==cur.v||s.id!==cur.id)){history.replaceState(s,'');render(s);}});
if('serviceWorker'in navigator&&location.protocol==='https:'&&!/\/preview\//.test(location.pathname))navigator.serviceWorker.register('./sw.js').catch(()=>{});
window.__lab={trick,bother,get out(){return out;},cheat(){xs&&xs.api.win();},hit(){xs&&xs.api.fail('');},get co(){return co;},S,go,rage,pack,unpack,get cur(){return cur;},get test(){return test;},testNext,EXPS};
})();

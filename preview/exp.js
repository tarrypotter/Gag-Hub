/* 특별 실험: 정말로 끝낼 수 있다. 오래 걸릴 뿐 */
(function(){
'use strict';
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),pick=a=>a[Math.floor(Math.random()*a.length)],clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const H=(p,h)=>{p.insertAdjacentHTML('beforeend',h);return p.lastElementChild;};
const LIST=[];
const add=(id,t,d,ic,mount)=>LIST.push({id,t,d,ic,mount});
/* api: win(), rage(n), say(글), tick(fn) 매 프레임, later(fn,ms) */

add('phone','전화번호 막대','뒷자리 네 개를 막대로 맞추세요.','<path d="M4 12h16M15 8v8"/><circle cx="9" cy="12" r="3"/>',(el,api)=>{
  const goal=R(1000,9999);let v=R(0,9999),drift=0,vel=0;
  el.innerHTML=`<p class="goal">맞출 번호 <b>010-0000-${goal}</b></p><div class="huge" data-v></div><input type="range" class="rng" min="0" max="9999" step="1" aria-label="뒷자리"><div class="row4"><button class="b" data-d="-10">10 빼기</button><button class="b" data-d="-1">1 빼기</button><button class="b" data-d="1">1 더하기</button><button class="b" data-d="10">10 더하기</button></div><button class="b hot wide" data-ok>이 번호로 하기</button>`;
  const r=el.querySelector('input'),o=el.querySelector('[data-v]'),show=()=>{r.value=Math.round(v);o.textContent='010-0000-'+String(Math.round(v)).padStart(4,'0');};show();
  let last=v;r.oninput=()=>{vel=+r.value-last;last=v=+r.value;drift=0;show();};
  r.onchange=()=>{drift=clamp(vel||pick([-3,3]),-9,9)*R(3,7);if(Math.abs(drift)>12){api.rage(4);api.say('막대가 조금 미끄러졌어요');}};
  el.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{let d=+b.dataset.d;if(Math.abs(d)===10&&Math.random()<.16){d+=Math.sign(d);api.rage(5);api.say('단추가 헐거워서 하나 더 갔어요');}drift=0;v=clamp(v+d,0,9999);show();});
  el.querySelector('[data-ok]').onclick=()=>{if(Math.round(v)===goal)api.win();else{api.rage(7);api.say(Math.abs(v-goal)<20?'거의 맞았어요. 거의는 틀린 거예요':'없는 번호입니다. 확인 후 다시 걸어 주세요');}};
  let idle=0;api.tick(dt=>{if(api.lv&&(idle+=dt)>[0,8,5][api.lv]){idle=0;v=clamp(v+pick([-3,-2,2,3]),0,9999);show();api.rage(3);api.say(pick(['누가 막대를 건드렸어요','막대가 재채기를 했어요','가만히 두면 가만히 있을 줄 아셨죠?']));}if(Math.abs(drift)>.5){const s=drift*Math.min(1,dt*4);drift-=s;v=clamp(v+s,0,9999);show();}});
});

add('popup','광고 닫기','화면의 광고를 모두 닫으세요.','<path d="M4 5h16v14H4zM4 9h16M15 12l3 3M18 12l-3 3"/>',(el,api)=>{
  const AD=['지금 안 사면 내일 삽니다','축하합니다! 아무 일도 없었습니다','오늘만 이 가격, 매일 오늘','회원님만 모르는 소식','무료 체험 (유료)','당신의 이웃이 이미 닫은 광고','광고 없는 광고를 만나 보세요','1초 만에 부자 되는 법 읽는 데 3시간'];
  el.innerHTML='<div class="ads"></div>';const box=el.firstChild;let left=api.mad?32:[12,16,24][api.lv],made=0;
  const spawn=()=>{
    const w=R(170,230),h=R(116,146),a=H(box,`<div class="ad" style="width:${w}px;height:${h}px;left:${(made%2+Math.random())/2*Math.max(0,box.clientWidth-w)}px;top:${((made>>1)%2+Math.random())/2*Math.max(0,box.clientHeight-h)}px"><b>${pick(AD)}</b><button class="fake" type="button">${pick(['자세히 보기','닫기 말고 보기','괜찮아요, 살게요'])}</button><button class="x c${R(0,3)}" type="button" aria-label="닫기">×</button></div>`);
    let run=made++%3===2?1+api.lv:api.lv===2&&made%2?1:0;const x=a.querySelector('.x');
    x.onclick=e=>{e.stopPropagation();if(run){run--;x.className='x c'+((+x.className.slice(-1)+R(1,3))%4);api.rage(5);api.say('닫기 단추가 자리를 옮겼어요');return;}a.remove();left--;if(left<=0&&!box.children.length)return api.win();if(left>box.children.length)spawn();count();};
    a.querySelector('.fake').onclick=()=>{api.rage(9);left++;spawn();count();api.say('광고를 눌러서 하나가 늘었어요');};
    a.onpointerdown=()=>box.appendChild(a);
  };
  const count=()=>api.head(`남은 광고 ${left}개`);
  api.later(()=>{for(let i=0;i<4;i++)spawn();count();},30);
});

add('password','비밀번호 규칙','규칙을 모두 지키는 비밀번호를 만드세요.','<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3M12 15v2"/>',(el,api)=>{
  const day='일월화수목금토'[new Date().getDay()],AN=['고양이','강아지','토끼','거북이','기린','하마','오리','너구리','다람쥐','판다','곰','호랑이','사자','코끼리','고래','펭귄'];
  const prime=n=>{if(n<2)return false;for(let i=2;i*i<=n;i++)if(n%i===0)return false;return true;};
  const mins=()=>{const m=new Date().getMinutes();return [m,(m+59)%60,(m+1)%60].map(x=>String(x).padStart(2,'0'));};
  const sum=v=>(v.match(/[0-9]/g)||[]).reduce((a,c)=>a+ +c,0);
  const RULES=[
    ['여덟 글자가 넘어야 해요',v=>[...v].length>8],['숫자가 있어야 해요',v=>/[0-9]/.test(v)],['특수문자가 있어야 해요',v=>/[^0-9A-Za-z가-힣ㄱ-ㅎㅏ-ㅣ\s]/.test(v)],
    ['영어 대문자가 있어야 해요',v=>/[A-Z]/.test(v)],['오늘 요일이 한글로 있어야 해요 (월, 화, 수…)',v=>v.includes(day)],
    [()=>`숫자를 모두 더하면 25여야 해요 (지금 ${sum(inp.value)})`,v=>sum(v)===25],['한글로 동물 이름이 하나 있어야 해요',v=>AN.some(a=>v.includes(a))],
    [()=>`지금 몇 분인지 두 자리로 있어야 해요 (${mins().find(m=>m[0]!==m[1])}분쯤)`,v=>mins().some(m=>v.includes(m))],['같은 글자가 바로 이어지면 안 돼요',v=>!/(.)\1/u.test(v)],
    [()=>`글자 수가 소수여야 해요 (지금 ${[...inp.value].length}글자)`,v=>prime([...v].length)]];
  el.innerHTML='<input class="field big1" type="text" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="새 비밀번호" aria-label="새 비밀번호"><ul class="rules"></ul>';
  const inp=el.querySelector('input'),ul=el.querySelector('ul');let open=1;if(api.lv)RULES.push(['‘죄송합니다’가 들어가야 해요',v=>v.includes('죄송합니다')],[()=>`물음표가 정확히 세 개여야 해요 (지금 ${(inp.value.match(/\?/g)||[]).length}개)`,v=>(v.match(/\?/g)||[]).length===3],['첫 글자와 마지막 글자가 같아야 해요',v=>v.length>1&&[...v][0]===[...v].at(-1)]);
  const draw=()=>{const v=inp.value.normalize('NFC');
    while(open<RULES.length&&RULES.slice(0,open).every(r=>r[1](v))){open++;api.rage(open>4?6:2);if(open>3)api.say('규칙이 하나 더 생겼어요');}
    const ok=RULES.map(r=>r[1](v)),idx=RULES.map((r,i)=>i).slice(0,open).sort((a,b)=>ok[a]-ok[b]||b-a);
    ul.innerHTML=idx.map(i=>`<li class="${ok[i]?'ok':'no'}"><b>${i+1}</b>${typeof RULES[i][0]==='function'?RULES[i][0]():RULES[i][0]}</li>`).join('');
    api.head(`규칙 ${RULES.length}개 가운데 ${ok.slice(0,open).filter(Boolean).length}개`);
    if(open===RULES.length&&ok.every(Boolean))api.win();};
  let still=0;inp.oninput=()=>{still=0;draw();};if(api.lv===2)api.tick(dt=>{if((still+=dt)>9&&open>5){still=2;const c=[...inp.value];if(c.length>3){const k=R(1,c.length-2),w=c.splice(k,1)[0];inp.value=c.join('');api.fail(`벌레가 ‘${w}’ 자를 먹고 갔어요`,6);draw();}}});let t=0;api.tick(dt=>{t+=dt;if(t>2){t=0;if(inp.value)draw();}});draw();
});

add('usb','USB 꽂기','모두 꽂으세요. 앞뒤가 있어요.','<rect x="8" y="3" width="8" height="7"/><path d="M6 10h12v7a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4zM10.500 6v1M13.500 6v1"/>',(el,api)=>{
  let done=0,tries=0,flip=0,seen=false,pulled=false;const G=api.mad?12:[5,7,9][api.lv];
  el.innerHTML='<div class="usb"><svg viewBox="0 0 200 150"><rect x="50" y="6" width="100" height="40" rx="6" class="pt"/><rect x="66" y="17" width="68" height="18" rx="2" class="hole"/><g class="plug"><rect x="70" y="66" width="60" height="30" class="mt"/><path d="M80 76h10v8H80zM110 76h10v8h-10z" class="hole"/><rect x="58" y="94" width="84" height="46" rx="8" class="bd"/><text x="100" y="123" text-anchor="middle">앞</text></g></svg></div><div class="row2"><button class="b" data-f>뒤집기</button><button class="b hot" data-p>꽂기</button></div>';
  const g=el.querySelector('.plug'),tx=el.querySelector('text'),head=()=>api.head(`꽂은 개수 ${done} / ${G}`);head();
  el.querySelector('[data-f]').onclick=()=>{flip++;g.classList.toggle('fl');tx.textContent=flip%2?'뒤':'앞';if(tries>0)seen=true;};
  el.querySelector('[data-p]').onclick=()=>{
    g.classList.remove('in','no');void g.getBoundingClientRect();
    /* 처음 방향도 틀리고, 뒤집어도 틀리고, 다시 뒤집어야 맞는다 */
    if(tries>=2&&flip-lastFlip>=1&&seen){g.classList.add('in');done++;tries=0;flip=0;seen=false;head();api.say(pick(['들어갔어요. 처음 방향이 맞았네요','딸깍. 왜 아까는 안 됐을까요','드디어']));if(api.lv&&done===G-1&&!pulled){pulled=true;done-=3;head();api.fail('선에 발이 걸려서 세 개가 빠졌어요',12);}if(done>=G)return api.later(()=>api.win(),350);api.later(()=>{g.classList.remove('in','fl');tx.textContent='앞';},500);return;}
    g.classList.add('no');api.rage(6);
    if(tries===0||flip>lastFlip){tries++;api.say(tries===1?'안 들어가요. 뒤집어 보세요':'이것도 아니에요. 다시 뒤집어 보세요');}else api.say(pick(['세게 누른다고 들어가지 않아요','방금 그 방향은 틀렸어요']));
    lastFlip=flip;
  };
  let lastFlip=0;
});

add('terms','약관 끝까지 읽기','맨 아래까지 내려서 제대로 고르세요.','<path d="M6 3h12v18H6zM9 7h6M9 11h6M9 15h6M9 18h3"/>',(el,api)=>{
  const L=['회사는 이용자가 이 문장을 읽지 않는다는 사실을 알고 있습니다.','이용자는 불편함을 느낄 권리가 있으며, 회사는 이를 성실히 제공합니다.','본 약관은 앞의 조항과 뒤의 조항이 다를 경우 둘 다 맞는 것으로 봅니다.','동의하지 않을 경우 동의하지 않음에 동의한 것으로 간주합니다.','서비스는 예고 후 중단될 수 있고, 예고 역시 예고 후 중단될 수 있습니다.','이용자는 언제든지 탈퇴할 수 있습니다. 방법은 안내하지 않습니다.','회사는 이용자의 소중한 시간을 안전하게 소비합니다.','제3조에서 정한 내용은 제3조를 참고하시기 바랍니다.','이 문장은 약관의 길이를 위해 추가되었습니다.','마지막 조항은 마지막에 추가될 수 있습니다.'];
  let n=0,ext=0;el.innerHTML='<div class="terms" tabindex="0"></div><div class="tbar"><i></i></div>';const t=el.firstChild,bar=el.querySelector('i');
  const more=k=>{for(let i=0;i<k;i++){n++;H(t,`<p><b>제${n}조</b> ${L[(n*7+ext)%L.length]}</p>`);}};more(14);let hi=0,end=false;
  t.onscroll=()=>{const mx=t.scrollHeight-t.clientHeight,p=t.scrollTop/mx;bar.style.width=p*100+'%';api.head(`읽은 양 ${Math.floor(p*100)}%`);
    if(end||mx-t.scrollTop>40)return;
    if(ext<5){ext++;more([12,16,10,20,8][ext-1]);api.rage(9);api.say(['조항이 조금 추가됐어요','개정된 약관이 도착했어요','부칙이 있었네요','부칙의 부칙입니다','정말 마지막 부칙이에요'][ext-1]);}
    else{end=true;const Q=[['이 약관에 동의하지 않는 것은 아닙니다',1],['이 약관에 동의하지 않음에 동의합니다',0],['동의하지 않지 않지 않습니다',0]].sort(()=>Math.random()-.5);
      const d=H(t,`<div class="tq"><b>동의하는 것을 고르세요</b>${Q.map(q=>`<button class="b" type="button" data-k="${q[1]}">${q[0]}</button>`).join('')}</div>`);t.scrollTop=1e6;
      d.onclick=e=>{const b=e.target.closest('[data-k]');if(!b)return;if(b.dataset.k==='1'){if(!api.lv||d.dataset.q)return api.win();d.dataset.q=1;const o=[n,n-1,n+1,n-10].sort(()=>Math.random()-.5);d.innerHTML=`<b>읽으셨는지 확인할게요. 약관은 모두 몇 조였나요?</b>${o.map(k=>`<button class="b" type="button" data-k="${k===n?1:0}">${k}조</button>`).join('')}`;t.scrollTop=1e6;return;}api.fail(d.dataset.q?'안 읽으셨네요. 맨 위로 모실게요':'동의하지 않으셨어요. 처음부터 읽어 주세요',14);d.remove();end=false;ext=4;t.scrollTo({top:0,behavior:'smooth'});};}
  };
});

add('tape','테이프 끝 찾기','돌리다가 끝이 보이면 바로 뜯으세요.','<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="3.500"/><path d="M20.500 12v7"/>',(el,api)=>{
  let a=0,edge=R(60,300),vel=0,ok=0,down=null,shown=0;
  el.innerHTML='<div class="tape"><svg viewBox="-110 -118 220 236"><path d="M0-95l-10-15h20z" class="mk"/><g class="roll"><circle r="92" class="o"/><circle r="70" class="r"/><circle r="50" class="c"/><circle r="38" class="h"/><path d="M-8-91.500L-5-50" class="e"/></g></svg></div><button class="b hot wide" data-r>여기서 뜯기</button>';
  const g=el.querySelector('.roll'),e=el.querySelector('.e'),box=el.querySelector('.tape'),NT=[3,3,4][api.lv],head=()=>api.head(`뜯은 조각 ${ok} / ${NT}`);head();
  const ang=ev=>{const b=box.getBoundingClientRect();return Math.atan2(ev.clientY-b.top-b.height/2,ev.clientX-b.left-b.width/2)*180/Math.PI;};
  box.onpointerdown=ev=>{down=ang(ev);vel=0;box.setPointerCapture&&box.setPointerCapture(ev.pointerId);};
  box.onpointermove=ev=>{if(down===null)return;const n=ang(ev);let d=n-down;if(d>180)d-=360;if(d<-180)d+=360;a+=d;vel=d*22;down=n;};
  box.onpointerup=box.onpointercancel=()=>{down=null;};
  const off=()=>{let d=(edge+a)%360;if(d>180)d-=360;if(d<-180)d+=360;return d;};
  api.tick(dt=>{if(down===null){a+=vel*dt;vel*=Math.pow(.25,dt);if(Math.abs(vel)<14)vel=14;}
    const d=Math.abs(off());shown=d<16&&Math.abs(vel)<520?1:Math.max(0,shown-dt*2);e.style.opacity=shown;e.setAttribute('transform',`rotate(${edge})`);g.setAttribute('transform',`rotate(${a})`);});
  el.querySelector('[data-r]').onclick=()=>{const d=Math.abs(off());
    if(d>[15,12,10][api.lv]){api.rage(6);api.say(pick(['여기는 그냥 테이프예요','손톱만 아파요','끝이 여기가 아니에요']));return;}
    if(Math.random()<(ok<NT-1?[.34,.45,.5]:[0,.3,.45])[api.lv]){edge=R(0,359);api.fail(ok===NT-1&&api.lv?'마지막 조각이 세로로 찢어졌어요. 아주 가늘게요':'세로로 찢어졌어요. 끝이 다시 숨었어요',10);if(ok===NT-1&&api.lv===2){ok--;head();}return;}
    ok++;head();edge=(edge+R(80,280))%360;shown=0;if(ok>=NT)return api.win();api.say('한 조각 뜯었어요. 끝이 다시 붙었네요');};
});

add('cable','이어폰 줄 풀기','점을 끌어서 선이 겹치지 않게 하세요.','<path d="M5 19c0-9 14-4 14-13M5 6c0 8 14 5 14 13"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/>',(el,api)=>{
  el.innerHTML='<svg class="cab" viewBox="0 0 300 300"></svg>';const s=el.firstChild;let P=[],E=[],round=0,drag=-1;const NR=api.lv?4:3;
  const X=(a,b,c,d)=>{const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);return o(a,b,c)*o(a,b,d)<-1&&o(c,d,a)*o(c,d,b)<-1;};
  const bad=()=>{const B=new Set();for(let i=0;i<E.length;i++)for(let j=i+1;j<E.length;j++){const [a,b]=E[i],[c,d]=E[j];if(a===c||a===d||b===c||b===d)continue;if(X(P[a],P[b],P[c],P[d])){B.add(i);B.add(j);}}return B;};
  const draw=()=>{const B=bad();s.innerHTML=E.map(([a,b],i)=>`<path d="M${P[a]}L${P[b]}" class="${B.has(i)?'x':''}"/>`).join('')+P.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="13" data-i="${i}"/>`).join('');return B.size;};
  const make=()=>{const n=[6,8,10,10][round],ord=[...Array(n).keys()];E=ord.map(i=>[i,(i+1)%n]);if(n>6){E.push([0,3]);E.push([4,7]);}if(n>8)E.push([0,8]);if(n===6)E.push([0,3]);
    let t=0;do{const sh=ord.slice().sort(()=>Math.random()-.5);P=[];sh.forEach((k,i)=>{const q=i/n*6.283;P[k]=[150+Math.cos(q)*118,150+Math.sin(q)*118];});}while(bad().size<4&&t++<50);api.head(`${round+1} / ${NR}번째 주머니`);draw();};
  const at=ev=>{const b=s.getBoundingClientRect();return [(ev.clientX-b.left)/b.width*300,(ev.clientY-b.top)/b.height*300];};
  s.onpointerdown=ev=>{const p=at(ev);let m=30,k=-1;P.forEach((q,i)=>{const d=Math.hypot(q[0]-p[0],q[1]-p[1]);if(d<m){m=d;k=i;}});drag=k;if(k>=0&&s.setPointerCapture)s.setPointerCapture(ev.pointerId);};
  s.onpointermove=ev=>{if(drag<0)return;P[drag]=at(ev).map(v=>clamp(v,16,284));draw();};
  s.onpointerup=s.onpointercancel=()=>{if(drag<0)return;drag=-1;if(draw()===0){round++;if(round>=NR)return api.win();api.fail('다 풀었는데 주머니에 넣었다 빼니 또 엉켰어요',12);api.later(make,900);}};
  el.__solve=()=>{const n=P.length;P=P.map((_,i)=>[150+Math.cos(i/n*6.283)*118,150+Math.sin(i/n*6.283)*118]);drag=0;s.onpointerup();};
  make();
});

add('robot9','신호등 고르기','사람이라는 것을 증명하세요.','<rect x="8" y="3" width="8" height="18" rx="3"/><circle cx="12" cy="7.500" r="1.600"/><circle cx="12" cy="12" r="1.600"/><circle cx="12" cy="16.500" r="1.600"/>',(el,api)=>{
  const sky='<rect width="60" height="60" fill="#b9d4dc"/><rect y="42" width="60" height="18" fill="#8b9196"/>';
  const T={light:()=>`${sky}<rect x="28.500" y="30" width="3" height="24" fill="#4a4f57"/><rect x="${R(20,24)}" y="6" width="16" height="32" rx="4" fill="#2b3037"/><g transform="translate(${0} 0)"><circle cx="30" cy="13" r="4" fill="#e2483d"/><circle cx="30" cy="22" r="4" fill="#f0b63c"/><circle cx="30" cy="31" r="4" fill="#48a868"/></g>`,
    lamp:()=>`${sky}<path d="M22 56V16q0-6 8-6h8" fill="none" stroke="#4a4f57" stroke-width="3"/><path d="M34 10h12l-2 6h-8z" fill="#f4dd84"/>`,
    tree:()=>`${sky}<rect x="27" y="30" width="6" height="24" fill="#7b5b3f"/><circle cx="30" cy="22" r="14" fill="#5d9a5b"/><circle cx="30" cy="13" r="3" fill="#e2483d"/>`,
    car:()=>`${sky}<path d="M8 44v-8l8-2 6-8h16l7 8 8 2v8z" fill="#d85a43"/><circle cx="19" cy="45" r="5" fill="#22262c"/><circle cx="42" cy="45" r="5" fill="#22262c"/><circle cx="51" cy="38" r="2" fill="#f0b63c"/>`,
    sign:()=>`${sky}<rect x="28.500" y="24" width="3" height="30" fill="#4a4f57"/><circle cx="30" cy="18" r="11" fill="#fff" stroke="#e2483d" stroke-width="4"/><path d="M24 18h12" stroke="#2b3037" stroke-width="3"/>`,
    dango:()=>`${sky}<path d="M30 6v46" stroke="#a07c4f" stroke-width="3"/><circle cx="30" cy="13" r="6.500" fill="#e58f8b"/><circle cx="30" cy="25" r="6.500" fill="#fff4dc"/><circle cx="30" cy="37" r="6.500" fill="#8db56f"/>`};
  const Q=[['신호등이 있는 칸을 모두 고르세요',k=>k==='light'],['신호등이 없는 칸을 모두 고르세요',k=>k!=='light'],['신호등처럼 생겼지만 신호등이 아닌 칸을 고르세요',k=>k==='dango']];if(api.lv)Q.push(['신호등도 자동차도 없는 칸을 모두 고르세요',k=>k!=='light'&&k!=='car'],['먹을 수 없는 칸을 빼고 모두 고르세요',k=>k==='dango']);let extra=[0,4,7][api.lv];
  let round=0,cells=[],on=new Set();el.innerHTML='<p class="goal"></p><div class="cap"></div><button class="b hot wide" data-ok>확인</button>';
  const box=el.querySelector('.cap'),q=el.querySelector('.goal');
  const deal=()=>{on.clear();const base=['light','light','light','lamp','tree','car','sign','dango','dango'];if(round===1)base[3]='light';cells=base.sort(()=>Math.random()-.5).map(k=>({k,s:T[k]()}));draw();};
  const draw=()=>{q.innerHTML='<b>'+Q[round][0]+'</b>';api.head(`${round+1} / ${Q.length}단계`);box.innerHTML=cells.map((c,i)=>`<button type="button" data-i="${i}" class="${on.has(i)?'on':''}" aria-label="${i+1}번째 칸" aria-pressed="${on.has(i)}"><svg viewBox="0 0 60 60">${c.s}</svg></button>`).join('');};
  let moved=false;box.onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;const i=+b.dataset.i;if(round===0&&extra>0&&cells[i].k==='light'){extra--;const k=extra<2?pick(['lamp','tree']):pick(['light','light','lamp','dango']);cells[i]={k,s:T[k]()};draw();const z=box.querySelector(`[data-i="${i}"]`);z&&z.classList.add('ld0');api.rage(3);api.say('고르신 그림을 새 그림으로 바꿨어요');return;}on.has(i)?on.delete(i):on.add(i);
    if(round===2&&!moved&&on.size===1){moved=true;const j=(i+R(1,8))%9;[cells[i],cells[j]]=[cells[j],cells[i]];api.rage(7);api.say('그림이 자리를 바꿨어요');}draw();};
  el.querySelector('[data-ok]').onclick=()=>{if(!Q[round])return;const right=cells.every((c,i)=>Q[round][1](c.k)===on.has(i));if(right){round++;if(round>=Q.length)return api.win();api.say('맞아요. 한 번만 더 확인할게요');api.rage(4);}else{if(api.lv&&round){round=0;extra=2;}api.fail(api.lv?'로봇 같으세요. 첫 단계부터 다시 볼게요':'로봇 같으세요. 새 그림을 드릴게요',10);moved=false;}deal();};
  el.__right=()=>{if(!Q[round])return;on.clear();cells.forEach((c,i)=>{if(Q[round][1](c.k))on.add(i);});};
  deal();
});

add('birth','생년월일 뽑기','돌아가는 숫자를 세워서 날짜를 맞추세요.','<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M9 6v12M15 6v12M5 12h2M11 12h2M17 12h2"/>',(el,api)=>{
  const goal=[R(1960,2009),R(1,12),R(1,28)],RG=[[1950,2026],[1,12],[1,31]],UN=['년','월','일'];const v=[R(1950,2026),R(1,12),R(1,31)],sp=[19,8,13],st=[0,0,0],ac=[0,0,0];
  el.innerHTML=`<p class="goal">맞출 날짜 <b>${goal[0]}년 ${goal[1]}월 ${goal[2]}일</b></p><div class="reels">${v.map((x,i)=>`<div><b data-r="${i}"></b><span>${UN[i]}</span><button class="b hot" data-s="${i}">멈춤</button></div>`).join('')}</div>`;
  const bs=el.querySelectorAll('[data-r]'),bt=el.querySelectorAll('[data-s]');
  api.tick(dt=>{for(let i=0;i<3;i++){if(!st[i]){ac[i]+=dt*sp[i];while(ac[i]>=1){ac[i]--;v[i]=v[i]>=RG[i][1]?RG[i][0]:v[i]+1;}}bs[i].textContent=v[i];}});
  bt.forEach((b,i)=>b.onclick=()=>{if(st[i])return;const far=Math.abs(v[i]-goal[i]);if(far===0||(i===0&&far===1)){v[i]=goal[i];st[i]=1;b.textContent='맞음';b.disabled=true;b.classList.remove('hot');if(st.every(Boolean))return api.later(()=>api.win(),300);api.say(UN[i]+'은 맞았어요');}
    else{sp[i]=Math.max([2.2,3.4,4.5][api.lv],sp[i]*.72);const z=[0,1,2].find(k=>st[k]);if(z!==undefined&&Math.random()<[0,.35,.6][api.lv]){st[z]=0;bt[z].disabled=false;bt[z].textContent='멈춤';bt[z].classList.add('hot');return api.fail(`${UN[i]}이 틀려서 맞춰 둔 ${UN[z]}까지 풀렸어요`,11);}api.rage(6);api.say(far<4?'아깝게 지나갔어요. 조금 느리게 돌려 드릴게요':v[i]+UN[i]+'생은 아니시네요');}});
  el.__set=()=>{for(let i=0;i<3;i++){v[i]=goal[i];ac[i]=0;}};
});

add('cannon','소리 크기 대포','길게 눌렀다 놓아서 소리 크기를 맞추세요.','<path d="M4 17l9-9 4 4-9 9zM14 7l3-3M19 13h2M16.500 15.500l1.500 1.500"/>',(el,api)=>{
  let goal=R(20,85),wind=0,pow=0,hold=false,dir=1,fly=null,shots=0;
  el.innerHTML='<p class="goal"></p><svg class="can" viewBox="0 0 320 150"><path d="M30 128h270" class="ax"/><g class="tk"></g><rect class="tg" y="118" height="20" rx="3"/><g transform="translate(26 126) rotate(-42)"><rect x="-8" y="-9" width="38" height="18" rx="5" class="gun"/></g><circle class="bl" r="7" cx="44" cy="108" opacity="0"/></svg><div class="pw"><i></i></div><button class="b hot wide hold">길게 누르기</button>';
  const X=n=>40+n*2.5,g=el.querySelector('.tk'),bl=el.querySelector('.bl'),pw=el.querySelector('.pw i'),tg=el.querySelector('.tg');for(let i=0;i<=100;i+=20)g.innerHTML+=`<path d="M${X(i)} 124v8"/><text x="${X(i)}" y="146" text-anchor="middle">${i}</text>`;
  const set=()=>{wind=R(-14,14);tg.setAttribute('x',X(goal)-7.5);tg.setAttribute('width',15);el.querySelector('.goal').innerHTML=`<b>${goal}</b>에 맞추기 · 바람 ${wind===0?'없음':(wind>0?'오른쪽':'왼쪽')+' '+Math.abs(wind)}`;api.head(`${shots}번 쐈어요`);};set();
  const b=el.querySelector('.hold');const dn=e=>{e.preventDefault();if(fly||hold)return;hold=true;pow=0;dir=1;},up=()=>{if(!hold)return;hold=false;shots++;fly={t:0,to:clamp(pow+wind,0,104)};};
  b.onpointerdown=dn;b.onpointerup=b.onpointerleave=b.onpointercancel=up;b.onkeydown=e=>{if((e.key===' '||e.key==='Enter')&&!e.repeat)dn(e);};b.onkeyup=e=>{if(e.key===' '||e.key==='Enter')up();};
  api.tick(dt=>{if(hold){pow+=dir*dt*62;if(pow>100){pow=100;dir=-1;}if(pow<0){pow=0;dir=1;}}pw.style.width=pow+'%';
    if(fly){fly.t+=dt/1.1;const t=Math.min(1,fly.t),x0=44;bl.setAttribute('opacity',1);bl.setAttribute('cx',x0+(X(fly.to)-x0)*t);bl.setAttribute('cy',108-Math.sin(t*Math.PI)*92+t*14);
      if(t>=1){const n=Math.round(fly.to);fly=null;if(Math.abs(n-goal)<=[3,2,2][api.lv])return api.win();api.fail(`소리 크기가 ${n}이 됐어요. ${n>goal?'너무 커요':'안 들려요'}`,7);set();}}});
  el.__shot=()=>{pow=goal-wind;hold=true;up();};
});

add('line3','계산대 줄 서기','가장 빠른 줄에 서서 계산하세요.','<circle cx="6" cy="6" r="2.200"/><circle cx="6" cy="12" r="2.200"/><circle cx="6" cy="18" r="2.200"/><circle cx="13" cy="9" r="2.200"/><circle cx="13" cy="15" r="2.200"/><circle cx="19" cy="12" r="2.200"/>',(el,api)=>{
  const q=[R(5,7),R(5,7),R(5,7)];let me=-1,pos=0,t=0,wait=0,shut=api.lv+(api.mad?1:0);
  el.innerHTML='<div class="lines"></div><p class="goal"></p>';const box=el.firstChild,g=el.querySelector('.goal');
  const why=['앞사람이 동전으로 내고 있어요','앞사람이 포인트 번호를 찾고 있어요','앞사람이 물건 하나를 더 가지러 갔어요','영수증 종이가 떨어졌어요','앞사람이 봉투를 뒤집어 보고 있어요'];
  const draw=()=>{box.innerHTML=q.map((n,i)=>`<button type="button" data-l="${i}" class="${me===i?'on':''}"><b>계산대 ${i+1}</b><span>${Array.from({length:Math.max(n,me===i?pos+1:0)},(_,k)=>`<i class="${me===i&&k===pos?'me':''}"></i>`).join('')}</span><em>${me===i?`내 앞에 ${pos}명`:`${n}명`}</em></button>`).join('');api.head(me<0?'줄을 고르세요':`내 앞에 ${pos}명`);};draw();
  box.onclick=e=>{const b=e.target.closest('[data-l]');if(!b)return;const i=+b.dataset.l;if(i===me)return;if(me>=0){q[me]=Math.max(1,q[me]-1);api.rage(8);api.say('줄을 옮기자마자 아까 그 줄이 빨라졌어요');for(let k=0;k<2;k++)if(q[me]>1)q[me]--;}me=i;pos=q[i];q[i]++;wait=0;g.textContent='';draw();};
  api.tick(dt=>{if(me<0)return;t+=dt;wait+=dt;if(t<1.25)return;t=0;
    for(let i=0;i<3;i++){if(i===me){if(Math.random()<Math.min(.8,.26+wait*.02)){pos--;q[i]=Math.max(1,q[i]-1);g.textContent='';if(pos<=0){if(shut>0){shut--;q[me]=R(4,6);const k=me;me=(me+1)%3;pos=q[me];q[me]++;wait=0;g.textContent='';draw();return api.fail(`계산대 ${k+1}은 방금 마감했어요. 옆 줄 맨 뒤로 가 주세요`,15);}draw();return api.win();}}else{api.rage(3);g.textContent=pick(why);}}else if(Math.random()<.78)q[i]=Math.max(1,q[i]-1);if(Math.random()<.34&&q[i]<8)q[i]++;}
    draw();});
});

add('hundred','100% 채우기','단추를 연달아 눌러서 100%를 만드세요.','<path d="M4 9h16v6H4zM4 9v6M17 9v6"/><path d="M6.500 11.500h7v1h-7z"/>',(el,api)=>{
  let v=0,stick=0,need=16,tm=0,fell=0,once=api.lv+(api.mad?1:0);el.innerHTML='<div class="huge" data-v>0%</div><div class="ld"><i></i></div><button class="b hot wide tall">불러오기</button>';
  const o=el.querySelector('[data-v]'),bar=el.querySelector('.ld i');
  el.querySelector('button').onclick=()=>{if(stick){need--;if(need<=0){if(once>0){once--;stick=0;v=88;return api.fail('99.9%였어요. 반올림해서 보여 드렸네요',14);}v=100;o.textContent='100%';bar.style.width='100%';return api.win();}return;}v=Math.min(99,v+4.6*(1-v/190));if(v>=99){v=99;stick=1;need=16;tm=5;api.rage(6);api.say('99%에서 멈췄어요. 5초 안에 더 눌러 주세요');}};
  api.tick(dt=>{if(stick){tm-=dt;if(tm<=0){stick=0;v=api.lv?[0,50,20][api.lv]:fell++<2?62:80;api.fail('연결이 끊겨서 '+v+'%로 돌아갔어요',13);}}else v=Math.max(0,v-dt*([4,5,6.5][api.lv]+v*.05));o.textContent=Math.floor(v)+'%';bar.style.width=v+'%';api.head(stick?`${Math.ceil(tm)}초 남음`:'쉬면 줄어들어요');});
});
for(const e of LIST)if(e.id==='hundred'||e.id==='cannon'||e.id==='password')e.q=1;
window.EXPS=LIST;
})();

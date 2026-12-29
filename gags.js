/* 개그 100가지. 모든 일은 이 화면 안에서만 일어난다 */
const $ = id => document.getElementById(id);
const SECS = [
  ['ac','에어컨'],['ld','로딩'],['lf','엘리베이터'],['dl','배달'],
  ['su','회원가입'],['wt','날씨'],['cb','챗봇'],['sv','설문'],
  ['sb','지하철'],['pk','주차'],['tx','택시'],['mt','점검'],
  ['vm','자판기'],['wf','와이파이'],
  ['al','알람'],
  ['bt','배터리'],
  ['dn','다운로드'],
  ['cp','할인쿠폰'],
  ['st','좌석 예매'],
  ['ki','키오스크'],
  ['sr','검색엔진'],
  ['tr','번역기'],
  ['au','인증번호'],
  ['wk','퇴근 승인'],
  ['pr','프린터'],['pw','비밀번호 찾기'],['qu','대기번호'],['vo','볼륨 조절'],['pa','택배 배송'],['os','업데이트'],
  ['bk','은행 앱'], ['tm','게임 매칭'], ['er','영수증'], ['ps','사람 확인'], ['gd','자동저장'], ['stt','타이머'], ['rv','리뷰 작성'], ['pc','PC방 자리'], ['eg','앱 삭제'], ['sp','고객 보상'],
  ['pay','결제 오류'], ['seat','버스 좌석'], ['captcha2','퀴즈 로그인'], ['refund','↩ 반품 신청'], ['queue2','상담 연결'], ['photo','사진 보정'], ['keyboard','⌨ 자동완성'], ['calendar','회의 일정'], ['cloud','클라우드 백업'], ['map','길찾기'], ['order','주문 수정'], ['ticket','콘서트 예매'], ['login','자동 로그아웃'], ['update','재시작'], ['volume2','음성 인식'], ['locker','사물함 잠금'], ['delivery2','주소 자동입력'], ['battery2','절전 모드'], ['download2','압축 해제'], ['finale','종료 버튼'],
  ['coffee','커피 주문'],
  ['door','자동문'],
  ['exam','온라인 시험'],
  ['seat2','항공 좌석'],
  ['wake','수면 측정'],
  ['wifi2','인터넷 속도'],
  ['food','식당 웨이팅'],
  ['report','보고서 생성'],
  ['gift','선물 뽑기'],
  ['rest','휴가 신청'],
  ['update2','필수 권한'],
  ['password2','보안 질문'],
  ['tax','정산 계산기'],
  ['robot','로봇 청소기'],
  ['mail','이메일 발송'],
  ['camera','사진 업로드'],
  ['playlist','재생목록'],
  ['shopping','장바구니'],
  ['passport','입장 QR'],
  ['number','순번 호출'],
  ['timer2','전자레인지'],
  ['autopay','자동이체'],
  ['form','민원 신청'],
  ['call','전화 연결'],
  ['queue3','놀이공원 줄'],
  ['language','언어 설정'],
  ['clean','빨래 완료'],
  ['parking2','주차 위치'],
  ['fitness','운동 기록'],
  ['auction','입찰 경매'],
  ['keyboard2','마우스 설정'],
  ['delivery3','음식 리뷰 보상'],
  ['ticket2','공연 입장'],
  ['storage','휴지통 비우기'],
  ['taxi2','도착 알림'],
  ['cancel','구독 취소'],
  ['game','게임 저장'],
  ['select','전체 선택'],
  ['exit','비상 탈출'],
  ['boss','최종 보스']
];
function fmt(s){ return [Math.floor(s/3600), Math.floor(s%3600/60), s%60].map(v => String(v).padStart(2,'0')).join(':'); }

// 1. 에어컨/히터
let acM = 'cold';
function acR(){ $('ac-m').textContent = acM === 'cold' ? '아이 시원해' : '아이 따뜻해'; }
$('ac-c').onclick = () => { acM = 'cold'; acR(); };
$('ac-h').onclick = () => { acM = 'hot'; acR(); };
$('ac-o').onclick = () => { $('ac-m').textContent = '꺼졌습니다... 근데 여전히 40°C'; setTimeout(acR, 1500); };

// 2. 로딩 (99%에서 멈춤, 확인 버튼은 도망감)
let ldP = 0;
setInterval(() => {
  if (ldP < 99) { ldP += Math.random() < .5 ? 1 : 3; if (ldP > 99) ldP = 99; }
  $('ld-p').textContent = ldP + '%';
  $('ld-f').style.width = ldP + '%';
  $('ld-m').textContent = ldP < 99 ? '로딩 중...' : '99%에서 멈춘 건 정상입니다';
}, 300);
function ldRun(){
  const b = $('ld-box'), o = $('ld-ok');
  o.style.left = (Math.random() * (b.clientWidth - 100) + 50) + 'px';
  o.style.top = (Math.random() * (b.clientHeight - 40) + 20) + 'px';
  o.style.transform = 'none';
}
$('ld-ok').onmouseenter = ldRun;
$('ld-ok').onclick = () => { $('ld-m').textContent = '아직 99%예요. 확인은 완료가 아닙니다'; ldRun(); };

// 3. 엘리베이터: 주문한 층을 고의로 지나치는 풍자 체험
const lfB=$('lf-b');let lfFloor=1,lfTrip=0,lfToken=0;
const lfText=(msg,where)=>{ $('lf-m').textContent=msg; $('lf-status').textContent=where||('현재 '+lfFloor+'층 · 목적지 미도착'); };
for(let n=1;n<=6;n++){let btn=document.createElement('button');btn.textContent=n+'층';btn.onclick=()=>{
  let trip=++lfToken;lfTrip++;let wanted=n;lfText(wanted+'층 선택 완료. 가장 느린 경로를 계산 중입니다…','내리실 층: '+wanted+'층 · 우회 경로 탐색');$('lf-progress').style.width='7%';
  let stops=[(wanted%6)+1,((wanted+2)%6)+1,wanted===1?6:1];let k=0;
  const step=()=>{if(trip!==lfToken)return;if(k>=stops.length){lfText('고객님의 '+wanted+'층은 방금 통과했습니다. 다음 엘리베이터를 이용해 주세요. ','운행 종료 · 선택한 층: '+wanted+'층 (미정차)');$('lf-progress').style.width='99%';return;}
    lfFloor=stops[k++];$('lf-fl').textContent=lfFloor+'층';$('lf-progress').style.width=(k*30)+'%';lfText(['띵동. 요청하지 않은 층에 정차합니다.','청소 중입니다. 기다려 주세요.','목적층이 혼잡해서 지나갑니다.'][k-1],'현재 '+lfFloor+'층 · 목적지 '+wanted+'층');setTimeout(step,950)};setTimeout(step,450)};lfB.insertBefore(btn,$('lf-open'))}
$('lf-open').onclick=()=>{++lfToken;lfText('문 열림 요청 접수! …닫힘 버튼이 자동으로 눌렸습니다. ','문 열림 실패 · 자동 닫힘');$('lf-progress').style.width='0%'};
$('lf-close').onclick=()=>{++lfToken;lfText('닫힘 요청 접수! 10초간 승객 승차 안내를 시작합니다.','문 열림 유지 · 10초 추가');$('lf-progress').style.width='10%'};

// 4. 배달
let dlT = 25;
setInterval(() => { if (Math.random() < .3) dlT++; $('dl-t').textContent = dlT + '분'; }, 2000);
$('dl-call').onclick = () => { $('dl-m').textContent = '전화 연결 중... 기사님이 받지 않습니다'; };
$('dl-hurry').onclick = () => { dlT += 5; $('dl-t').textContent = dlT + '분'; $('dl-m').textContent = '재촉하면 예상 시간이 5분 늘어납니다'; };
$('dl-cancel').onclick = () => { $('dl-m').textContent = '이미 조리 중이라 취소할 수 없습니다'; };

// 5. 회원가입
$('su-pw').addEventListener('input', () => {
  const v = $('su-pw').value;
  const n = [v.length >= 8, /[A-Z]/.test(v), /[0-9]/.test(v), /[^A-Za-z0-9]/.test(v)].filter(Boolean).length;
  $('su-r').textContent = n === 4 ? "규칙 통과! 그런데 '생일'이 들어가면 안 됩니다" : '규칙 ' + n + '/4 통과';
});
let suFail = 0;
$('su-go').onclick = () => {
  if (!$('su-id').value.trim()) { $('su-r').textContent = '아이디를 입력해 주세요 (이미 사용중일 수 있습니다)'; return; }
  suFail++;
  $('su-r').textContent = '가입 실패 ' + suFail + '회: 캡차의 정답이 아닙니다. 자동차는 몇 개였을까요?';
};

// 6. 날씨
let wtOn = true;
setInterval(() => {
  wtOn = !wtOn;
  $('wt-i').textContent = wtOn ? '맑음' : '비';
  if (!wtOn) $('wt-m').textContent = '잠깐 비가 왔지만 강수 확률은 여전히 0%입니다';
}, 3000);
$('wt-r').onclick = () => { $('wt-t').textContent = (22 + Math.floor(Math.random() * 5)) + '°'; $('wt-m').textContent = '업데이트 완료. 날씨는 여전히 맑음입니다'; };
$('wt-rain').onclick = () => { $('wt-m').textContent = '비가 오는지는 창밖을 확인해 주세요. 저희는 모릅니다'; };
$('wt-u').onclick = () => { $('wt-m').textContent = '우산 필요 없음 (강수 확률 0%)'; };

// 7. 챗봇
let cbN = 0;
function cbAdd(t){ const d = document.createElement('div'); d.textContent = t; $('cb-log').appendChild(d); $('cb-log').scrollTop = 1e9; }
function cbReply(q){
  cbN++;
  if (q.includes('상담사')) return '상담사 대기 인원은 ' + (100 + cbN * 7) + '명입니다.';
  if (q.includes('환불')) return '환불은 영업일 3~5일입니다. 단, 이번 주는 예외입니다.';
  return '문의하신 내용을 확인 중입니다. 자주 묻는 질문을 먼저 확인해 주세요.';
}
function cbSend(q){
  if (!q.trim()) return;
  cbAdd('나: ' + q);
  setTimeout(() => cbAdd('봇: ' + cbReply(q)), 500);
  $('cb-in').value = '';
}
$('cb-s').onclick = () => cbSend($('cb-in').value);
$('cb-in').addEventListener('keydown', e => { if (e.key === 'Enter') cbSend($('cb-in').value); });
$('cb-r').onclick = () => cbSend('환불');
$('cb-c').onclick = () => cbSend('상담사');

// 8. 설문
const qs = ['1. 설문에 얼마나 만족하셨나요?','2. 안내 문구를 읽으셨나요?','3. 다른 사람에게 추천하시겠습니까?','4. 설문을 그만두고 싶은 적이 있었나요?','5. 제출하시겠습니까?'];
const ops = ['예','아니요','잘 모르겠음'];
let svI = 0, svAns = null, svSub = 0;
function svR(){
  $('sv-s').textContent = '문항 ' + (svI + 1) + ' / 5';
  $('sv-q').textContent = qs[svI];
  const box = $('sv-o'); box.innerHTML = '';
  ops.forEach((o, i) => {
    const b = document.createElement('button');
    b.textContent = o;
    if (svAns === i) b.classList.add('p');
    b.onclick = () => { svAns = i; svR(); };
    box.appendChild(b);
  });
}
$('sv-n').onclick = () => {
  if (svAns === null) { $('sv-m').textContent = '답변을 선택해 주셔야 다음으로 넘어갈 수 있습니다'; return; }
  $('sv-m').textContent = '';
  svAns = null;
  if (svI < qs.length - 1) { svI++; }
  else { svSub++; svI = 0; $('sv-m').textContent = '제출 완료! 1번 문항으로 돌아갑니다 (제출 ' + svSub + '회)'; }
  svR();
};
svR();

// 9. 지하철
let s1 = 2, s2 = 3;
setInterval(() => {
  if (Math.random() < .6) s1++;
  if (Math.random() < .3) s2++;
  $('sb-1').textContent = s1 + '분'; $('sb-2').textContent = s2 + '분';
}, 2500);
$('sb-run').onclick = () => { $('sb-m').textContent = '뛰는 중... 열차가 이미 떠났습니다'; };
$('sb-wait').onclick = () => { s1 += 2; $('sb-1').textContent = s1 + '분'; $('sb-m').textContent = '기다리는 동안 도착 시간이 2분 늘었습니다'; };
$('sb-seat').onclick = () => { $('sb-m').textContent = '자리가 있을 확률: 0%. 서서 가는 것을 권장합니다'; };

// 10. 주차
const pkStart = Date.now();
setInterval(() => {
  const s = Math.floor((Date.now() - pkStart) / 1000) + 60;
  const fee = s <= 60 ? 0 : (s - 60) * 500;
  $('pk-t').textContent = fmt(s);
  $('pk-f').textContent = fee.toLocaleString('ko-KR') + '원';
  $('pk-m').textContent = s > 60 ? '요금은 1초마다 500원씩 오릅니다' : '처음 1분은 무료입니다';
}, 1000);
$('pk-out').onclick = () => { $('pk-m').textContent = '결제가 먼저 필요합니다'; };
$('pk-pay').onclick = () => { $('pk-m').textContent = '결제 금액이 계속 바뀌어서 완료할 수 없습니다'; };

// 11. 택시
let txF = 12000, txE = 3;
setInterval(() => {
  txE++; txF += 500;
  $('tx-e').textContent = txE + '분';
  $('tx-f').textContent = txF.toLocaleString('ko-KR') + '원';
}, 2500);
$('tx-c').onclick = () => { $('tx-m').textContent = '취소 수수료 3,000원이 발생합니다. 기사님은 이미 출발했습니다'; };
$('tx-r').onclick = () => { $('tx-m').textContent = '대기열 1번째입니다 (같은 기사님)'; };

// 12. 서버 점검
let mtT = 7200, mtP = 0;
setInterval(() => {
  mtT += 60;
  if (mtP < 99 && Math.random() < .5) mtP++;
  $('mt-t').textContent = fmt(mtT);
  $('mt-f').style.width = mtP + '%';
  $('mt-p').textContent = mtP < 99 ? '점검 진행률 ' + mtP + '%' : '점검 진행률 99% (거의 다 됐습니다)';
}, 1500);
$('mt-r').onclick = () => { mtT += 1800; $('mt-t').textContent = fmt(mtT); $('mt-m').textContent = '점검 시간이 30분 연장되었습니다'; };
$('mt-s').onclick = () => { $('mt-m').textContent = '현재 상태: 점검 준비 중'; };

// 13. 자판기
let vmCredit = 0;
const vmFmt = n => n.toLocaleString('ko-KR') + '원';
function vmUpd(){ $('vm-s').textContent = '투입 금액 ' + vmFmt(vmCredit); }
$('vm-500').onclick = () => { vmCredit += 500; vmUpd(); $('vm-m').textContent = '투입 완료'; };
$('vm-1000').onclick = () => { vmCredit += 1000; vmUpd(); $('vm-m').textContent = '투입 완료'; };
['콜라','사이다','커피'].forEach((name, i) => {
  $('vm-d' + (i + 1)).onclick = () => {
    if (vmCredit < 500) { $('vm-m').textContent = name + ' 가격은 500원입니다. 금액이 부족합니다'; return; }
    $('vm-m').textContent = name + ' 나오는 중... 잠시만 기다려 주세요';
    setTimeout(() => { $('vm-m').textContent = '음료가 나오지 않았습니다. 투입 금액은 그대로입니다'; }, 1500);
  };
});
$('vm-ret').onclick = () => { $('vm-m').textContent = '반환구가 막혀 있습니다. 관리자 호출 중... (응답 없음)'; };
vmUpd();

// 14. 와이파이
const wfNets = [['집_와이파이_5G','강함'],['옆집_2.4G','약함'],['카페_FREE','보통'],['빌라 와이파이','신호 없음']];
let wfTries = 0, wfP = 0, wfTimer = null;
function wfList(){
  $('wf-list').innerHTML = '';
  wfNets.forEach(([n, s]) => {
    const d = document.createElement('div');
    d.innerHTML = '<span>' + n + '</span><span style="color:#888">' + s + '</span>';
    $('wf-list').appendChild(d);
  });
}
function wfTo99(){
  clearInterval(wfTimer);
  wfTimer = setInterval(() => {
    if (wfP < 99) wfP += Math.random() < .5 ? 1 : 2;
    if (wfP > 99) wfP = 99;
    $('wf-f').style.width = wfP + '%';
    $('wf-p').textContent = '연결 중 ' + wfP + '%';
  }, 300);
}
$('wf-go').onclick = () => {
  if (!$('wf-pw').value) { $('wf-m').textContent = '비밀번호를 입력해 주세요'; return; }
  wfTries++; wfP = 0; wfTo99();
  setTimeout(() => { $('wf-m').textContent = '연결 실패 ' + wfTries + '회: 비밀번호가 틀렸습니다 (맞는 것 같아도 틀렸습니다)'; }, 2500);
};
$('wf-scan').onclick = () => {
  wfNets.push(['와이파이_' + (wfNets.length + 1), '매우 약함']);
  wfList();
  $('wf-m').textContent = '검색 완료. 네트워크가 ' + wfNets.length + '개 발견되었습니다 (모두 연결 불가)';
};
$('wf-rb').onclick = () => { $('wf-m').textContent = '공유기 재부팅 중... 예상 시간 2분 (기다리는 동안 늘어날 수 있습니다)'; wfP = 0; wfTo99(); };
wfList();
wfTo99();

// 개그 15~24: 모든 상호작용은 로컬 시뮬레이션입니다.
let alN=0,alTimer=null,alWake=100;
function alRender(message){$('al-clock').textContent='07:'+String((alN*3)%60).padStart(2,'0');$('al-count').textContent='대기 알람 '+(alN+1)+'개 · 수면 만족도 '+alWake+'%';$('al-progress').style.width=alWake+'%';$('al-msg').textContent=message;}
function alarmRebound(){clearTimeout(alTimer);alTimer=setTimeout(()=>{if(window.activeGag==='al')alRender('새 알람! 분명 껐는데 다시 켜졌습니다.');},1800)}
$('al-stop').onclick=()=>{alN++;alWake=Math.max(0,alWake-14);alRender(['정지 완료… 그런데 백업 알람이 자동 생성됐습니다.','알람을 끄려면 알람 해제 확인 알람을 꺼주세요.','알람 1개 해제. 안전을 위해 2개 생성했습니다.','오늘도 알람과의 전쟁에서 패배했습니다.'][alN%4]);alarmRebound();};
$('al-snooze').onclick=()=>{alN+=2;alWake=Math.max(0,alWake-23);alRender('5분 미루기 완료! 시스템 시간으로 0.5초입니다. 알람 2개 추가.');alarmRebound();};
let bt=100;function btUpdate(t){$('bt-p').textContent=bt+'%';$('bt-f').style.width=bt+'%';$('bt-msg').textContent=t;}$('bt-charge').onclick=()=>{bt=Math.max(1,bt-13);btUpdate('충전기를 꽂았더니 배터리가 '+bt+'%가 되었습니다. 역충전 신기술!');};$('bt-save').onclick=()=>{bt=Math.max(1,bt-7);btUpdate('절전모드 작동! 절약을 위해 7% 사용했습니다.');};
let dnP=0,dnTimer=null;function dnDraw(t){$('dn-p').textContent=dnP+'%';$('dn-f').style.width=dnP+'%';$('dn-msg').textContent=t;}$('dn-start').onclick=()=>{clearInterval(dnTimer);dnP=0;dnDraw('다운로드가 시작되었습니다.');dnTimer=setInterval(()=>{dnP=Math.min(99,dnP+Math.ceil(Math.random()*8));dnDraw(dnP===99?'99% · 마지막 1%는 별도 DLC입니다.':'다운로드 중... 조금만 더 기다려 주세요.');if(dnP===99)clearInterval(dnTimer)},450)};$('dn-pause').onclick=()=>{clearInterval(dnTimer);dnP=Math.max(0,dnP-30);dnDraw('일시 정지: 보존하려던 진행률 30%가 증발했습니다.')};
let cpIssued=false,cpTries=0;$('cp-get').onclick=()=>{cpIssued=true;$('cp-msg').textContent='쿠폰이 발급되었습니다! 유효기간: 바로 직전까지 ';};$('cp-use').onclick=()=>{cpTries++;$('cp-msg').textContent=cpIssued?'쿠폰 사용 실패 '+cpTries+'회 · 발급 직후 만료되었습니다.':'쿠폰을 먼저 발급받아야 합니다.'};
let selectedSeat=null;function seatRender(){const root=$('st-seats');root.innerHTML='';for(let i=1;i<=24;i++){let b=document.createElement('button');b.className='seat'+(i%5===0?' taken':'')+(selectedSeat===i?' chosen':'');b.textContent=String.fromCharCode(65+Math.floor((i-1)/6))+((i-1)%6+1);b.onclick=()=>{selectedSeat=i;$('st-msg').textContent=b.textContent+'석 선택 완료! 결제 전에 다른 사람이 고를지도 몰라요.';seatRender()};root.appendChild(b)}}seatRender();$('st-pay').onclick=()=>{$('st-msg').textContent=selectedSeat?'안타깝게도 그 좌석은 방금 다른 고객이 예매했습니다.':'좌석을 먼저 선택해 주세요.';selectedSeat=null;seatRender()};$('st-reset').onclick=()=>{selectedSeat=null;seatRender();$('st-msg').textContent='다시 선택할 수 있습니다. 결과는 장담 못 합니다.'};
let kiExtra=0;$('ki-pay').onclick=()=>{kiExtra+=1500;$('ki-opt').textContent='직원 미소 옵션 '+kiExtra.toLocaleString()+'원';$('ki-total').textContent=(8900+kiExtra).toLocaleString()+'원';$('ki-msg').textContent='결제 직전 필수 선택 옵션이 추가되었습니다. 취소는 불가능합니다.'};$('ki-minus').onclick=()=>{$('ki-msg').textContent='옵션 제거 기능을 이용하려면 프리미엄 멤버십이 필요합니다.'};
let srN=0;function doSearch(lucky){srN++;const q=$('sr-in').value.trim()||'아무것도';$('sr-msg').textContent='"'+q+'"에 대한 검색 결과: '+(srN*1288).toLocaleString()+'건 (관련 결과 0건)';$('sr-result').innerHTML='';['[광고] 검색 대신 오늘의 운세 보기','혹시 "'+q.split('').reverse().join('')+'"을(를) 찾으셨나요?','원하시는 결과는 다음 페이지에 있습니다.'].forEach(t=>{let d=document.createElement('div');d.textContent=t;$('sr-result').appendChild(d)});if(lucky)$('sr-msg').textContent='운 좋은 검색에 실패했습니다. 운을 충전해 주세요.'}$('sr-go').onclick=()=>doSearch(false);$('sr-lucky').onclick=()=>doSearch(true);$('sr-in').addEventListener('keydown',e=>{if(e.key==='Enter')doSearch(false)});
let trN=0;function translate(){trN++;let s=$('tr-in').value.trim();$('tr-out').textContent=s?(trN%3===1?'대충 그런 뜻입니다.':trN%3===2?'문맥상 어쩌라는 의미입니다.':'번역할 수 없는 깊은 감동이 전달되었습니다.'):'입력된 공기까지 번역했습니다.';$('tr-msg').textContent='번역 정확도: '+Math.max(0,100-trN*17)+'% · 원문과의 일치 여부는 비밀';}$('tr-go').onclick=translate;$('tr-re').onclick=translate;
let auCode='',auSecs=30,auInt=null,auN=0;$('au-send').onclick=()=>{auN++;auCode=String(100000+Math.floor(Math.random()*900000));auSecs=10;clearInterval(auInt);$('au-msg').textContent='전송 완료! 인증번호는 12초 후 화면에 표시됩니다.';$('au-time').textContent='00:10';auInt=setInterval(()=>{auSecs=Math.max(0,auSecs-1);$('au-time').textContent='00:'+String(auSecs).padStart(2,'0');if(auSecs===0){clearInterval(auInt);$('au-msg').textContent='인증번호 '+auCode+'가 도착했습니다! 유효기간이 만료되었습니다.'}},1000)};$('au-check').onclick=()=>{$('au-msg').textContent=auSecs===0?'인증시간 초과! 다시 요청해 주세요.':'인증번호가 아직 도착하지 않았습니다. 조금만 참으세요.'};
let wkN=0,wkTasks=0;$('wk-go').onclick=()=>{wkN++;wkTasks+=2;$('wk-tasks').textContent=wkTasks+'건';$('wk-state').textContent='반려 '+wkN+'회';$('wk-time').textContent='18:'+String(Math.min(59,wkN*7)).padStart(2,'0');$('wk-msg').textContent='퇴근 신청이 반려되었습니다. 신청서 보완 업무 2건이 추가되었습니다.'};$('wk-clear').onclick=()=>{wkTasks=0;$('wk-tasks').textContent='0건';$('wk-msg').textContent='업무 완료! 퇴근하려면 다시 신청해 주세요.'};

// 25~30: 여섯 개의 신규 열받는 개그
let prN=0;$('pr-print').onclick=()=>{prN++;$('pr-state').textContent=['용지 걸림','잉크 없음','드라이버 오류','프린터 오프라인'][prN%4];$('pr-msg').textContent='인쇄 실패 '+prN+'회. 종이와 잉크를 확인했지만 프린터의 마음은 확인할 수 없습니다.'};$('pr-fix').onclick=()=>{$('pr-state').textContent='문제 해결 완료?';$('pr-msg').textContent='진단 도구가 문제를 찾지 못했습니다. 인쇄 문제는 그대로입니다.'};
let pwN=0;$('pw-set').onclick=()=>{pwN++;$('pw-msg').textContent=$('pw-new').value?'비밀번호 변경 실패 '+pwN+'회: 새 비밀번호는 과거에 썼을 가능성이 있는 비밀번호입니다.':'새 비밀번호를 입력하세요.'};$('pw-forgot').onclick=()=>{$('pw-msg').textContent='예전 비밀번호를 찾으려면 예전 비밀번호로 로그인하세요. '};
let quN=3;$('qu-refresh').onclick=()=>{quN+=Math.ceil(Math.random()*3);$('qu-num').textContent='대기 '+quN+'명';$('qu-msg').textContent='새로고침하니 '+quN+'명이 남았습니다. 대기 시스템은 정상입니다.'};$('qu-fast').onclick=()=>{quN+=5;$('qu-num').textContent='대기 '+quN+'명';$('qu-msg').textContent='빠른 입장 신청 완료! 우선 순위 심사 대기 5명이 추가되었습니다.'};
let voN=50;function voShow(message){$('vo-vol').textContent=voN+'%';$('vo-fill').style.width=voN+'%';$('vo-msg').textContent=message}$('vo-up').onclick=()=>{voN=voN<50?100:Math.max(0,voN-15);voShow('볼륨 높이기: 갑자기 '+voN+'%가 됐습니다.')};$('vo-down').onclick=()=>{voN=voN>0?Math.min(100,voN+23):0;voShow('볼륨 줄이기: 오히려 '+voN+'%가 됐습니다.')};$('vo-mute').onclick=()=>{voN=100;voShow('음소거 안내음이 최대 볼륨으로 재생될 예정입니다. (실제 소리는 안 납니다)')};
let paN=0;$('pa-track').onclick=()=>{paN++;$('pa-state').textContent=['배송 출발','물류센터 재입고','배송지 인근','배송 출발'][paN%4];$('pa-msg').textContent='조회 '+paN+'회: 고객님의 택배는 열심히 움직이고 있습니다. 배송 예정일: 오늘(언젠가).'};$('pa-ask').onclick=()=>{$('pa-msg').textContent='문의 답변: 배송 완료 시 배송이 완료될 예정입니다.'};
let osN=0;$('os-go').onclick=()=>{osN++;$('os-ver').textContent='v1.0.'+osN;$('os-fill').style.width='99%';$('os-msg').textContent='업데이트 설치 완료! 알려진 문제 1개 해결, 새로운 문제 '+(osN+2)+'개 발견. 재업데이트 권장.'};$('os-later').onclick=()=>{$('os-msg').textContent='나중에 설치를 선택했습니다. 3초 뒤 다시 안내해 드리겠습니다.';setTimeout(()=>{$('os-msg').textContent='필수 업데이트가 있습니다. 지금 업데이트하세요.'},3000)};

// 31~40: 클릭할 때마다 상황이 더 악화되는 극한 개그
const ultra={
 bk:[['인증 1단계 완료. 이제 인증 2단계를 진행하세요.','은행 점검 시간입니다. 인증을 다시 시작하세요.','수수료가 송금 금액보다 커졌습니다.'],['본인 확인을 위해 본인임을 증명하세요.','인증 문자가 인증을 요구합니다.']],
 tm:[['매칭 성공! 0.1초 안에 수락해 주세요.','수락 시간이 초과되었습니다. 5분 패널티.','새 매칭은 12분 뒤에 가능합니다.'],['이미 매칭이 취소되었습니다. 이탈 패널티 10분 추가.']],
 er:[['영수증 생성 실패. 영수증을 요청했다는 영수증은 발급되었습니다.','영수증 발급은 환불 처리 후 가능합니다.'],['환불을 위해 원본 영수증을 제출해 주세요.','환불 신청 기한이 방금 종료되었습니다.']],
 ps:[['인증에 실패했습니다. 사람이라면 다시 증명하세요.','오토바이를 모두 선택했지만 사실 버스도 포함됩니다.'],['그림 9장이 81장이 되었습니다.','다시 시도 횟수 초과. 처음으로 돌아갑니다.']],
 gd:[['자동 저장 완료! 최근 변경 내용 20자가 삭제되었습니다.','저장 중 충돌. 이전 버전을 덮어썼습니다.'],['복원 가능한 버전은 0개입니다.','복원 완료: 빈 문서입니다.']],
 stt:[['일시정지를 누른 동안 30초가 차감됩니다.','타이머가 두 배 속도로 진행됩니다.'],['시간 추가를 위해 남은 10초를 소모했습니다.','추가된 시간은 0초입니다.']],
 rv:[['별 1개 선택 완료! 화면에 5개가 표시되는 것은 정상입니다.','평점은 5점 미만을 지원하지 않습니다.'],['리뷰 게시 완료: 최고의 서비스입니다! ★★★★★','수정하려면 고객센터에 전화하세요.']],
 pc:[['101번 자리는 방금 사용 중으로 변경되었습니다.','다른 빈자리로 안내했으나 이미 사용 중입니다.'],['다른 자리도 현재 이용 불가입니다.','전 좌석 정기 점검 중입니다.']],
 eg:[['앱 삭제 완료! 추천 앱 3개를 자동 설치했습니다.','용량 확보 실패. 광고 앱 5개를 설치했습니다.'],['광고를 닫으려면 광고를 시청하세요.','닫기 버튼이 새로운 광고를 열었습니다.']],
 sp:[['보상 수령 직전! 광고 1개만 더 보세요.','보상 지급 실패. 다시 처음부터 시도하세요.'],['광고 완료! 다음 광고가 시작됩니다.','광고 3개 시청 인정: 0개.']]
};
Object.entries(ultra).forEach(([id,branches])=>{let count=0;['a','b'].forEach((key,j)=>{$(id+'-'+key).onclick=()=>{count++;const list=branches[j];$(id+'-msg').textContent=list[(count-1)%list.length];$(id+'-state').textContent=id==='gd'?'남은 문서 '+Math.max(0,100-count*20)+'자':id==='stt'?'남은 시간 '+Math.max(0,60-count*30)+'초':id==='pc'?'잔여석 '+Math.max(0,10-count*3)+'석':id==='eg'?'설치된 앱 '+(1+count*3)+'개':id==='rv'?'내 평점 ★★★★★':id==='sp'?'보상 단계 '+(1+count)+' / 무한':id==='tm'?'패널티 '+count*5+'분':id==='bk'?'인증 '+(count+1)+' / ∞':id==='ps'?'인증 실패 '+count+'회':id==='er'?'처리 대기 '+count+'건':'진행 중 · '+count+'회 실패';};});});


// 41~60: NIGHTMARE 모드 — 20개의 독립된 체험, 누를수록 상태 악화
const nightmareExperiments = {"pay": ["승인 실패 · 결제 금액만 청구되었습니다.", "환불하려면 결제 승인 번호가 필요합니다. 실패한 결제에는 번호가 없습니다."], "seat": ["창가 좌석 예약 완료! 맨 뒷줄 가운데로 배정됐습니다.", "좌석 변경 수수료가 추가되었고 자리도 더 불편해졌습니다."], "captcha2": ["정답입니다! 보안을 위해 더 어려운 문제를 출제합니다.", "힌트: 정답을 이미 알고 계시면 힌트가 필요하지 않습니다."], "refund": ["반품 신청 거부: 상품 상태 확인을 위해 포장을 뜯으셔야 합니다.", "필수 조건: 포장을 절대 개봉하지 마세요. 이미 개봉하셨다면 반품 불가."], "queue2": ["대기 순번 1번! 상담원이 연결을 끊어 처음부터 시작합니다.", "VIP 우선 연결 이용자가 늘어 순번이 더 뒤로 밀렸습니다."], "photo": ["자동 보정 완료. 원본 얼굴을 인식하지 못합니다.", "원본 복원 중… 최신 보정본만 존재합니다. 보정 강도를 높입니다."], "keyboard": ["검사 완료: 맞는 문장을 더 자연스럽게 틀렸습니다.", "자동수정을 취소했습니다. 취소가 자동수정되었습니다."], "calendar": ["빈 시간 발견! 해당 시간에 필수 회의를 등록했습니다.", "회의 취소 승인 회의를 먼저 진행해야 합니다."], "cloud": ["백업 실패. 임시 백업 파일만 늘어났습니다.", "정리 완료: 중요한 파일만 지우고 임시 파일은 보관했습니다."], "map": ["최단 경로 계산 완료. 공사 중인 도로로 안내합니다.", "재탐색하는 동안 목적지가 더 멀어졌습니다."], "order": ["토핑 제거 수수료가 추가되었습니다. 음식은 그대로 나옵니다.", "주문 확정 실패. 토핑 변경 요청이 아직 처리 중입니다."], "ticket": ["대기 성공! 본인인증 중 대기열이 초기화되었습니다.", "빠른 입장 구매를 위한 대기열에 입장했습니다."], "login": ["로그인 성공! 보안을 위해 방금 로그아웃했습니다.", "로그인 유지 설정을 위해 다시 로그인해 주세요."], "update": ["재시작 완료! 진행 중이던 작업은 저장되지 않았습니다.", "내일 다시 알림을 예약했습니다. 알림이 지금 표시됩니다."], "volume2": ["인식 결과: 요청하신 내용과 상관없는 광고입니다.", "다시 들으려면 마이크 권한이 필요한데 마이크를 찾을 수 없습니다."], "locker": ["비밀번호 확인 완료. 보안을 위해 문을 잠갔습니다.", "초기화하려면 내부에 있는 초기화 버튼을 누르세요."], "delivery2": ["현재 위치 인식 완료: 지구 어딘가로 배송지가 등록됐습니다.", "주소 수정 완료: 기존 주소로 자동 복원했습니다."], "battery2": ["절전 모드 활성화! 절전 모드 안내 애니메이션이 계속 실행됩니다.", "초절전 실행: 화면을 밝게 유지해 절전 중임을 알려드립니다."], "download2": ["압축 해제 완료! 압축 파일 안에 압축 파일이 하나 더 있습니다.", "파일 정리 완료. 중복 파일을 구분하기 위해 복사본을 만들었습니다."], "finale": ["정상 종료 99%. 종료를 완료하려면 첫 개그부터 다시 진행하세요.", "축하합니다! 모든 문제가 해결되었다는 안내만 해결되었습니다."]};
Object.entries(nightmareExperiments).forEach(([id,messages])=>{let attempts=0;let issues=0;const state=$(id+"-state"),msg=$(id+"-msg"),bar=$(id+"-progress");["a","b"].forEach((key,kind)=>{$(id+"-"+key).addEventListener("click",()=>{attempts++;issues+=kind===0?2:3;const lines=[messages[kind],"누적 오류 "+issues+"건. 재시도 "+attempts+"회. 시스템은 정상이라고 주장합니다.","고객님의 요청이 접수되지 않았다는 접수가 완료되었습니다. "];msg.textContent=attempts%4===0?lines[2]:attempts%3===0?lines[1]:lines[0];state.textContent="오류 "+issues+"건 · 시도 "+attempts+"회 · 성공 0회";bar.style.width=Math.min(99,2+attempts*9)+"%";if(attempts%5===0){state.textContent="99% 완료 · 오류 "+issues+"건";msg.textContent="거의 다 됐습니다! 완료를 위해 같은 버튼을 다시 누르세요. (진행 상황 초기화)";bar.style.width="99%";}})});});


// 61~100: CHAOS LAB — 각 항목의 별도 진행 상태와 두 가지 함정
const chaosMessages = {"coffee": ["디카페인 주문 완료! 고카페인 원두로 업그레이드했습니다.", "샷 제거 완료. 제거 수수료로 샷 두 개를 증정합니다."], "door": ["센서가 고객님을 감지했습니다. 안전을 위해 문을 닫습니다.", "수동 개방은 자동문 자동 승인 이후 가능합니다."], "exam": ["답안을 제출했으나 시험에 응시하지 않은 것으로 기록되었습니다.", "임시 저장 완료! 저장 파일은 시험이 끝난 후 볼 수 있습니다."], "seat2": ["무료 좌석을 선택하셨습니다. 무료 좌석 선택 수수료가 추가됩니다.", "수수료 취소 처리 수수료가 추가됩니다."], "wake": ["8시간 숙면 확인! 숙면을 하셨으므로 추가 수면을 권장합니다.", "다시 측정하는 동안 수면 시간이 2시간 줄었습니다."], "wifi2": ["측정 서버의 연결이 느려 측정 결과가 늦어집니다.", "최적화 완료! 백그라운드 속도 측정을 12개 시작합니다."], "food": ["입장 직전입니다. 오늘은 임시 휴무로 전환되었습니다.", "예약은 정상입니다. 다만 식당이 존재하지 않습니다."], "report": ["보고서를 만들기 위해 필수 입력 항목 3개가 추가되었습니다.", "자동 입력 완료! 모든 항목에 확인 필요라고 입력했습니다."], "gift": ["축하합니다! 1등에 당첨되었습니다. 상품 재고는 0개입니다.", "재고 확인 중입니다. 곧 추가될 예정이라는 안내가 추가됐습니다."], "rest": ["휴가 신청 완료! 휴가 기간에 의무 교육이 배정됐습니다.", "승인 상태: 승인 직전. 결재자는 휴가 중입니다."], "update2": ["알림 권한이 승인되었습니다. 이제 알림 권한 승인 알림 권한이 필요합니다.", "나중에 선택 완료. 다음 화면으로 넘어가기 위해 지금 허용하세요."], "password2": ["정답입니다! 안전하지 않으므로 다른 질문으로 변경했습니다.", "질문이 변경되었습니다. 새 질문: 방금 전 질문은 무엇이었나요?"], "tax": ["정산 완료! 수수료 정산을 위한 정산 수수료가 추가되었습니다.", "오류 수정 완료. 수정 수수료가 오류 항목으로 추가되었습니다."], "robot": ["청소 완료. 먼지를 방 반대편으로 성공적으로 이동했습니다.", "도킹 위치가 변경되었습니다. 로봇이 충전기를 찾고 있습니다."], "mail": ["전송 성공! 전송 확인을 위해 메일을 회수했습니다.", "보낸 편지함이 비어 있습니다. 임시보관함도 비어 있습니다."], "camera": ["업로드 성공! 원본 보호를 위해 미리보기는 1픽셀로 축소했습니다.", "원본 유지 설정을 켜려면 원본을 다시 업로드하세요."], "playlist": ["다음 곡 재생: 지금 듣던 곡의 처음부터 재생합니다.", "셔플 완료! 같은 곡이 랜덤하게 선택됐습니다."], "shopping": ["쿠폰 적용 실패! 적용 전 금액이 할인 후 금액보다 낮습니다.", "장바구니 정리 완료! 쿠폰을 쓰려면 상품을 담아주세요."], "passport": ["QR이 표시되었습니다! 표시된 순간 만료되었습니다.", "재발급 완료. 보안을 위해 사용 가능한 QR 수를 0개로 설정했습니다."], "number": ["고객님 번호가 곧 호출됩니다. 방금 다음 번호를 호출했습니다.", "직원 호출 접수: 직원에게 직원 호출 요청 승인이 필요합니다."], "timer2": ["1분 조리 시작! 조리 시작 전 예열 5분이 필요합니다.", "빠른 조리를 선택하셔서 빠른 조리 기능 초기화 시간이 추가됩니다."], "autopay": ["해지 신청 접수 완료! 다음 달 자동 갱신이 예약되었습니다.", "현재 상태: 해지 신청 완료 예정 상태 예정."], "form": ["제출 직전! 누락 서류 1개가 방금 추가되었습니다.", "서류 확인 완료: 양식 버전이 변경되어 다시 작성해야 합니다."], "call": ["연결되었습니다! 연결된 상대가 고객센터로 연결해 드리겠습니다.", "통화 종료가 접수되었습니다. 통화 종료 상담원이 연결됩니다."], "queue3": ["대기 0분! 놀이기구가 정기 점검에 들어갑니다.", "예상 대기시간: 0분 이후 120분."], "language": ["한국어가 적용됐습니다. 버튼 이름은 번역 진행 중입니다.", "초기화 완료! 사용 언어가 자동으로 알 수 없음으로 설정됐습니다."], "clean": ["세탁 완료! 위생을 위해 추가 헹굼을 시작합니다.", "문 잠금 해제 대기. 내부 회전이 멈춘 뒤 잠금이 해제될 예정입니다."], "parking2": ["차량 위치를 찾았습니다. 지금 계신 층이 아닌 층으로 표시합니다.", "층 선택 완료! 차량은 다른 구역으로 이동한 것으로 표시됩니다."], "fitness": ["운동 완료! 오늘 목표를 달성했으므로 목표를 2배로 올렸습니다.", "목표 하향을 원하시면 목표 상향 챌린지를 완료하세요."], "auction": ["입찰 성공! 0.01초 뒤 새로운 최소 입찰가가 적용됐습니다.", "취소 처리 중입니다. 취소 가능한 경매 시간은 종료되었습니다."], "keyboard2": ["클릭 1회 감지: 더블클릭으로 처리했습니다.", "감도 최적화 완료! 클릭을 더 민감하게 무시합니다."], "delivery3": ["리뷰 작성 완료. 사진 5장과 동영상 3개가 추가로 필요합니다.", "보상 지급 직전! 최초 주문 영수증을 제출해주세요."], "ticket2": ["입장 가능! 입장하기를 누르는 순간 입장 시간 종료.", "복구 요청을 보냈습니다. 복구 접수 확인 대기열에 입장합니다."], "storage": ["휴지통 정리 완료! 안전 복구 사본 폴더 12개를 만들었습니다.", "용량 확인: 삭제된 파일의 복구용 미리보기가 저장되어 있습니다."], "taxi2": ["차량이 도착했습니다. 탑승 위치가 500m 변경되었습니다.", "위치 확인 완료! 확인 중 차량이 다른 승차장으로 이동했습니다."], "cancel": ["취소 전 특별 혜택을 확인하세요. 혜택 확인 후 취소 가능합니다.", "혜택 포기 완료! 마지막 혜택 확인 화면으로 돌아갑니다."], "game": ["저장 완료! 이전 데이터를 보호하려고 저장 슬롯을 초기화했습니다.", "불러오기 완료: 저장 슬롯을 선택하는 화면으로 돌아갑니다."], "select": ["전체 99개 중 98개가 선택됐습니다. 마지막 1개는 유료 선택입니다.", "누락 항목을 선택했습니다. 대신 기존 항목 하나가 선택 해제됐습니다."], "exit": ["나가기 전에 1분짜리 만족도 설문을 완료하세요.", "강제 종료하려면 강제 종료 동의를 위한 강제 종료가 필요합니다."], "boss": ["100개 중 99개 완료! 남은 1개는 시작 화면에 있습니다.", "축하합니다! GAG LAB이 새로운 문제 100개를 계획하고 있습니다. "]};
Object.entries(chaosMessages).forEach(([id,lines])=>{let clicks=0,errors=0;const state=$(id+"-state"),msg=$(id+"-msg"),bar=$(id+"-progress");["a","b"].forEach((key,mode)=>{$(id+"-"+key).addEventListener("click",()=>{clicks++;errors+=mode===0?2:3;const stage=clicks%6;state.textContent=stage===0?"99% 완료 · 다시 시작 필요":`문제 ${errors}개 · 시도 ${clicks}회 · 해결 0개`;bar.style.width=(stage===0?99:Math.min(95,clicks*11+3))+"%";msg.textContent=stage===0?"마지막 단계입니다! 버튼을 한 번 더 누르면 처음부터 시작됩니다.":stage===4?"확인했습니다. 확인 사실을 확인하려면 다시 확인하세요. ":lines[mode];});});});

// V7.0: 100 independent irritation states. Supplements the original 100 playable gags.
// No payments, notifications or outgoing network requests are made.
(function initFrustrationEngine(){
 const fallbackStages=[
   '안내에 따라 눌렀더니 안내가 틀렸습니다.',
   '문제를 해결하려던 기록을 문제로 등록했습니다.',
   '고객님께서 열심히 누른 만큼 해결 예정 시각이 미뤄졌습니다.',
   '진행률은 올라갔지만 실제 해결률은 그대로입니다.',
   '최종 확인입니다. 최종 확인의 최종 확인이 필요합니다.',
   '여기서 포기하면 지금까지의 짜증이 아깝습니다.',
   '축하합니다! 오류가 오류를 성공적으로 생성했습니다.',
   '시스템이 귀하의 인내심을 무제한 자원으로 판단했습니다.'
 ];
 const specific={
  ac:['냉방 성공! 외부 온도를 실내로 가져왔습니다.','희망 온도 설정 완료. 희망만 설정됐습니다.','전원 종료 중... 전기요금은 계속 계산됩니다.'],
  ld:['현재 99%의 99%를 로딩하는 중입니다.','확인 버튼의 위치를 확인할 수 없습니다.','로딩 완료를 위한 로딩을 시작합니다.'],
  lf:['선택한 층에 도착하는 대신 해당 층을 구경시켜 드립니다.','문 열림 요청을 닫힘 요청으로 번역했습니다.','승객이 급한 것으로 판단해 모든 층에 정차합니다.'],
  dl:['빠른 배달 요청을 우회 배달로 접수했습니다.','고객님의 재촉 덕분에 조리 순서가 뒤로 밀렸습니다.','배달 완료 예정: 어제 또는 내일.'],
  su:['모든 조건을 충족하셨습니다. 새로운 조건을 만들겠습니다.','가입 완료 직전! 약관이 방금 37페이지 추가됐습니다.','아이디는 사용 가능하지만 등록하면 불가능합니다.'],
  wt:['새로고침 완료. 어제 날씨를 최신 정보로 제공합니다.','비가 오면 맑음으로, 맑으면 비로 안내합니다.','우산은 필요 없지만 안 가져오면 비가 옵니다.'],
  cb:['상담사 연결을 위해 챗봇 상담사에게 연결했습니다.','답변이 도움이 됐나요? 아니요는 예로 접수합니다.','고객님의 불만이 정상적으로 무시되었습니다.'],
  sv:['설문 종료 설문을 시작합니다.','아니요를 선택하셨군요. 예로 저장했습니다.','마지막 문항 뒤에 마지막 문항이 추가됐습니다.'],
  sb:['열차가 1분 남았습니다. 1분은 9분입니다.','뛰어오시느라 수고했습니다. 열차는 반대편입니다.','도착 정보가 출발 정보로 변경됐습니다.'],
  pk:['결제 중 요금이 다시 인상되었습니다.','출차 요청이 주차 연장 신청으로 접수됐습니다.','무료 1분은 입차 전 1분에 적용됩니다.'],
  tx:['기사님이 근처에 도착했습니다. 근처는 다른 도시입니다.','배차가 취소되며 취소 방지 수수료가 발생합니다.','도착 예정 시각을 믿으신 고객님 책임입니다.'],
  mt:['점검 종료를 위한 사전 점검이 시작됩니다.','연장 시간 계산 중입니다. 현재 추가 2시간입니다.','서버는 정상입니다. 단, 서비스는 작동하지 않습니다.'],
  vm:['상품 배출 성공! 상품은 자판기 내부에 안전하게 보관합니다.','잔돈이 반환되지 않아 잔돈 반환 서비스에 문의했습니다.','재고는 있지만 실제 음료는 없습니다.'],
  wf:['비밀번호가 맞아서 보안을 위해 거절했습니다.','연결 완료! 인터넷 접속은 지원되지 않습니다.','공유기 재부팅 후 이름이 바뀌어 다시 찾으세요.'],
  al:['알람 해제 시 알람 해제 알람이 생성됩니다.','늦잠 방지로 새벽 3시 알람을 추천했습니다.','알람을 모두 끄면 전체 알람이 다시 켜집니다.'],
  bt:['충전 100%를 기념해 충전량을 초기화합니다.','케이블은 연결되어 있지만 충전 의지는 없습니다.','절전 모드가 배터리를 추가 사용합니다.'],
  boss:['최종 보스를 물리쳤습니다. 최종 보스의 상사가 등장합니다.','엔딩 크레딧을 보려면 1번부터 다시 시작하세요.','100개의 문제를 해결한 것으로 표시했습니다. 해결된 문제는 0개입니다.']
 };
 const topicTail=[
   '완료 버튼에 손대신 순간 새로운 확인 단계가 생겼습니다.',
   '고객님의 선택을 시스템이 임의로 반대로 해석했습니다.',
   '방금 요청하신 기능을 실행한 척했습니다.',
   '재시도할수록 승인 조건이 한 가지씩 늘어납니다.',
   '성공하셨습니다. 성공 기록만 삭제했습니다.'
 ];
 SECS.forEach(([id,label],index)=>{
   const section=$('s-'+id),panel=section?.querySelector('.panel');
   if(!section||!panel)return;
   const intro=section.querySelector('.intro')?.textContent?.trim()||label;
   const widget=document.createElement('div');widget.className='annoy-engine';
   widget.setAttribute('aria-label','킹받음 누적 기록');
   widget.innerHTML='<div class="annoy-head"><span>실험 일지</span><span class="annoy-level">0회</span></div><div class="annoy-track"><i></i></div><div class="annoy-latest" aria-live="polite">단추를 누르면 여기에 적힙니다.</div><div class="annoy-log"></div>';
   panel.appendChild(widget);
   let clicks=0,penalty=0;
   const history=[];
   const controls=[...section.querySelectorAll('button')];
   controls.forEach((button,buttonIndex)=>{
     button.addEventListener('click',()=>{
       clicks++;window.gagHit&&window.gagHit(id,penalty);
       penalty+=buttonIndex%2===0?7:11;
       const word=button.textContent.trim().slice(0,24)||'버튼';
       const choices=specific[id]||[];
       let response;
       if(choices.length){response=choices[(clicks-1)%choices.length];}
       else {
         const seed=(index*7+clicks*3+buttonIndex)%fallbackStages.length;
         const tail=topicTail[(index+clicks+buttonIndex)%topicTail.length];
         response=clicks%3===0?`${intro} → ${fallbackStages[seed]}`:`‘${word}’ 처리 결과: ${tail} (${intro})`;
       }
       if(clicks%7===0)response=`100% 달성! ${label} 체험을 처음부터 다시 검사합니다. 성공률 0%.`;
       else if(clicks%5===0)response=`${label} 긴급 수정 완료! 수정 중 발견된 새로운 문제 ${clicks*2+index}개. ${response}`;
       else if(clicks%4===0)response=`잠깐! 최종 확인의 최종 확인 단계입니다. ${response}`;
       widget.querySelector('.annoy-level').textContent=`${clicks}회`;
       widget.querySelector('.annoy-track i').style.width=`${clicks%7===0?4:Math.min(98,10+(clicks%7)*14)}%`;
       widget.querySelector('.annoy-latest').textContent=response;
       history.unshift(`${clicks}회 · ${word}`);if(history.length>3)history.pop();
       const log=widget.querySelector('.annoy-log');log.replaceChildren();
       for(const item of history){const chip=document.createElement('span');chip.textContent=item;log.appendChild(chip);}
       widget.classList.remove('shake');void widget.offsetWidth;widget.classList.add('shake');
       // For existing progress-based gags, occasionally reverse visible progress.
       // The original game-specific event handlers remain intact.
       if(clicks%7===0){
         section.querySelectorAll('.panel > .bar > .fill').forEach(fill=>{fill.style.width='1%'});
       }
     });
   });
 });
})();

// iOS Safari / KakaoTalk WebView: 이중 탭 및 핀치 확대 방지.
// 화면 스크롤·버튼 탭·입력은 유지합니다. 브라우저 접근성 확대는 제어할 수 없습니다.
(function preventAccidentalZoom(){
  document.addEventListener('gesturestart', e => e.preventDefault(), {passive:false});
  document.addEventListener('gesturechange', e => e.preventDefault(), {passive:false});
  document.addEventListener('gestureend', e => e.preventDefault(), {passive:false});
  document.addEventListener('touchmove', e => {
    if (e.touches && e.touches.length > 1 && e.cancelable) e.preventDefault();
  }, {passive:false});
  let lastTap = 0;
  document.addEventListener('touchend', e => {
    if (e.changedTouches.length !== 1 || e.touches.length) return;
    const target = e.target;
    if (target.closest && target.closest('button, a, [data-i], svg, canvas, input, textarea, select, [contenteditable="true"]')) {lastTap=0;return;}
    const now=Date.now();
    if(now-lastTap < 300 && e.cancelable) e.preventDefault();
    lastTap=now;
  }, {passive:false});
  document.addEventListener('dblclick', e => {
    if (!e.target.closest || !e.target.closest('input,textarea,select,[contenteditable="true"]')) e.preventDefault();
  });
})();

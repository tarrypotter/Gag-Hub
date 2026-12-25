/* GAG LAB · 2026 refit: progress, favorites, random, share, keyboard, PWA */
(function () {
  'use strict';
  var KEY = 'gaglab.v2';
  var store = { visited: [], fav: [] };
  try { var raw = localStorage.getItem(KEY); if (raw) store = Object.assign(store, JSON.parse(raw)); } catch (e) {}
  if (!Array.isArray(store.visited)) store.visited = [];
  if (!Array.isArray(store.fav)) store.fav = [];
  function persist() { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} }
  function labelOf(id) {
    var row = SECS.filter(function (s) { return s[0] === id; })[0];
    return row ? row[1] : id;
  }
  function indexOf(id) { return SECS.findIndex(function (s) { return s[0] === id; }); }

  var toastEl = document.createElement('div');
  toastEl.className = 'ux-toast';
  document.body.appendChild(toastEl);
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2200);
  }

  /* ---------- progress ---------- */
  function progressHTML() {
    var done = store.visited.length, total = SECS.length;
    return '<div class="hero-progress"><div class="bar"><i style="width:' + (done / total * 100).toFixed(1) + '%"></i></div>' +
      '<div class="meta"><span><b>' + done + '</b> / ' + total + ' 체험</span><em>' + (done === total ? '전부 정상적으로 고장냈습니다 🏆' : '오늘의 킹받음 충전 ' + Math.max(1, total - done) + '개 남음') + '</em></div>' +
      '<button type="button" class="hero-cta" data-ux-random>🎲 안 해본 개그 랜덤으로 <span aria-hidden="true">→</span></button></div>';
  }
  function paintProgress() {
    var hero = document.querySelector('.hero');
    if (!hero) return;
    var old = hero.querySelector('.hero-progress');
    if (old) old.outerHTML = progressHTML();
    else {
      var lead = hero.firstElementChild;
      if (lead) lead.insertAdjacentHTML('beforeend', progressHTML());
    }
  }

  /* ---------- favorites + visited ---------- */
  function paintTiles() {
    SECS.forEach(function (s) {
      var b = document.getElementById('m-' + s[0]);
      if (!b) return;
      b.classList.toggle('done', store.visited.indexOf(s[0]) >= 0);
      b.classList.toggle('fav', store.fav.indexOf(s[0]) >= 0);
    });
    var taFav = document.querySelector('[data-ux-fav] .n');
    if (taFav) taFav.textContent = store.fav.length;
  }
  function paintStar() {
    var id = window.activeGag;
    var star = document.querySelector('.icon-star');
    if (!star || !id) return;
    var on = store.fav.indexOf(id) >= 0;
    star.classList.toggle('on', on);
    star.textContent = on ? '★' : '☆';
    star.setAttribute('aria-pressed', on ? 'true' : 'false');
    star.setAttribute('aria-label', on ? '찜 해제' : '찜하기');
  }
  function toggleFav(id) {
    if (!id) return;
    var i = store.fav.indexOf(id);
    if (i >= 0) { store.fav.splice(i, 1); toast('찜 목록에서 뺐어요'); }
    else { store.fav.push(id); toast('찜! 나중에 다시 킹받으러 오세요 ★'); }
    persist(); paintTiles(); paintStar();
  }

  /* ---------- overlay ---------- */
  var overlay = document.createElement('div');
  overlay.className = 'ux-overlay';
  overlay.innerHTML = '<div class="ux-modal" role="dialog" aria-modal="true" aria-label="찜한 개그">' +
    '<div class="ux-head"><div><h2>★ 찜한 개그</h2><p class="sub">다시 킹받고 싶은 개그</p></div><button class="ux-close" aria-label="닫기">✕</button></div>' +
    '<div class="ux-list" id="ux-favlist"></div></div>';
  document.body.appendChild(overlay);
  function paintFavList() {
    var list = document.getElementById('ux-favlist');
    if (!list) return;
    if (!store.fav.length) {
      list.innerHTML = '<div class="empty" style="padding:26px 4px;text-align:center;color:#9aa8c4;font-size:13px;line-height:1.7">아직 찜한 개그가 없어요.<br>별표를 누르면 여기에 쌓입니다.</div>';
      return;
    }
    list.innerHTML = store.fav.map(function (id) {
      var i = indexOf(id);
      return '<div class="ux-row" data-open="' + id + '"><span class="ic">' + (labelOf(id).split(' ')[0]) + '</span>' +
        '<span>' + labelOf(id).split(' ').slice(1).join(' ') + '</span><span class="no">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<button class="star" data-unfav="' + id + '" aria-label="찜 해제">★</button></div>';
    }).join('');
  }
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay || e.target.closest('.ux-close')) { overlay.classList.remove('on'); return; }
    var un = e.target.closest('[data-unfav]');
    if (un) { toggleFav(un.getAttribute('data-unfav')); paintFavList(); return; }
    var row = e.target.closest('[data-open]');
    if (row) { overlay.classList.remove('on'); show(row.getAttribute('data-open')); }
  });

  /* ---------- actions ---------- */
  function randomGag() {
    var pool = SECS.map(function (s) { return s[0]; }).filter(function (id) { return store.visited.indexOf(id) < 0; });
    if (!pool.length) pool = SECS.map(function (s) { return s[0]; });
    var pick = pool[Math.floor(Math.random() * pool.length)];
    show(pick);
    toast('🎲 ' + labelOf(pick) + ' — 정상적으로 고장난 상태입니다');
  }
  function shareGag() {
    var id = window.activeGag || 'ac';
    var url = location.origin + location.pathname + '#g=' + id;
    var text = labelOf(id) + ' · 킹받는 연구소 GAG LAB';
    if (navigator.share) {
      navigator.share({ title: '킹받는 연구소', text: text, url: url }).catch(function () {});
      return;
    }
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () { toast('링크를 복사했어요. 이 개그만 공유됩니다.'); },
        function () { toast(url); });
    } else toast(url);
  }

  /* ---------- top bar ---------- */
  function buildTop() {
    var bar = document.querySelector('.topbar');
    if (!bar || bar.dataset.ux) return;
    bar.dataset.ux = '1';
    var tag = bar.querySelector('.tag');
    var actions = document.createElement('div');
    actions.className = 'top-actions';
    actions.innerHTML =
      '<button type="button" class="ta" data-ux-random aria-label="랜덤 개그">🎲<span class="lbl">랜덤</span></button>' +
      '<button type="button" class="ta" data-ux-fav aria-label="찜한 개그">★<span class="n">0</span></button>' +
      '<button type="button" class="ta" data-ux-share aria-label="공유">🔗<span class="lbl">공유</span></button>';
    if (tag && tag.parentNode === bar) tag.insertAdjacentElement('afterend', actions);
    else bar.appendChild(actions);
    actions.addEventListener('click', function (e) {
      if (e.target.closest('[data-ux-fav]')) { paintFavList(); overlay.classList.add('on'); }
      else if (e.target.closest('[data-ux-share]')) shareGag();
    });
  }

  function buildStar() {
    var top = document.querySelector('.workspace-top');
    if (!top || top.querySelector('.icon-star')) return;
    var actions = document.createElement('div');
    actions.className = 'ws-actions';
    actions.innerHTML = '<button type="button" class="icon-star" aria-label="찜하기" aria-pressed="false">☆</button>';
    var hint = top.querySelector('.hint');
    if (hint && hint.parentNode === top) hint.insertAdjacentElement('afterend', actions);
    else top.appendChild(actions);
    actions.addEventListener('click', function () { toggleFav(window.activeGag); });
  }

  /* ---------- show wrapper ---------- */
  var origShow = window.show;
  var booting = true;
  window.show = function (id) {
    origShow(id);
    if (!booting && store.visited.indexOf(id) < 0) { store.visited.push(id); persist(); }
    try { history.replaceState(history.state, '', '#g=' + id); } catch (e) {}
    paintProgress(); paintTiles(); paintStar();
  };

  /* ---------- keyboard ---------- */
  document.addEventListener('keydown', function (e) {
    if (e.target.closest('input,textarea,select')) return;
    var cur = indexOf(window.activeGag || 'ac');
    if (e.key === 'ArrowRight') { e.preventDefault(); show(SECS[(cur + 1) % SECS.length][0]); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); show(SECS[(cur - 1 + SECS.length) % SECS.length][0]); }
    else if (e.key.toLowerCase() === 'r') randomGag();
    else if (e.key.toLowerCase() === 'f') toggleFav(window.activeGag);
  });

  /* ---------- PWA ---------- */
  function pwa() {
    var chip = document.createElement('div');
    chip.className = 'ux-chip';
    chip.innerHTML = '<span>오프라인 · 저장된 개그는 그대로 열립니다</span>';
    document.body.appendChild(chip);
    function net() { chip.classList.toggle('offline', !navigator.onLine); chip.classList.toggle('on', !navigator.onLine); }
    window.addEventListener('online', net); window.addEventListener('offline', net); net();

    if ('serviceWorker' in navigator) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('./sw.js').then(function (reg) {
          function watch(w) {
            w.addEventListener('statechange', function () {
              if (w.state === 'installed' && navigator.serviceWorker.controller) toast('새 버전이 준비됐어요. 새로고침하면 적용됩니다.');
            });
          }
          if (reg.installing) watch(reg.installing);
          reg.addEventListener('updatefound', function () { if (reg.installing) watch(reg.installing); });
        }).catch(function () {});
      });
    }
    var deferred = null, btn = null;
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault(); deferred = e;
      if (btn) return;
      btn = document.createElement('button');
      btn.className = 'ux-install';
      btn.innerHTML = '⬇ 앱으로 설치';
      btn.addEventListener('click', function () {
        if (!deferred) return;
        deferred.prompt();
        deferred.userChoice.finally(function () { deferred = null; if (btn) { btn.remove(); btn = null; } });
      });
      document.body.appendChild(btn);
    });
    window.addEventListener('appinstalled', function () { if (btn) { btn.remove(); btn = null; } });
  }

  /* ---------- 뒤로 가기 ---------- */
  /* 휴대폰 뒤로 가기: 열린 창 → 이전 화면 → 앱 밖 순서로 물러난다.
     depth()는 지금 몇 겹 들어와 있는지, closeTop()은 맨 위 한 겹을 닫는 함수.
     settled()는 겹을 줄인 뒤 주소(#…)를 지금 화면에 맞출 때만 쓴다.
     포트폴리오 같은 다른 화면 안에 끼워 열렸을 때는 바깥 쪽 뒤로 가기에 맡긴다. */
  function backNav(depth, closeTop, settled){
    if(window.top!==window) return function(){};
    function lv(s){ return (s&&s.bn)|0; }
    var n=lv(history.state), wait=0;
    function sync(){
      if(wait) return;
      var d=depth();
      if(d>n){ while(n<d) history.pushState({bn:++n},''); }
      else if(d<n){
        var k=n-d; n=d;
        wait=setTimeout(function(){ wait=0; sync(); },700);
        history.go(-k);
      }
    }
    window.addEventListener('popstate',function(e){
      n=lv(e.state);
      if(wait){ clearTimeout(wait); wait=0; if(settled) settled(); sync(); return; }
      var g=0;
      while(depth()>n && g++<8) closeTop();
      sync();
    });
    function later(){ setTimeout(sync,0); setTimeout(sync,90); }
    ['click','keyup','change','submit'].forEach(function(t){ document.addEventListener(t,later,true); });
    later();
    return sync;
  }
  function bindBack() {
    var all = document.getElementById('all-overlay');
    backNav(function () { return (all.hidden ? 0 : 1) + (overlay.classList.contains('on') ? 1 : 0); }, function () {
      if (!all.hidden) document.getElementById('all-close').click(); else overlay.classList.remove('on');
    }, function () { try { history.replaceState(history.state, '', '#g=' + window.activeGag); } catch (e) {} });
  }

  /* ---------- boot ---------- */
  function init() {
    buildTop(); buildStar(); paintProgress(); paintTiles(); paintStar();
    var hash = (location.hash.match(/#g=([a-z0-9]+)/i) || [])[1];
    // keep the first paint at the top: skip the app's auto scroll into the workspace
    var nativeScroll = Element.prototype.scrollIntoView;
    var firstPaint = true;
    Element.prototype.scrollIntoView = function () { if (!firstPaint) return nativeScroll.apply(this, arguments); };
    if (hash && document.getElementById('s-' + hash)) show(hash);
    else if (window.activeGag) show(window.activeGag);
    firstPaint = false;
    Element.prototype.scrollIntoView = nativeScroll;
    booting = false;
    bindBack();
    if (!hash) {
      window.scrollTo(0, 0);
      requestAnimationFrame(function () { window.scrollTo(0, 0); });
      setTimeout(function () { window.scrollTo(0, 0); }, 260);
    }
    pwa();
    document.addEventListener('click', function (e) {
      if (e.target.closest('[data-ux-random]')) randomGag();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

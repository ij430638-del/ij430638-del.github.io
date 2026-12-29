/* =========================================================================
   PICK — 제휴 추천 링크 페이지 렌더러
   data/picks.js 의 내용을 읽어 카테고리 섹션·상품 카드·동네 가게 배너를 그립니다.
   ========================================================================= */
(function () {
  'use strict';

  var DATA = window.PICK_DATA;
  if (!DATA || !Array.isArray(DATA.categories)) { return; }

  var ICON = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7.2V12l3.2 2"/></svg>',
    store: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.2V19h16v-8.8"/><path d="M3 10.2 4.7 5h14.6L21 10.2"/><path d="M9.2 19v-4.6h5.6V19"/></svg>',
    upRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M9 7h8v8"/></svg>'
  };

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) { n.className = cls; }
    if (text != null) { n.textContent = text; }
    return n;
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function catClass(id) { return 'cat-' + id; }
  function dateLabel(s) {
    // "2026-12-30" -> "2026.12.30"
    return String(s || '').replace(/-/g, '.');
  }

  var sectionsEl = document.getElementById('sections');
  var chipsEl = document.getElementById('chips');
  var heroMeta = document.getElementById('heroMeta');
  var footDate = document.getElementById('footDate');
  var toast = document.getElementById('toast');

  var totalPicks = 0;
  var firstCategoryId = null;

  /* ------------------------------------------------------------ rendering */
  DATA.categories.forEach(function (cat, ci) {
    var sec = el('section', 'section ' + catClass(cat.id));
    sec.id = cat.id;
    sec.setAttribute('aria-labelledby', 'sec-' + cat.id);

    /* head */
    var head = el('header', 'sec-head');
    var top = el('div', 'sec-top');
    top.appendChild(el('span', 'sec-no', pad2(ci + 1)));
    top.appendChild(el('span', 'sec-kicker', cat.en || cat.id.toUpperCase()));
    if (cat.main) { top.appendChild(el('span', 'sec-main', 'MAIN')); }
    head.appendChild(top);

    var title = el('h2', 'sec-title', cat.name);
    title.id = 'sec-' + cat.id;
    head.appendChild(title);

    if (cat.desc) { head.appendChild(el('p', 'sec-desc', cat.desc)); }

    if (Array.isArray(cat.channels) && cat.channels.length) {
      var chs = el('div', 'sec-channels');
      cat.channels.forEach(function (ch) {
        var pill = el('span', 'ch-pill');
        pill.appendChild(el('span', 'ch-dot'));
        pill.appendChild(document.createTextNode(ch));
        chs.appendChild(pill);
      });
      if (cat.rateNote) { chs.appendChild(el('span', 'ch-rate', cat.rateNote)); }
      head.appendChild(chs);
    }
    sec.appendChild(head);

    /* local partner section */
    if (cat.type === 'local') {
      renderLocal(sec, cat);
      sectionsEl.appendChild(sec);
      return;
    }

    /* cards */
    var items = Array.isArray(cat.items) ? cat.items : [];
    var grid = el('div', 'cards');
    items.forEach(function (it, ii) {
      var card = el('article', 'card' + (it.slot ? ' is-slot' : ''));
      card.style.setProperty('--i', String(Math.min(ii + ci * 2, 10)));

      var ctop = el('div', 'card-top');
      ctop.appendChild(el('span', 'num', pad2(ii + 1)));
      ctop.appendChild(el('span', 'store', it.store || cat.store || '제휴 예정'));
      card.appendChild(ctop);

      if (it.image) {
        var media = el('div', 'card-media');
        var pic = document.createElement('img');
        pic.src = it.image;
        pic.alt = it.name || '';
        pic.loading = 'lazy';
        pic.decoding = 'async';
        pic.width = 132;
        pic.height = 132;
        media.appendChild(pic);
        card.appendChild(media);
      }

      var h3 = el('h3', 'card-title', it.name);
      h3.id = 'pick-' + cat.id + '-' + ii;
      card.setAttribute('aria-labelledby', h3.id);
      card.appendChild(h3);

      if (it.desc) { card.appendChild(el('p', 'card-desc', it.desc)); }
      if (it.tag) { card.appendChild(el('p', 'card-tag', it.tag)); }

      var cta = el('div', 'card-cta');
      if (it.url) {
        var a = el('a', 'btn live');
        a.href = it.url;
        a.target = '_blank';
        a.rel = 'sponsored nofollow noopener';
        a.appendChild(document.createTextNode(it.cta || '최저가 확인하기'));
        a.insertAdjacentHTML('beforeend', ICON.arrow);
        cta.appendChild(a);
      } else {
        var soon = el('span', 'btn soon');
        soon.insertAdjacentHTML('beforeend', ICON.clock);
        soon.appendChild(document.createTextNode(it.cta || '링크 준비 중 · 오픈 예정'));
        cta.appendChild(soon);
      }
      card.appendChild(cta);
      grid.appendChild(card);
      totalPicks += 1;
    });
    sec.appendChild(grid);
    sectionsEl.appendChild(sec);

    if (!firstCategoryId) { firstCategoryId = cat.id; }
  });

  /* ---------------------------------------------------- local / partners */
  function renderLocal(sec, cat) {
    var list = el('div', 'partners');
    var partners = Array.isArray(cat.partners) ? cat.partners : [];

    if (partners.length) {
      partners.forEach(function (p) {
        var card;
        if (p.url) {
          card = el('a', 'partner');
          card.href = p.url;
          card.target = '_blank';
          card.rel = 'noopener';
        } else {
          card = el('div', 'partner');
        }
        card.appendChild(el('span', 'partner-badge', p.badge || '협업'));
        card.appendChild(el('strong', 'partner-name', p.name || ''));
        if (p.tag) { card.appendChild(el('span', 'partner-tag', p.tag)); }
        if (p.desc) { card.appendChild(el('span', 'partner-desc', p.desc)); }
        if (p.url) { card.appendChild(el('span', 'partner-go', '자세히 보기 →')); }
        list.appendChild(card);
      });
    } else {
      var slots = typeof cat.slots === 'number' ? cat.slots : 2;
      for (var i = 0; i < slots; i++) {
        var slot = el('div', 'partner-slot');
        slot.insertAdjacentHTML('beforeend', ICON.store);
        var tx = el('div', 'slot-txt');
        tx.appendChild(el('strong', '', '협업 배너 자리 ' + (i + 1)));
        tx.appendChild(el('span', '', '동네 가게가 소개될 자리예요 · 준비 중'));
        slot.appendChild(tx);
        list.appendChild(slot);
      }
    }
    sec.appendChild(list);

    var contact = DATA.contact || {};
    if (contact.email) {
      var box = el('div', 'inquiry-card');
      var txt = el('div', 'inquiry-txt');
      txt.appendChild(el('p', 'inquiry-kicker', 'FOR LOCAL SHOPS'));
      txt.appendChild(el('h3', 'inquiry-title', '우리 가게도 소개하고 싶다면?'));
      txt.appendChild(el('p', 'inquiry-desc', '용인 처인구·양지읍 등 동네 가게의 협업·입점 문의는 메일로 편하게 보내주세요.'));
      box.appendChild(txt);

      var mail = el('a', 'inquiry-btn');
      mail.href = 'mailto:' + contact.email + '?subject=' + encodeURIComponent(contact.subject || '[PICK] 협업·입점 문의');
      mail.appendChild(document.createTextNode(contact.label || '협업·입점 문의'));
      mail.insertAdjacentHTML('beforeend', ICON.upRight);
      box.appendChild(mail);
      sec.appendChild(box);
    }
  }

  /* ------------------------------------------------------------- chips nav */
  DATA.categories.forEach(function (cat) {
    var a = el('a', 'chip ' + catClass(cat.id));
    a.href = '#' + cat.id;
    a.dataset.target = cat.id;
    a.appendChild(el('span', 'swatch'));
    a.appendChild(document.createTextNode(cat.short || cat.name));
    var count = Array.isArray(cat.items) ? cat.items.length : 0;
    if (count > 0) { a.appendChild(el('span', 'n', String(count))); }
    chipsEl.appendChild(a);
  });

  var chips = Array.prototype.slice.call(chipsEl.querySelectorAll('.chip'));
  var secEls = DATA.categories.map(function (c) { return document.getElementById(c.id); }).filter(Boolean);

  function setActive(id) {
    chips.forEach(function (ch) {
      var on = ch.dataset.target === id;
      ch.classList.toggle('is-active', on);
      if (on) { ch.setAttribute('aria-current', 'true'); } else { ch.removeAttribute('aria-current'); }
    });
  }
  chips.forEach(function (ch) {
    ch.addEventListener('click', function () { setActive(ch.dataset.target); });
  });

  if ('IntersectionObserver' in window && secEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { setActive(e.target.id); }
      });
    }, { rootMargin: '-42% 0px -52% 0px', threshold: 0 });
    secEls.forEach(function (s) { io.observe(s); });
  }
  if (firstCategoryId) { setActive(firstCategoryId); }

  /* 페이지 맨 끝까지 내려오면 마지막 카테고리를 활성화 */
  var lastId = secEls.length ? secEls[secEls.length - 1].id : null;
  var bottomTicking = false;
  function checkBottom() {
    bottomTicking = false;
    if (!lastId) { return; }
    var doc = document.documentElement;
    if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) { setActive(lastId); }
  }
  window.addEventListener('scroll', function () {
    if (!bottomTicking) { bottomTicking = true; window.requestAnimationFrame(checkBottom); }
  }, { passive: true });
  checkBottom();

  /* ------------------------------------------------------------ hero meta */
  if (heroMeta) {
    var li1 = el('li', 'is-point', '총 ' + totalPicks + '개 픽');
    var li2 = el('li', '', dateLabel(DATA.updatedAt) + ' 업데이트');
    var li3 = el('li', '', '제휴 링크 순차 오픈');
    heroMeta.appendChild(li1);
    heroMeta.appendChild(li2);
    heroMeta.appendChild(li3);
  }
  if (footDate) { footDate.textContent = dateLabel(DATA.updatedAt); }

  /* ---------------------------------------------------------------- share */
  var shareBtn = document.getElementById('shareBtn');
  var toastTimer = null;
  function showToast(msg) {
    if (!toast) { return; }
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        resolve();
      } catch (err) { reject(err); }
    });
  }
  if (shareBtn) {
    shareBtn.addEventListener('click', function () {
      var url = location.href.split('#')[0];
      var payload = { title: document.title, text: DATA.shareText || document.title, url: url };
      if (navigator.share) {
        navigator.share(payload).catch(function () { /* 사용자가 취소한 경우 */ });
        return;
      }
      copyText(url).then(function () {
        showToast('링크를 복사했어요');
      }).catch(function () {
        showToast('주소창의 링크를 복사해 주세요');
      });
    });
  }
})();

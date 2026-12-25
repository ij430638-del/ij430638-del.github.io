/* =========================================================
   피블케어(Piblecare) 공식 스토어 — app.js
   순수 정적 JS. 외부 라이브러리 없음.
   ========================================================= */
(function () {
  'use strict';

  /* ------------------ 상수 / 상품 데이터 ------------------ */
  var FREE_SHIP_THRESHOLD = 50000;
  var SHIPPING_FEE = 3000;
  var SMS_PHONE = '01040300001';
  var STORAGE_KEY = 'piblecare_cart_v1';

  var PRODUCTS = [
    {
      num: 1,
      id: 'trunk-organizer',
      name: '퀼팅 가죽 트렁크 정리함',
      category: '차량용품',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: 'BEST',
      badgeClass: 'best',
      image: 'assets/product-1-trunk-organizer.jpg',
      short: '차 트렁크를 깔끔한 수납 공간으로 바꿔주는 퀼팅 가죽 정리함.',
      points: [
        '트렁크에 놓아 두기 좋은 박스형 수납 정리함',
        '퀼팅 가죽 패턴으로 차량 실내와 자연스럽게 어울리는 디자인',
        '손잡이가 있어 차량 정리·세차 때 들고 옮기기 편리',
        '블랙 · 브라운 / 기본형 · 대형 선택'
      ],
      keywords: ['트렁크', '정리함', '수납', '수납함', '퀼팅', '가죽', '차량용품', '트렁크정리', '정리'],
      optionGroups: [
        { label: '색상', values: ['블랙', '브라운'] },
        { label: '사이즈', values: ['기본형', '대형'] }
      ]
    },
    {
      num: 2,
      id: 'carbon-sidepocket',
      name: '카본 사이드포켓 좌우세트',
      category: '차량용품',
      price: 12900,
      original: 18000,
      discount: 28,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-2-carbon-sidepocket.jpg',
      short: '시트와 콘솔 사이 빈 공간을 수납 포켓으로 채워주는 좌우 2P 세트.',
      points: [
        '시트와 콘솔 사이 공간에 끼워 휴대폰·카드·소지품을 수납',
        '카본 패턴 마감의 블랙 디자인으로 차량 실내와 자연스럽게 어울림',
        '좌우 2개(2P) 한 세트 구성',
        '운전 중 자주 쓰는 물건을 손 닿는 곳에 정리'
      ],
      keywords: ['카본', '사이드포켓', '포켓', '수납', '콘솔', '시트', '틈새', '차량용품', '사이드'],
      optionGroups: [
        { label: '구성', values: ['카본 블랙 (좌우 2P)'] }
      ]
    },
    {
      num: 3,
      id: 'washmitt-set',
      name: '국산 극세사 워시미트·세차타월 세트',
      category: '차량용품',
      price: 27900,
      original: 35000,
      discount: 20,
      badge: '인기',
      badgeClass: 'hot',
      image: 'assets/product-3-washmitt-set.jpg',
      short: '세차 한 번에 필요한 워시미트와 세차타월을 한 세트로.',
      points: [
        '국산 극세사 소재의 부드러운 워시미트와 세차타월',
        '미트 1개 + 타월 3개 구성으로 세차·마무리 닦기에 활용',
        '차량 외관 세차와 실내 닦기에 두루 쓰기 좋은 세트'
      ],
      keywords: ['세차', '워시미트', '미트', '타월', '타올', '극세사', '세차용품', '차량용품'],
      optionGroups: [
        { label: '구성', values: ['기본 세트 (미트1+타월3)'] }
      ]
    },
    {
      num: 4,
      id: 'winter-vest',
      name: '양털안감 겨울 패딩조끼',
      category: '겨울 의류',
      price: 22900,
      original: 32000,
      discount: 28,
      badge: '시즌특가',
      badgeClass: 'season',
      image: 'assets/product-4-winter-vest.jpg',
      short: '보온성 좋은 양털 안감으로 겨울철 활동에 가벼운 패딩조끼.',
      points: [
        '도톰한 양털 안감이 목과 몸을 따뜻하게 감싸는 겨울 조끼',
        '소매 없는 조끼 타입으로 아우터 안에 레이어드하기 좋은 아이템',
        '블랙 · 네이비 · 그레이 3컬러 / M · L · XL · 2XL 사이즈',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['겨울', '조끼', '패딩조끼', '패딩', '양털', '의류', '방한', '보온'],
      optionGroups: [
        { label: '색상', values: ['블랙', '네이비', '그레이'] },
        { label: '사이즈', values: ['M', 'L', 'XL', '2XL'] }
      ],
      isClothing: true
    },
    {
      num: 5,
      id: 'car-charger-65w',
      name: 'PD 65W 듀얼 C타입 차량용 고속충전기',
      category: '자동차충전기',
      price: 14900,
      original: 22000,
      discount: 32,
      badge: '인기',
      badgeClass: 'hot',
      image: 'assets/product-5-car-charger.jpg',
      short: '차 안에서 스마트폰·태블릿까지 빠르게 충전하는 65W 듀얼 C타입 충전기.',
      points: [
        '최대 65W PD 고속충전을 지원하는 차량용 충전기',
        'USB-C 타입 포트 2개로 두 대의 기기를 동시에 충전',
        '차량 시거잭에 꽂아 사용하는 컴팩트한 사이즈',
        '블랙 · 메탈실버 2가지 색상 선택'
      ],
      keywords: ['충전기', '고속충전기', '고속충전', '차량용충전기', '자동차충전기', 'C타입', 'USB-C', 'PD', '65W', '듀얼', '시거잭', '핸드폰충전기', '차량용 충전기'],
      optionGroups: [
        { label: '색상', values: ['블랙', '메탈실버'] }
      ]
    },
    {
      num: 6,
      id: 'opening-gift-set',
      name: '고급 수건·디퓨저 개업선물 답례품 세트',
      category: '개업선물',
      price: 19900,
      original: 28000,
      discount: 29,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-6-opening-gift-set.jpg',
      short: '개업·집들이·거래처 답례품으로 손색없는 고급 수건·디퓨저 선물 세트.',
      points: [
        '고급 수건과 디퓨저를 함께 담은 개업선물·답례품 세트',
        '화이트 · 네이비 컬러 / 박스 포장 포함',
        '개업 선물, 집들이, 거래처·직원 답례품으로 활용하기 좋은 구성',
        '받는 분께 바로 전달하기 좋은 선물 포장'
      ],
      keywords: ['개업선물', '개업', '선물', '답례품', '수건', '타올', '디퓨저', '집들이', '박스', '세트', '고급수건'],
      optionGroups: [
        { label: '색상', values: ['화이트', '네이비'] },
        { label: '포장', values: ['박스 포장'] }
      ]
    }
  ];

  /* ------------------ 헬퍼 ------------------ */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  function won(n) { return Number(n).toLocaleString('ko-KR') + '원'; }
  function priceHtml(n) { return Number(n).toLocaleString('ko-KR') + '<span class="won">원</span>'; }
  function norm(s) { return String(s).toLowerCase().replace(/\s+/g, ''); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function fmtDateTime(d) {
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes());
  }
  function findProduct(id) {
    for (var i = 0; i < PRODUCTS.length; i++) { if (PRODUCTS[i].id === id) return PRODUCTS[i]; }
    return null;
  }
  function optionText(opts) {
    if (!opts) return '';
    return Object.keys(opts).map(function (k) { return opts[k]; }).join(' / ');
  }
  function cartKey(item) { return item.id + '|' + JSON.stringify(item.opts || {}); }
  function defaultOpts(p) {
    var o = {};
    p.optionGroups.forEach(function (g) { o[g.label] = g.values[0]; });
    return o;
  }
  function calcTotals(items) {
    var subtotal = items.reduce(function (s, it) { return s + it.price * it.qty; }, 0);
    var shipping = subtotal === 0 ? 0 : (subtotal >= FREE_SHIP_THRESHOLD ? 0 : SHIPPING_FEE);
    return { subtotal: subtotal, shipping: shipping, total: subtotal + shipping };
  }
  function genOrderNo(d) {
    var ymd = d.getFullYear() + pad2(d.getMonth() + 1) + pad2(d.getDate());
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var code = '';
    for (var i = 0; i < 4; i++) { code += chars.charAt(Math.floor(Math.random() * chars.length)); }
    return 'PC-' + ymd + '-' + code;
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ------------------ 상태 ------------------ */
  var activeCategory = '전체';
  var searchQuery = '';
  var cart = loadCart();
  var detailState = null; // { id, sel, qty }
  var orderState = null;  // { items, subtotal, shipping, total, orderNo, createdAt, source }

  function loadCart() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      var arr = JSON.parse(raw);
      if (!Array.isArray(arr)) return [];
      return arr.filter(function (it) { return it && findProduct(it.id) && it.qty > 0; }).map(function (it) {
        return { id: it.id, opts: it.opts || {}, qty: Math.min(99, Math.max(1, parseInt(it.qty, 10) || 1)) };
      });
    } catch (e) { return []; }
  }
  function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (e) {}
  }

  /* ------------------ DOM 참조 ------------------ */
  var grid = $('#productGrid');
  var emptyResult = $('#emptyResult');
  var listTitle = $('#listTitle');
  var listMeta = $('#listMeta');
  var catTabs = $$('.cat-tab');
  var searchInput = $('#searchInput');
  var searchClear = $('#searchClear');
  var cartBtn = $('#cartBtn');
  var cartCount = $('#cartCount');
  var cartDrawer = $('#cartDrawer');
  var cartOverlay = $('#cartOverlay');
  var cartItemsEl = $('#cartItems');
  var cartFooter = $('#cartFooter');
  var drawerCount = $('#drawerCount');
  var cartSubtotalEl = $('#cartSubtotal');
  var cartShippingEl = $('#cartShipping');
  var cartTotalEl = $('#cartTotal');
  var freeShipHint = $('#freeShipHint');
  var checkoutBtn = $('#checkoutBtn');
  var detailModal = $('#detailModal');
  var detailContent = $('#detailContent');
  var orderModal = $('#orderModal');
  var orderNumberEl = $('#orderNumber');
  var orderSummaryItems = $('#orderSummaryItems');
  var orderSubtotalEl = $('#orderSubtotal');
  var orderShippingEl = $('#orderShipping');
  var orderTotalEl = $('#orderTotal');
  var orderForm = $('#orderForm');
  var orderName = $('#orderName');
  var orderPhone = $('#orderPhone');
  var orderAddress = $('#orderAddress');
  var orderMemo = $('#orderMemo');
  var orderConsent = $('#orderConsent');
  var orderError = $('#orderError');
  var orderStatus = $('#orderStatus');
  var copyOrderBtn = $('#copyOrderBtn');
  var smsOrderBtn = $('#smsOrderBtn');
  var toastEl = $('#toast');

  /* ------------------ 토스트 ------------------ */
  var toastTimer = null;
  function hideToast() {
    toastEl.classList.remove('show');
  }
  function showToast(msg, opts) {
    clearTimeout(toastTimer);
    toastEl.innerHTML = '';
    var span = document.createElement('span');
    span.textContent = msg;
    toastEl.appendChild(span);
    if (opts && opts.actionLabel) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'toast-action';
      b.textContent = opts.actionLabel;
      b.addEventListener('click', function () { hideToast(); if (opts.onAction) opts.onAction(); });
      toastEl.appendChild(b);
    }
    toastEl.classList.add('show');
    toastTimer = setTimeout(hideToast, 2800);
  }

  /* ------------------ 상품 목록 ------------------ */
  function matchQuery(p, query) {
    var tokens = String(query).toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
    var hay = norm([p.name, p.category, p.short, p.badge, p.points.join(' '), (p.keywords || []).join(' ')].join(' '));
    return tokens.every(function (t) { return hay.indexOf(norm(t)) !== -1; });
  }

  function getFiltered() {
    return PRODUCTS.filter(function (p) {
      if (activeCategory !== '전체' && p.category !== activeCategory) return false;
      return matchQuery(p, searchQuery);
    });
  }

  function cardHtml(p) {
    return '' +
      '<article class="card" id="product-' + p.num + '" data-id="' + p.id + '">' +
        '<button class="card-thumb" type="button" data-open-detail="' + p.id + '" aria-label="' + escapeHtml(p.name) + ' 상세 보기">' +
          '<img src="' + p.image + '" alt="' + escapeHtml(p.name) + '" loading="lazy" width="900" height="900">' +
          '<span class="badge badge--' + p.badgeClass + '">' + escapeHtml(p.badge) + '</span>' +
        '</button>' +
        '<div class="card-body">' +
          '<span class="card-cat">' + escapeHtml(p.category) + '</span>' +
          '<button class="card-name" type="button" data-open-detail="' + p.id + '">' + escapeHtml(p.name) + '</button>' +
          '<div class="price-row">' +
            '<span class="price-off">' + p.discount + '%</span>' +
            '<span class="price-old">' + won(p.original) + '</span>' +
          '</div>' +
          '<div class="price-now" aria-label="판매가 ' + won(p.price) + '">' + priceHtml(p.price) + '</div>' +
          '<button class="card-add" type="button" data-add="' + p.id + '" aria-label="' + escapeHtml(p.name) + ' 장바구니에 담기">+ 담기</button>' +
        '</div>' +
      '</article>';
  }

  function renderProducts() {
    var list = getFiltered();
    grid.innerHTML = list.map(cardHtml).join('');
    grid.hidden = list.length === 0;
    emptyResult.hidden = list.length !== 0;

    listTitle.textContent = activeCategory === '전체' ? '전체 상품' : activeCategory;
    var meta = '';
    if (searchQuery) {
      meta = '‘' + escapeHtml(searchQuery) + '’ 검색 결과 <strong>' + list.length + '개</strong>';
    } else {
      meta = (activeCategory === '전체' ? '전체' : escapeHtml(activeCategory)) + ' <strong>' + list.length + '개</strong> 상품';
    }
    listMeta.innerHTML = meta;
  }

  function setCategory(cat) {
    activeCategory = cat;
    catTabs.forEach(function (t) {
      var on = t.getAttribute('data-category') === cat;
      t.classList.toggle('active', on);
      t.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function clearSearch() {
    searchQuery = '';
    searchInput.value = '';
    searchClear.hidden = true;
  }

  function scrollToProducts() {
    var el = document.getElementById('products');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ------------------ 장바구니 ------------------ */
  function getCartCount() {
    return cart.reduce(function (s, it) { return s + it.qty; }, 0);
  }

  function addToCart(id, opts, qty) {
    var p = findProduct(id);
    if (!p) return;
    qty = Math.max(1, Math.min(99, parseInt(qty, 10) || 1));
    var item = { id: id, opts: opts || defaultOpts(p), qty: qty };
    var key = cartKey(item);
    var found = null;
    for (var i = 0; i < cart.length; i++) { if (cartKey(cart[i]) === key) { found = cart[i]; break; } }
    if (found) {
      found.qty = Math.min(99, found.qty + qty);
    } else {
      cart.push(item);
    }
    saveCart();
    renderCart();
    bumpBadge();
  }

  function changeQty(key, delta) {
    for (var i = 0; i < cart.length; i++) {
      if (cartKey(cart[i]) === key) {
        cart[i].qty = Math.min(99, cart[i].qty + delta);
        if (cart[i].qty < 1) cart.splice(i, 1);
        break;
      }
    }
    saveCart();
    renderCart();
  }

  function removeItem(key) {
    cart = cart.filter(function (it) { return cartKey(it) !== key; });
    saveCart();
    renderCart();
  }

  function bumpBadge() {
    cartCount.classList.remove('bump');
    // reflow to restart animation
    void cartCount.offsetWidth;
    cartCount.classList.add('bump');
  }

  function cartEntries() {
    return cart.map(function (ci) {
      var p = findProduct(ci.id);
      return { key: cartKey(ci), ci: ci, p: p };
    }).filter(function (e) { return !!e.p; });
  }

  function renderCart() {
    var entries = cartEntries();
    var count = getCartCount();
    cartCount.textContent = String(count);
    drawerCount.textContent = String(count);
    cartBtn.classList.toggle('has-items', count > 0);

    if (!entries.length) {
      cartItemsEl.innerHTML = '' +
        '<div class="cart-empty">' +
          '<span class="cart-empty-icon" aria-hidden="true">' +
            '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20.5 8H6"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/></svg>' +
          '</span>' +
          '<strong>장바구니가 비어 있어요</strong>' +
          '<p>마음에 드는 상품을 담아보세요.</p>' +
          '<button class="btn btn-primary" type="button" data-close-cart>상품 보러 가기</button>' +
        '</div>';
      cartFooter.hidden = true;
      return;
    }

    cartFooter.hidden = false;
    cartItemsEl.innerHTML = entries.map(function (e) {
      var p = e.p, ci = e.ci;
      return '' +
        '<div class="cart-item" data-key="' + escapeHtml(e.key) + '">' +
          '<div class="cart-thumb"><img src="' + p.image + '" alt="' + escapeHtml(p.name) + '" width="78" height="78"></div>' +
          '<div class="cart-info">' +
            '<p class="cart-name">' + escapeHtml(p.name) + '</p>' +
            '<p class="cart-opt">' + escapeHtml(optionText(ci.opts)) + '</p>' +
            '<div class="cart-line2">' +
              '<div class="stepper" role="group" aria-label="' + escapeHtml(p.name) + ' 수량 조절">' +
                '<button type="button" data-qty-dec aria-label="수량 줄이기"' + (ci.qty <= 1 ? ' disabled' : '') + '>&minus;</button>' +
                '<span class="qty" aria-live="polite">' + ci.qty + '</span>' +
                '<button type="button" data-qty-inc aria-label="수량 늘리기">+</button>' +
              '</div>' +
              '<span class="cart-price">' + won(p.price * ci.qty) + '</span>' +
            '</div>' +
            '<button class="cart-remove" type="button" data-remove>삭제</button>' +
          '</div>' +
        '</div>';
    }).join('');

    var totals = calcTotals(entries.map(function (e) { return { price: e.p.price, qty: e.ci.qty }; }));
    cartSubtotalEl.textContent = won(totals.subtotal);
    cartShippingEl.textContent = totals.shipping === 0 ? '무료' : won(totals.shipping);
    cartTotalEl.textContent = won(totals.total);

    if (totals.shipping === 0) {
      freeShipHint.textContent = '5만원 이상 무료배송이 적용되었습니다';
      freeShipHint.classList.add('is-free');
    } else {
      freeShipHint.textContent = '무료배송까지 ' + won(FREE_SHIP_THRESHOLD - totals.subtotal) + ' 남았어요';
      freeShipHint.classList.remove('is-free');
    }
  }

  function syncScrollLock() {
    var drawerOpen = cartDrawer.classList.contains('open');
    var anyModal = !detailModal.hidden || !orderModal.hidden;
    document.body.classList.toggle('no-scroll', drawerOpen || anyModal);
  }

  function openCart() {
    renderCart();
    cartOverlay.hidden = false;
    // force reflow so transition plays
    void cartOverlay.offsetWidth;
    cartOverlay.classList.add('show');
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    syncScrollLock();
  }
  function closeCart() {
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    cartOverlay.classList.remove('show');
    setTimeout(function () { if (!cartDrawer.classList.contains('open')) cartOverlay.hidden = true; }, 260);
    syncScrollLock();
  }

  /* ------------------ 모달 공통 ------------------ */
  function openModal(el) {
    el.hidden = false;
    syncScrollLock();
  }
  function closeModal(el) {
    el.hidden = true;
    syncScrollLock();
  }

  /* ------------------ 상품 상세 ------------------ */
  function openDetail(id) {
    var p = findProduct(id);
    if (!p) return;
    detailState = { id: id, sel: defaultOpts(p), qty: 1 };
    renderDetail();
    openModal(detailModal);
    var card = detailModal.querySelector('.modal-card');
    if (card) card.scrollTop = 0;
  }

  function renderDetail() {
    var p = findProduct(detailState.id);
    if (!p) return;
    var sel = detailState.sel;

    var optsHtml = p.optionGroups.map(function (g) {
      return '' +
        '<div class="opt-group" data-group="' + escapeHtml(g.label) + '">' +
          '<span class="opt-label">' + escapeHtml(g.label) + '</span>' +
          '<div class="opt-chips" role="group" aria-label="' + escapeHtml(g.label) + ' 선택">' +
            g.values.map(function (v) {
              var active = sel[g.label] === v;
              return '<button type="button" class="chip' + (active ? ' active' : '') + '" data-value="' + escapeHtml(v) + '" aria-pressed="' + (active ? 'true' : 'false') + '">' + escapeHtml(v) + '</button>';
            }).join('') +
          '</div>' +
        '</div>';
    }).join('');

    detailContent.innerHTML = '' +
      '<div class="detail-grid">' +
        '<div class="detail-media">' +
          '<div class="detail-img"><img src="' + p.image + '" alt="' + escapeHtml(p.name) + '" width="900" height="900"></div>' +
          '<p class="img-caption">대표 연출 이미지</p>' +
        '</div>' +
        '<div class="detail-info">' +
          '<span class="badge badge--' + p.badgeClass + ' detail-badge">' + escapeHtml(p.badge) + '</span>' +
          '<p class="detail-cat">' + escapeHtml(p.category) + '</p>' +
          '<h2 id="detailName">' + escapeHtml(p.name) + '</h2>' +
          '<p class="detail-short">' + escapeHtml(p.short) + '</p>' +
          '<div class="detail-price">' +
            '<div class="price-row"><span class="price-off">' + p.discount + '%</span><span class="price-old">' + won(p.original) + '</span></div>' +
            '<div class="price-now">' + priceHtml(p.price) + '</div>' +
          '</div>' +
          '<ul class="detail-points">' + p.points.map(function (t) { return '<li>' + escapeHtml(t) + '</li>'; }).join('') + '</ul>' +
          '<div class="option-groups">' + optsHtml + '</div>' +
          '<div class="qty-row">' +
            '<span class="opt-label">수량</span>' +
            '<div class="stepper" role="group" aria-label="수량 조절">' +
              '<button type="button" id="detailQtyDec" aria-label="수량 줄이기">−</button>' +
              '<span class="qty" id="detailQty">1</span>' +
              '<button type="button" id="detailQtyInc" aria-label="수량 늘리기">+</button>' +
            '</div>' +
            '<span class="qty-total">합계 <strong id="detailLineTotal">' + won(p.price) + '</strong></span>' +
          '</div>' +
          '<div class="detail-actions">' +
            '<button type="button" class="btn btn-outline" id="detailAddCart">장바구니 담기</button>' +
            '<button type="button" class="btn btn-primary" id="detailBuyNow">바로 주문</button>' +
          '</div>' +
          '<div class="detail-notice">' +
            '<h4>배송 · 교환/반품 안내</h4>' +
            '<ul>' +
              '<li>배송비: 50,000원 이상 무료배송 · 50,000원 미만 3,000원</li>' +
              '<li>출고: 평일 오후 2시 이전 주문 확인 시 당일 출고 (주말·공휴일 제외)</li>' +
              '<li class="warn">교환·반품: 수령 후 7일 이내 접수 가능 · 의류 상품(양털안감 겨울 패딩조끼)은 왕복 반품비 6,000원이 발생합니다.</li>' +
              '<li>결제: 무통장 입금(계좌번호는 주문 접수 후 문자 안내) · 카드결제 PG 연동 준비 중</li>' +
            '</ul>' +
          '</div>' +
        '</div>' +
      '</div>';

    // 옵션 칩
    $$('.chip', detailContent).forEach(function (chip) {
      chip.addEventListener('click', function () {
        var group = chip.closest('.opt-group').getAttribute('data-group');
        var val = chip.getAttribute('data-value');
        detailState.sel[group] = val;
        $$('.chip', chip.closest('.opt-group')).forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('active', on);
          c.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      });
    });

    function refreshQty() {
      var qt = $('#detailQty', detailContent);
      var lt = $('#detailLineTotal', detailContent);
      if (qt) qt.textContent = String(detailState.qty);
      if (lt) lt.textContent = won(p.price * detailState.qty);
      var dec = $('#detailQtyDec', detailContent);
      if (dec) dec.disabled = detailState.qty <= 1;
    }
    $('#detailQtyDec', detailContent).addEventListener('click', function () {
      if (detailState.qty > 1) detailState.qty -= 1;
      refreshQty();
    });
    $('#detailQtyInc', detailContent).addEventListener('click', function () {
      if (detailState.qty < 99) detailState.qty += 1;
      refreshQty();
    });
    refreshQty();

    $('#detailAddCart', detailContent).addEventListener('click', function () {
      addToCart(p.id, Object.assign({}, detailState.sel), detailState.qty);
      closeModal(detailModal);
      openCart();
    });

    $('#detailBuyNow', detailContent).addEventListener('click', function () {
      var item = {
        id: p.id,
        name: p.name,
        optText: optionText(detailState.sel),
        price: p.price,
        qty: detailState.qty,
        image: p.image
      };
      closeModal(detailModal);
      openOrder([item], 'direct');
    });
  }

  /* ------------------ 주문서 ------------------ */
  function openOrder(items, source) {
    var now = new Date();
    var totals = calcTotals(items.map(function (it) { return { price: it.price, qty: it.qty }; }));
    orderState = {
      items: items,
      source: source,
      subtotal: totals.subtotal,
      shipping: totals.shipping,
      total: totals.total,
      orderNo: genOrderNo(now),
      createdAt: now
    };

    orderNumberEl.textContent = orderState.orderNo;
    orderSummaryItems.innerHTML = items.map(function (it) {
      return '' +
        '<li>' +
          '<span class="s-name">' + escapeHtml(it.name) + ' &times; ' + it.qty +
            (it.optText ? '<span class="s-opt">' + escapeHtml(it.optText) + '</span>' : '') +
          '</span>' +
          '<span class="s-price">' + won(it.price * it.qty) + '</span>' +
        '</li>';
    }).join('');
    orderSubtotalEl.textContent = won(orderState.subtotal);
    orderShippingEl.textContent = orderState.shipping === 0 ? '무료' : won(orderState.shipping);
    orderTotalEl.textContent = won(orderState.total);

    orderError.hidden = true;
    orderStatus.hidden = true;
    clearInvalidFields();
    updateSmsLink();

    openModal(orderModal);
    var card = orderModal.querySelector('.modal-card');
    if (card) card.scrollTop = 0;
  }

  function clearInvalidFields() {
    [orderName, orderPhone, orderAddress, orderConsent].forEach(function (el) { el.classList.remove('invalid'); });
    var c = orderConsent.closest('.consent');
    if (c) c.classList.remove('invalid');
  }

  function validateOrder() {
    clearInvalidFields();
    orderError.hidden = true;

    if (!orderName.value.trim()) {
      orderName.classList.add('invalid');
      return { el: orderName, message: '받는분 이름을 입력해 주세요.' };
    }
    var phoneRaw = orderPhone.value.replace(/[^0-9]/g, '');
    if (!phoneRaw) {
      orderPhone.classList.add('invalid');
      return { el: orderPhone, message: '연락처를 입력해 주세요.' };
    }
    if (!/^0\d{8,10}$/.test(phoneRaw)) {
      orderPhone.classList.add('invalid');
      return { el: orderPhone, message: '연락처 형식을 확인해 주세요. (예: 010-1234-5678)' };
    }
    if (orderAddress.value.trim().length < 5) {
      orderAddress.classList.add('invalid');
      return { el: orderAddress, message: '배송지 주소를 입력해 주세요.' };
    }
    if (!orderConsent.checked) {
      var c = orderConsent.closest('.consent');
      if (c) c.classList.add('invalid');
      return { el: orderConsent, message: '개인정보 수집·이용에 동의해 주세요.' };
    }
    return null;
  }

  function buildOrderText() {
    if (!orderState) return '';
    var st = orderState;
    var name = orderName.value.trim() || '(미입력)';
    var phone = orderPhone.value.trim() || '(미입력)';
    var address = orderAddress.value.trim() || '(미입력)';
    var memo = orderMemo.value.trim();
    var lines = [];
    lines.push('[피블케어 주문 접수]');
    lines.push('주문번호: ' + st.orderNo);
    lines.push('주문일시: ' + fmtDateTime(st.createdAt));
    lines.push('');
    lines.push('■ 주문 상품');
    st.items.forEach(function (it, i) {
      lines.push((i + 1) + '. ' + it.name + (it.optText ? ' (' + it.optText + ')' : '') + ' × ' + it.qty + ' - ' + won(it.price * it.qty));
    });
    lines.push('');
    lines.push('상품합계: ' + won(st.subtotal));
    lines.push('배송비: ' + (st.shipping === 0 ? '무료' : won(st.shipping)));
    lines.push('총 결제금액: ' + won(st.total));
    lines.push('');
    lines.push('■ 배송 정보');
    lines.push('받는분: ' + name);
    lines.push('연락처: ' + phone);
    lines.push('주소: ' + address);
    if (memo) lines.push('요청사항: ' + memo);
    lines.push('');
    lines.push('입금 계좌번호를 문자로 안내해 주세요.');
    lines.push('(카드결제 PG 연동 준비 중)');
    return lines.join('\n');
  }

  function buildSmsHref() {
    return 'sms:' + SMS_PHONE + '?body=' + encodeURIComponent(buildOrderText());
  }

  function updateSmsLink() {
    if (!orderState) return;
    smsOrderBtn.setAttribute('href', buildSmsHref());
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return fallbackCopy(text); });
    }
    return Promise.resolve(fallbackCopy(text));
  }
  function fallbackCopy(text) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  /* ------------------ 이벤트 바인딩 ------------------ */
  // 카테고리 탭
  catTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      setCategory(tab.getAttribute('data-category'));
      renderProducts();
      scrollToProducts();
    });
  });

  // 검색
  searchInput.addEventListener('input', function () {
    searchQuery = searchInput.value.trim();
    searchClear.hidden = searchQuery === '';
    renderProducts();
  });
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      searchQuery = searchInput.value.trim();
      renderProducts();
      scrollToProducts();
      searchInput.blur();
    }
  });
  searchClear.addEventListener('click', function () {
    clearSearch();
    renderProducts();
    searchInput.focus();
  });

  // 상품 그리드 (이벤트 위임)
  grid.addEventListener('click', function (e) {
    var detailBtn = e.target.closest('[data-open-detail]');
    if (detailBtn) { openDetail(detailBtn.getAttribute('data-open-detail')); return; }
    var addBtn = e.target.closest('[data-add]');
    if (addBtn) {
      var p = findProduct(addBtn.getAttribute('data-add'));
      if (!p) return;
      addToCart(p.id, defaultOpts(p), 1);
      showToast('장바구니에 담았습니다 (총 ' + getCartCount() + '개)', { actionLabel: '장바구니 보기', onAction: openCart });
    }
  });

  // 히어로 카테고리 바로가기
  $$('[data-jump-category]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      clearSearch();
      setCategory(btn.getAttribute('data-jump-category'));
      renderProducts();
      scrollToProducts();
    });
  });

  // 검색 결과 초기화
  var resetFilterBtn = $('#resetFilterBtn');
  if (resetFilterBtn) {
    resetFilterBtn.addEventListener('click', function () {
      clearSearch();
      setCategory('전체');
      renderProducts();
      scrollToProducts();
    });
  }

  // 장바구니 열기/닫기
  cartBtn.addEventListener('click', openCart);
  $('#cartClose').addEventListener('click', closeCart);
  cartOverlay.addEventListener('click', closeCart);

  // 장바구니 내부 (이벤트 위임)
  cartItemsEl.addEventListener('click', function (e) {
    if (e.target.closest('[data-close-cart]')) { closeCart(); scrollToProducts(); return; }
    var row = e.target.closest('.cart-item');
    if (!row) return;
    var key = row.getAttribute('data-key');
    if (e.target.closest('[data-qty-inc]')) { changeQty(key, +1); return; }
    if (e.target.closest('[data-qty-dec]')) { changeQty(key, -1); return; }
    if (e.target.closest('[data-remove]')) { removeItem(key); return; }
  });

  // 주문하기 (장바구니 -> 주문서)
  checkoutBtn.addEventListener('click', function () {
    var entries = cartEntries();
    if (!entries.length) return;
    var items = entries.map(function (e) {
      return {
        id: e.p.id,
        name: e.p.name,
        optText: optionText(e.ci.opts),
        price: e.p.price,
        qty: e.ci.qty,
        image: e.p.image
      };
    });
    closeCart();
    openOrder(items, 'cart');
  });

  // 모달 닫기 (data-close)
  $$('[data-close]').forEach(function (el) {
    el.addEventListener('click', function () {
      var id = el.getAttribute('data-close');
      var target = document.getElementById(id);
      if (target) closeModal(target);
    });
  });

  // 주문서 입력 시 SMS 링크 갱신
  [orderName, orderPhone, orderAddress, orderMemo].forEach(function (el) {
    el.addEventListener('input', function () {
      el.classList.remove('invalid');
      if (orderState) { orderError.hidden = true; orderStatus.hidden = true; }
      updateSmsLink();
    });
  });
  orderConsent.addEventListener('change', function () {
    var c = orderConsent.closest('.consent');
    if (c) c.classList.remove('invalid');
    if (orderState) { orderError.hidden = true; orderStatus.hidden = true; }
    updateSmsLink();
  });

  // 주문 내역 복사
  copyOrderBtn.addEventListener('click', function () {
    if (!orderState) return;
    copyText(buildOrderText()).then(function (ok) {
      showToast(ok ? '주문 내역이 복사되었습니다' : '복사에 실패했습니다. 주문 내역을 직접 선택해 주세요.');
    });
  });

  // 문자로 주문 접수
  smsOrderBtn.addEventListener('click', function (e) {
    if (!orderState) { e.preventDefault(); return; }
    var err = validateOrder();
    if (err) {
      e.preventDefault();
      orderError.textContent = err.message;
      orderError.hidden = false;
      if (err.el && err.el.focus) err.el.focus();
      return;
    }
    smsOrderBtn.setAttribute('href', buildSmsHref());
    orderStatus.textContent = '문자 앱으로 주문 내역을 전송합니다. 문자를 전송해야 주문이 접수됩니다.';
    orderStatus.hidden = false;
  });

  // Esc로 닫기
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!orderModal.hidden) { closeModal(orderModal); return; }
    if (!detailModal.hidden) { closeModal(detailModal); return; }
    if (cartDrawer.classList.contains('open')) { closeCart(); }
  });

  // 초기 렌더
  renderProducts();
  renderCart();

  // 해시 딥링크 (#product-5) → 상세 열기
  (function handleHash() {
    var m = /^#product-(\d+)$/.exec(location.hash || '');
    if (!m) return;
    var num = parseInt(m[1], 10);
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].num === num) { openDetail(PRODUCTS[i].id); break; }
    }
  })();
})();

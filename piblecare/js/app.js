/* =========================================================
   피블케어(Piblecare) 공식 스토어 — app.js
   순수 정적 JS. 외부 라이브러리 없음.
   ========================================================= */
(function () {
  'use strict';

  /* ------------------ 상수 / 상품 데이터 ------------------ */
  var FREE_SHIP_THRESHOLD = 50000;
  var SHIPPING_FEE = 3000;
  var MAX_QTY = 999;
  var SMS_PHONE = '01040300001';
  var STORAGE_KEY = 'piblecare_cart_v1';

  /* 포트원(PortOne) V2 테스트 채널 — 공개 클라이언트 키(storeId·channelKey)만 사용한다. API Secret은 절대 넣지 않는다. */
  var PORTONE_TEST = {
    storeId: 'store-2ad7a843-7abf-4e72-868d-6d444eb04195',
    sdkUrl: 'https://cdn.portone.io/v2/browser-sdk.js',
    channels: {
      kg: { label: 'KG이니시스', channelKey: 'channel-key-8891d7cd-94a8-44e4-b17d-366405125ad1', phoneFormat: 'e164' },
      kicc: { label: 'KICC', channelKey: 'channel-key-1f8431bb-2a96-4068-a876-08ba411f24af', phoneFormat: 'local' }
    }
  };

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
        '레드스티치 · 베이지스티치 2컬러 / 소형 기준 (중·대·특대 사이즈는 별도 문의)'
      ],
      keywords: ['트렁크', '정리함', '수납', '수납함', '퀼팅', '가죽', '차량용품', '트렁크정리', '정리'],
      optionGroups: [
        { label: '컬러', values: ['레드스티치', '베이지스티치'] },
        { label: '사이즈', values: ['소'] }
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
        '카본 패턴 마감 / 블랙 · 브라운 · 베이지 3컬러로 차량 실내와 자연스럽게 어울림',
        '좌우 2개(2P) 한 세트 구성',
        '운전 중 자주 쓰는 물건을 손 닿는 곳에 정리'
      ],
      keywords: ['카본', '사이드포켓', '포켓', '수납', '콘솔', '시트', '틈새', '차량용품', '사이드'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '브라운', '베이지'] }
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
      num: 5,
      id: 'car-cup-holder-mount',
      name: '차량용 멀티관절 컵홀더 테이블·스마트폰 거치대',
      category: '차량용품',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-5-car-cup-holder.jpg',
      short: '컵홀더에 끼워 각도를 자유롭게 조절하는 관절 테이블 겸 스마트폰 거치대.',
      points: [
        '차량 컵홀더에 장착해 원하는 방향으로 자유롭게 조절하는 멀티 관절 거치대',
        '작은 원형 테이블과 스마트폰 거치대를 겸해 간식·음료·휴대폰을 함께 놓기 좋음',
        '접이식 관절 암으로 쓰지 않을 때는 접어서 보관 가능',
        '블랙 1종 / 차량용 멀티관절 컵홀더 테이블'
      ],
      keywords: ['컵홀더', '거치대', '스마트폰거치대', '휴대폰거치대', '테이블', '관절', '차량용품', '차량용거치대', '컵홀더거치대'],
      optionGroups: [
        { label: '구성', values: ['블랙 (컵홀더 테이블형)'] }
      ]
    },
    {
      num: 6,
      id: 'car-diffuser-90g',
      name: '차량용 고급 디퓨저 방향제 90g (사과·커피·자스민)',
      category: '차량용품',
      price: 14900,
      original: 19000,
      discount: 22,
      badge: '인기',
      badgeClass: 'hot',
      image: 'assets/product-6-car-diffuser-90g.jpg',
      short: '국내 제조 고급 겔형 디퓨저 90g, 3가지 향을 골라 담는 차량용 방향제.',
      points: [
        '국내 제조(센텍) 고급 디퓨저 90g, 은은하게 퍼지는 젤형 차량용 방향제',
        '사과 · 커피 · 자스민 3가지 향 선택',
        '유리병 디자인으로 차량 실내 인테리어 소품처럼 놓기 좋음',
        '안전확인대상생활화학제품 신고 완료 제품'
      ],
      keywords: ['방향제', '디퓨저', '차량용방향제', '차디퓨저', '고급디퓨저', '방향제90g', '사과', '커피', '자스민', '차량용품'],
      optionGroups: [
        { label: '향', values: ['사과', '커피', '자스민'] }
      ]
    },
    {
      num: 7,
      id: 'windshield-frost-cover',
      name: '자동차 앞유리 자석 성에방지 커버 (대형)',
      category: '차량용품',
      price: 24900,
      original: 32000,
      discount: 22,
      badge: '시즌특가',
      badgeClass: 'season',
      image: 'assets/product-7-windshield-frost-cover.jpg',
      short: '겨울철 앞유리 성에·서리·눈을 막아주는 자석 고정형 대형 성에방지 커버.',
      points: [
        '겨울철 아침 앞유리 성에와 서리를 간편하게 막아주는 대형 커버',
        '자석이 내장되어 유리면에 착 붙는 방식으로 설치가 간단',
        '앞유리를 덮어 두었다가 걷어 내면 바로 주행 준비 완료',
        '대형 사이즈 1종'
      ],
      keywords: ['성에방지', '성에커버', '앞유리', '프로스트', '서리', '눈', '김서림', '차량용품', '겨울', '커버'],
      optionGroups: [
        { label: '구성', values: ['대형 (자석형)'] }
      ]
    },
    {
      num: 8,
      id: 'car-charger-45w',
      name: '애니포트 C타입·USB-A 2포트 PPS 45W 차량용 고속충전기',
      category: '자동차충전기',
      price: 19900,
      original: 25000,
      discount: 20,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-8-car-charger-45w.jpg',
      short: 'C타입·USB-A 2포트 동시 충전, PPS 45W 차량용 고속충전기.',
      points: [
        '최대 45W PPS 고속충전을 지원하는 차량용 충전기',
        'C타입 1포트 + USB-A 1포트로 두 기기를 동시에 충전',
        '시거잭에 꽂아 쓰는 컴팩트한 블랙 디자인',
        '당일 출고 · 무료배송 상품'
      ],
      keywords: ['충전기', '차량용충전기', '고속충전기', '45W', 'PPS', 'C타입', 'USB-A', '애니포트', '시거잭', '자동차충전기'],
      optionGroups: [
        { label: '구성', values: ['C타입 + USB-A 2포트 (블랙)'] }
      ]
    },
    {
      num: 9,
      id: 'car-dual-socket-charger',
      name: 'LED 전압표시 차량용 USB 듀얼포트 고속충전 시거잭',
      category: '자동차충전기',
      price: 16900,
      original: 22000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-9-car-dual-socket-charger.jpg',
      short: '전압 표시 LED가 들어오는 차량용 USB 2포트 고속충전 시거잭.',
      points: [
        'USB 2포트를 동시에 쓰는 차량용 고속충전 시거잭',
        '전압·충전 상태를 보여주는 LED 디스플레이 내장',
        '시거잭에 꽂아 바로 쓰는 간편한 일체형',
        '블랙 1종'
      ],
      keywords: ['시거잭', '차량용충전기', '듀얼포트', 'USB충전기', '고속충전', 'LED', '전압표시', '2포트', '자동차충전기'],
      optionGroups: [
        { label: '구성', values: ['듀얼 USB 2포트 (블랙)'] }
      ]
    },
    {
      num: 10,
      id: 'magsafe-car-charger',
      name: '액티몬 차량용 맥세이프 무선충전 거치대 15W',
      category: '자동차충전기',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: '인기',
      badgeClass: 'hot',
      image: 'assets/product-10-magsafe-car-charger.jpg',
      short: '송풍구에 클립으로 고정하는 맥세이프 호환 15W 무선충전 거치대.',
      points: [
        '맥세이프 호환 스마트폰을 자석으로 착 붙여 충전하는 15W 차량용 무선충전 거치대',
        '송풍구 클립형으로 설치가 간단하고 각도 조절이 가능',
        '운전 중 휴대폰을 거치와 동시에 무선 충전',
        '블랙 1종'
      ],
      keywords: ['맥세이프', '무선충전', '충전거치대', '차량용거치대', '15W', '무선충전기', '송풍구', '거치대', '자동차충전기'],
      optionGroups: [
        { label: '구성', values: ['맥세이프 15W 거치대 (블랙)'] }
      ]
    },
    {
      num: 11,
      id: 'retractable-cable-c',
      name: 'C타입 릴 데이터·충전 케이블 (자동 감김)',
      category: '자동차충전기',
      price: 14900,
      original: 19000,
      discount: 22,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-11-retractable-cable.jpg',
      short: '당기면 길어지고 놓으면 감기는 C타입 릴 케이블.',
      points: [
        '당겨서 쓰고 놓으면 자동으로 감기는 릴 방식 C타입 케이블',
        '차량·가방·책상 등에서 선 정리가 깔끔한 컴팩트한 원형 디자인',
        '충전과 데이터 전송을 겸하는 C타입 케이블',
        '릴 케이블 1개'
      ],
      keywords: ['케이블', 'C타입', '릴케이블', '릴선', '충전케이블', '데이터케이블', 'USB-C', '자동차충전기', '차량용케이블'],
      optionGroups: [
        { label: '구성', values: ['C타입 릴 케이블 1개'] }
      ]
    },
    {
      num: 26,
      id: 'toilet-paper-30roll',
      name: '잘풀리는 집 순수 천연펄프 화장지 3겹 30롤 (27M)',
      category: '생활·휴지·세제',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-26-toilet-paper-30roll.jpg',
      short: '3겹 27M 도톰한 천연펄프 화장지 30롤, 집에 쌓아 두기 좋은 실속 구성.',
      points: [
        '미래생활 잘풀리는 집 순수 천연펄프 3겹 화장지 30롤 (롤당 27M)',
        '도톰한 3겹 엠보싱으로 부드럽고 넉넉한 30롤 구성',
        '화장실·사무실·업소 등 여러 곳에 두고 쓰기 좋은 실속형',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['화장지', '휴지', '두루마리', '30롤', '3겹', '천연펄프', '롤화장지', '잘풀리는집', '생활용품', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['3겹 30롤 (27M)'] }
      ]
    },
    {
      num: 27,
      id: 'box-tissue-250-6pack',
      name: '크리넥스 미니맥시 미용티슈 250매 x 6개입',
      category: '생활·휴지·세제',
      price: 17900,
      original: 23000,
      discount: 22,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-27-box-tissue-6pack.jpg',
      short: '250매 도톰한 미용티슈 6개입 묶음, 거실·식탁에 두고 쓰는 각티슈.',
      points: [
        '크리넥스 미니맥시 미용티슈 250매 × 6개입 (1팩)',
        '도톰하고 부드러운 250매 대용량 각티슈',
        '거실·침실·식탁·사무실 등 여러 공간에 나눠 두기 좋아요',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['각티슈', '미용티슈', '휴지', '크리넥스', '250매', '6개입', '곽티슈', '티슈', '생활용품', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['250매 x 6개입'] }
      ]
    },
    {
      num: 28,
      id: 'wet-wipes-caps-60-6pack',
      name: '깨끗한나라 물티슈 캡형 60매 x 6입',
      category: '생활·휴지·세제',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-28-wet-wipes-caps-6pack.jpg',
      short: '뽑아 쓰기 편한 캡형 물티슈 60매 6입 묶음, 온 가족용 실속 구성.',
      points: [
        '깨끗한나라 물티슈 캡형 60매 × 6입 (박스 묶음)',
        '캡형 뚜껑으로 잘 마르지 않고 뽑아 쓰기 편한 물티슈',
        '식탁·거실·차량 등 여러 곳에 두고 쓰기 좋은 실속 구성',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['물티슈', '캡형', '물티슈 6입', '깨끗한나라', '60매', '생활용품', '휴지', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['캡형 60매 x 6입'] }
      ]
    },
    {
      num: 29,
      id: 'laundry-detergent-refill-2l',
      name: '피죤 엑츠 퍼펙트 딥클린 액체세탁세제 리필 2L x 2개',
      category: '생활·휴지·세제',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-29-laundry-detergent-refill.jpg',
      short: '액체세탁세제 2L 리필 2개, 집에서 부담 없이 쓰는 실속 세제.',
      points: [
        '피죤 엑츠 퍼펙트 딥클린 액체세탁세제 리필 2L × 2개',
        '리필형 2개 구성으로 한 번에 넉넉하게',
        '매일 쓰는 세탁세제를 실속 있게 쟁여 두기 좋아요',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['세탁세제', '액체세제', '리필', '세제', '피죤', '엑츠', '2L', '빨래', '생활용품', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['딥클린 리필 2L x 2개'] }
      ]
    },
    {
      num: 30,
      id: 'bone-china-4p-set',
      name: '프리미엄 본차이나 4p 그릇세트 (공대 4p)',
      category: '주방·식기류',
      price: 22900,
      original: 30000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-30-bone-china-dinnerware-4p.jpg',
      short: '본차이나 공기·대접 4p 세트, 집들이·선물로도 좋은 도자기 그릇세트.',
      points: [
        '프리미엄 본차이나 그릇세트 4p (공대4p 옵션: 공기·대접 구성)',
        '매끈한 본차이나 도자기로 밥상이 깔끔해지는 기본 식기',
        '집들이·이사·혼수 선물로도 좋은 4p 구성',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['그릇세트', '식기세트', '본차이나', '도자기', '밥그릇', '국그릇', '대접', '공기', '4p', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['공대 4p'] }
      ]
    },
    {
      num: 31,
      id: 'stainless-food-container-2set',
      name: '도피오 무연마 스텐 반찬통 2종세트 (1.8L + 2.5L)',
      category: '주방·식기류',
      price: 25900,
      original: 33000,
      discount: 22,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-31-stainless-food-container-2set.jpg',
      short: '무연마 스텐 반찬통 2종세트, 냉장고 정리부터 반찬·김치 보관까지.',
      points: [
        '도피오 에어푸드 무연마 스텐 반찬통 2종세트',
        '직사각 1.8L + 2.5L 두 가지 사이즈 구성',
        '냉장고 정리, 반찬·김치·식재료 보관에 두루 쓰기 좋아요',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['반찬통', '밀폐용기', '스텐', '스테인리스', '김치통', '보관용기', '주방용품', '2종세트', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['직사각 1.8L + 2.5L 2종세트'] }
      ]
    },
    {
      num: 32,
      id: 'silicone-kitchen-tools-5set',
      name: '블랙우드 실리콘 조리도구 5종세트',
      category: '주방·식기류',
      price: 16900,
      original: 22000,
      discount: 23,
      badge: '인기',
      badgeClass: 'hot',
      image: 'assets/product-32-silicone-kitchen-tools-5set.jpg',
      short: '실리콘 조리도구 5종세트, 코팅 팬에도 부담 없는 키친툴.',
      points: [
        '블랙우드 실리콘 조리도구 5종세트',
        '열에 강한 실리콘 소재로 코팅 용기에 흠집을 줄여요',
        '우드 톤 핸들로 손에 쥐는 느낌이 부드러운 디자인',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['조리도구', '실리콘', '키친툴', '주방도구', '주방용품', '뒤집개', '국자', '주걱', '5종세트', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['5종세트'] }
      ]
    },
    {
      num: 33,
      id: 'stainless-cutlery-5set',
      name: '국산 스텐 수저세트 해바라기 (숟가락·젓가락 5벌)',
      category: '주방·식기류',
      price: 21900,
      original: 28000,
      discount: 22,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-33-stainless-cutlery-set-5.jpg',
      short: '국산 스테인리스 숟가락·젓가락 5벌 세트, 온 가족이 쓰는 기본 수저세트.',
      points: [
        '국산 스텐 수저세트 해바라기 5벌 (5P) 세트',
        '숟가락 + 젓가락이 함께 들어간 실속 구성',
        '해바라기 문양이 은은하게 들어간 깔끔한 디자인',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['수저세트', '숟가락', '젓가락', '스텐', '국산', '수저', '5벌', '식기', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['5P (5벌)'] }
      ]
    },
    {
      num: 34,
      id: 'mixing-bowl-colander-set',
      name: '헬로제인 304 스텐 믹싱볼+채반 세트 (22cm)',
      category: '주방·식기류',
      price: 22900,
      original: 29000,
      discount: 21,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-34-mixing-bowl-colander-set.jpg',
      short: '304 스테인리스 믹싱볼과 채반이 한 세트, 씻고 헹구고 물 빼기까지 한 번에.',
      points: [
        '헬로제인 304 스텐 믹싱볼 + 채반 세트 (22cm)',
        '야채·과일 씻기, 물 빼기, 반죽·샐러드 준비에 두루 쓰기 좋아요',
        '채반을 볼에 포개 보관해 자리 차지 않아요',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['믹싱볼', '채반', '스텐', '304', '볼', '주방용품', '야채볼', '샐러드볼', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['22cm 세트'] }
      ]
    },
    {
      num: 43,
      id: 'handled-plate-round-5p',
      name: '뉴 시그니처 슬림형 다용도 손잡이 원형 앞접시 5p세트',
      category: '주방·식기류',
      price: 16900,
      original: 22000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-43-handled-plate-round-5p.jpg',
      short: '손잡이가 달려 들고 옮기기 편한 원형 앞접시 5개 세트, 앞접시·반찬·간식·캠핑 접시로 두루.',
      points: [
        '뉴 시그니처 슬림형 다용도 손잡이 원형 접시 5p 세트',
        '손잡이에 구멍이 있어 들고 옮기거나 걸어 두기 편한 슬림형 앞접시',
        '앞접시·반찬·샐러드·간식 접시, 캠핑·피크닉 접시로 활용',
        '블랙 · 그레이 · 아이보리 3컬러 / 가스레인지·하이라이트 등 직화 사용 금지'
      ],
      keywords: ['접시', '앞접시', '손잡이접시', '원형접시', '다용도접시', '5p세트', '식기', '그릇', '캠핑접시', '주방·식기류'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '그레이', '아이보리'] }
      ]
    },
    {
      num: 44,
      id: 'handled-plate-square-5p',
      name: '뉴 시그니처 슬림형 다용도 손잡이 사각 앞접시 5p세트',
      category: '주방·식기류',
      price: 16900,
      original: 22000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-44-handled-plate-square-5p.jpg',
      short: '손잡이가 달린 사각 앞접시 5개 세트, 전자레인지·식기세척기 사용 가능한 다용도 접시.',
      points: [
        '뉴 시그니처 슬림형 다용도 손잡이 사각 접시 5p 세트',
        '유해물질 비검출 안전성 인증 · 두께부터 다른 튼튼한 내구성',
        '전자레인지 · 냉장실·냉동실 · 식기세척기 사용 가능 (직접적인 열 사용 금지)',
        '블랙 · 그레이 · 아이보리 3컬러 중 선택'
      ],
      keywords: ['접시', '앞접시', '사각접시', '손잡이접시', '다용도접시', '5p세트', '식기', '그릇', '전자레인지', '주방·식기류'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '그레이', '아이보리'] }
      ]
    },
    {
      num: 45,
      id: 'graffton-simma-plate-4p',
      name: '로얄그래프톤 시마 도자기 찬기 4p 접시세트',
      category: '주방·식기류',
      price: 16900,
      original: 22000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-45-graffton-simma-plate-4p.jpg',
      short: '남색 방사형 줄무늬가 고급스러운 도자기 찬기 4p 세트 — 중접시 2개 + 대접시 2개.',
      points: [
        '로얄그래프톤 시마 도자기 찬기 4p 세트 (중 2p + 대 2p)',
        '중접시 지름 15.8cm · 높이 3cm / 대접시 지름 17.6cm · 높이 3.7cm',
        '남색 방사형 줄무늬 디자인으로 반찬·샐러드·파스타 접시로 어울리는 찬기',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['접시', '찬기', '접시세트', '도자기', '도자기접시', '4p', '그릇', '반찬그릇', '앞접시', '로얄그래프톤', '시마', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['중 2p + 대 2p (4p)'] }
      ]
    },
    {
      num: 39,
      id: 'living-box-66l',
      name: '대용량 66L 리빙박스 이불·옷 정리함 (4컬러)',
      category: '수납·리빙박스',
      price: 13900,
      original: 19000,
      discount: 27,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-39-living-box-66l.jpg',
      short: '이불·겨울옷까지 넉넉한 66L 대용량 리빙박스, 강철 프레임과 고밀도 원단으로 형태가 무너지지 않아요.',
      points: [
        '66L 대용량 리빙박스 (50 × 40 × 33cm) — 이불·겨울옷·계절용품 수납',
        '강철 프레임과 고밀도 원단으로 형태를 잡아 주는 튼튼한 구조',
        '앞면·옆면 투명창과 손잡이로 안이 보이고 꺼내기·옮기기 편함',
        'PVC모닝 네이비 · PVC모닝 브라운 · 투명플라워 네이비 · 투명플라워 브라운 4컬러'
      ],
      keywords: ['리빙박스', '수납박스', '이불정리함', '옷정리함', '이불보관', '66L', '대용량', '수납함', '정리함', '수납·리빙박스'],
      optionGroups: [
        { label: '컬러', values: ['PVC모닝 네이비', 'PVC모닝 브라운', '투명플라워 네이비', '투명플라워 브라운'] }
      ]
    },
    {
      num: 40,
      id: 'waffle-storage-box',
      name: '워플 접이식 뚜껑바스켓 리빙박스 (소·3컬러)',
      category: '수납·리빙박스',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-40-waffle-storage-box.jpg',
      short: '뚜껑이 달린 접이식 사각 수납함, 쌓아 두거나 접어서 보관할 수 있어 공간 활용이 편해요.',
      points: [
        '워플 스토리지박스 접이식 뚜껑바스켓 리빙박스 소형 (34 × 23.5 × 20.8cm)',
        '뚜껑이 있어 위에 쌓아 두기 좋은 사각 스토리지박스',
        '쓰지 않을 때는 납작하게 접어 보관 가능',
        '블루 · 옐로우 · 오렌지 3컬러 중 선택 (중형·대형은 별도 문의)'
      ],
      keywords: ['리빙박스', '접이식', '뚜껑바스켓', '수납박스', '스토리지박스', '워플', '수납함', '정리함', '소품정리', '수납·리빙박스'],
      optionGroups: [
        { label: '컬러', values: ['블루', '옐로우', '오렌지'] }
      ]
    },
    {
      num: 41,
      id: 'warehouse-organizer-box',
      name: '창고정리박스 의류·물품 수납함 (소형 60×20×36cm)',
      category: '수납·리빙박스',
      price: 16900,
      original: 22000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-41-warehouse-organizer-box.jpg',
      short: '앞이 열려 꺼내기 쉬운 플라스틱 정리박스, 창고·옷장·책장에 쌓아 두고 쓰기 좋아요.',
      points: [
        '튼튼한 플라스틱보드로 만든 앞열림형 창고정리박스 소형 (60 × 20 × 36cm)',
        '앞면이 낮게 열려 있어 물건을 한눈에 보고 꺼내기 편함',
        '창고·옷장·서재·주방 선반에 쌓아 쓰기 좋은 사각 형태',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['창고정리박스', '수납박스', '정리함', '의류정리함', '수납함', '리빙박스', '플라스틱박스', '옷정리', '창고정리', '수납·리빙박스'],
      optionGroups: [
        { label: '사이즈', values: ['소형 (60×20×36cm)'] }
      ]
    },
    {
      num: 42,
      id: 'drawer-divider-4set',
      name: '다용도 속옷·양말 칸막이 정리함 4종 세트',
      category: '수납·리빙박스',
      price: 12900,
      original: 18000,
      discount: 28,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-42-drawer-divider-4set.jpg',
      short: '서랍 속 속옷·양말·벨트를 칸칸이 정리하는 패브릭 칸막이 정리함 4종 세트.',
      points: [
        '다용도 속옷 정리함 4종 세트 — 6칸 · 7칸 · 8칸 · 24칸',
        '서랍에 넣어 속옷·양말·벨트·잡화를 칸칸이 분리 수납',
        '6칸 330 × 160 × 105mm · 8칸 290 × 160 × 105mm · 7칸·24칸 300 × 330 × 105mm',
        '아이보리 1컬러 / 낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['속옷정리함', '양말정리함', '서랍정리', '칸막이정리함', '수납함', '정리함', '4종세트', '옷장정리', '리빙박스', '수납·리빙박스'],
      optionGroups: [
        { label: '구성', values: ['아이보리 4종 세트'] }
      ]
    },
    {
      num: 12,
      id: 'cotton-towel-5set',
      name: '데일리 라인타올 순면 수건 5개세트 (32수 130g)',
      category: '개업·방문선물',
      price: 23900,
      original: 30000,
      discount: 20,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-12-cotton-towel-5set.jpg',
      short: '방문 감사 선물·개업 답례품·상담 사은품으로 좋은 순면 수건 5개세트.',
      points: [
        '면 100% 32수 130g 순면 타올 5장이 한 세트',
        '모카브라운 · 크림브라운 · 세이지그린 · 크림옐로우 · 허니옐로우 · 믹스 6가지 컬러',
        '방문 감사 선물·개업 답례품·상담 사은품으로 추천',
        '단체 주문은 문자 문의 환영'
      ],
      keywords: ['수건', '타올', '선물세트', '답례품', '개업선물', '방문선물', '순면수건', '5개세트', '사은품', '단체주문'],
      optionGroups: [
        { label: '컬러', values: ['모카브라운', '크림브라운', '세이지그린', '크림옐로우', '허니옐로우', '믹스'] }
      ]
    },
    {
      num: 13,
      id: 'premium-diffuser-500ml',
      name: '21도 프리미엄 디퓨저 500ml 리필 2개 + 리드스틱 10개',
      category: '개업·방문선물',
      price: 27900,
      original: 35000,
      discount: 20,
      badge: '인기',
      badgeClass: 'hot',
      image: 'assets/product-13-premium-diffuser-500ml.jpg',
      short: '15가지 향 중 고르는 500ml 대용량 리필 2개와 리드스틱 10개를 함께 담은 디퓨저 세트.',
      points: [
        '500ml 대용량 리필 2개 + 리드스틱 10개 구성',
        '다우니 · 클린코튼 · 블랙체리 등 15가지 향 선택',
        '개업·방문 감사 선물, 집들이·상담 사은품으로 추천',
        '단체 주문은 문자 문의 환영'
      ],
      keywords: ['디퓨저', '방향제', '선물세트', '개업선물', '답례품', '방문선물', '500ml', '리필', '리드스틱', '집들이', '사은품'],
      optionGroups: [
        { label: '향', values: ['다우니', '라벤다', '라일락블라썸', '라임바질만다린', '레몬라벤다', '미드나잇자스민', '베이비파우더', '블랙체리', '아카시아플로스', '유칼립투스', '잉글리쉬페어앤프리지아', '클린코튼', '프레쉬듀', '화이트머스크', '화이트피치'] }
      ]
    },
    {
      num: 14,
      id: 'stainless-tumbler',
      name: '304 스텐 손잡이 텀블러 350ml (5컬러)',
      category: '개업·방문선물',
      price: 11900,
      original: 16000,
      discount: 26,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-14-stainless-tumbler.jpg',
      short: '뚜껑에 손잡이가 달린 304 스테인리스 보온·보냉 텀블러 350ml.',
      points: [
        '304 스테인리스 재질의 보온·보냉 진공 텀블러 350ml',
        '뚜껑에 손잡이가 있어 들고 다니기 편리',
        '블루 · 레드 · 블랙 · 아이보리 · 그레이 5가지 컬러',
        '방문 감사 선물·답례품·상담 사은품으로 추천 (단체 주문 문자 문의 환영)'
      ],
      keywords: ['텀블러', '보온병', '보냉', '스텐텀블러', '304', '350ml', '개업선물', '답례품', '방문선물', '사은품', '선물세트'],
      optionGroups: [
        { label: '컬러', values: ['블루', '레드', '블랙', '아이보리', '그레이'] }
      ]
    },
    {
      num: 15,
      id: 'handcream-5set',
      name: '네이처 스킨 핸드크림 5종세트 (선물 포장)',
      category: '개업·방문선물',
      price: 9900,
      original: 13000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-15-handcream-5set.jpg',
      short: '플라워 패키지에 담긴 핸드크림 5종세트, 부담 없이 건네는 방문 선물.',
      points: [
        '핸드크림 5종이 한 박스에 담긴 선물 세트',
        '플라워 디자인의 케이스로 포장되어 그대로 건네기 좋음',
        '방문 감사 선물·개업 답례품·상담 사은품으로 추천',
        '단체 주문은 문자 문의 환영'
      ],
      keywords: ['핸드크림', '선물세트', '개업선물', '답례품', '방문선물', '사은품', '5종세트', '화장품', '단체주문'],
      optionGroups: [
        { label: '구성', values: ['핸드크림 5종세트'] }
      ]
    },
    {
      num: 35,
      id: 'portable-toothbrush-sterilizer',
      name: '프리쉐 TS700 2세대 휴대용 칫솔살균기 (블루·핑크)',
      category: '개업·방문선물',
      price: 21900,
      original: 29000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-35-portable-toothbrush-sterilizer.jpg',
      short: 'UV 살균·건조를 담은 휴대용 칫솔살균기, 방문 사은품·답례품으로 좋은 실속 선물.',
      points: [
        '프리쉐 TS700 2세대 휴대용 칫솔살균기',
        'UV 살균과 건조 기능을 담은 케이스형 칫솔살균기',
        'USB 충전과 건전지 사용이 모두 가능',
        '블루 · 핑크 2컬러 / 방문 감사 선물·개업 답례품·상담 사은품 추천 (단체 주문 문자 문의 환영)'
      ],
      keywords: ['칫솔살균기', '휴대용', '프리쉐', 'TS700', '방문선물', '개업선물', '답례품', '사은품', '선물', 'UV', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['블루', '핑크'] }
      ]
    },
    {
      num: 36,
      id: 'long-umbrella-rain-cover',
      name: '프리미엄 16K 파스텔 장우산 (빗물받이 커버 일체형)',
      category: '개업·방문선물',
      price: 15900,
      original: 21000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-36-long-umbrella-rain-cover.jpg',
      short: '빗물받이 커버가 달린 16K 장우산, 차량·현관에 두기 좋은 실속 선물.',
      points: [
        '프리미엄 16K 파스텔 장우산 (빗물받이 커버 일체형)',
        '우산을 접어 커버로 감싸 물기 걱정을 줄여 주는 차량용 장우산',
        '블랙 · 네이비 · 그레이 · 화이트 · 핑크 · 연그린 · 다크그린 7컬러',
        '방문 감사 선물·개업 답례품·상담 사은품 추천 (단체 주문 문자 문의 환영)'
      ],
      keywords: ['장우산', '우산', '자바라우산', '빗물받이', '16K', '방문선물', '개업선물', '답례품', '사은품', '선물', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '네이비', '그레이', '화이트', '핑크', '연그린', '다크그린'] }
      ]
    },
    {
      num: 37,
      id: 'mug-gift-set-4p',
      name: '예쁜 본차이나 머그컵 4P 선물세트',
      category: '개업·방문선물',
      price: 18900,
      original: 25000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-37-mug-gift-set-4p.jpg',
      short: '본차이나 도자기 머그컵 4개 한 세트, 집들이·방문 답례품으로 좋은 선물세트.',
      points: [
        '예쁜 본차이나 도자기 머그컵 4P 선물세트',
        '머그컵 4개가 한 세트로 담긴 선물용 구성',
        '커피·차·물컵으로 두루 쓰는 실용적인 사은품',
        '방문 감사 선물·개업 답례품·상담 사은품 추천 (단체 주문 문자 문의 환영)'
      ],
      keywords: ['머그컵', '머그컵세트', '선물세트', '본차이나', '도자기', '방문선물', '개업선물', '답례품', '사은품', '커피잔', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['본차이나 머그 4P 세트'] }
      ]
    },
    {
      num: 38,
      id: 'kitchen-towel-6roll',
      name: '크리넥스 키친타올 135매 x 6롤',
      category: '개업·방문선물',
      price: 23900,
      original: 30000,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-38-kitchen-towel-6roll.jpg',
      short: '크리넥스 키친타올 135매 6롤, 주방·방문 사은품으로 실속 있는 답례품.',
      points: [
        '크리넥스 키친타올 135매 × 6롤',
        '물기와 기름기를 흡수하는 주방용 페이퍼타올',
        '집들이·개업·방문 감사 선물로 부담 없는 실속 답례품',
        '방문 감사 선물·개업 답례품·상담 사은품 추천 (단체 주문 문자 문의 환영)'
      ],
      keywords: ['키친타올', '키친타월', '주방타올', '페이퍼타올', '방문선물', '개업선물', '답례품', '사은품', '선물', '크리넥스', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['135매 x 6롤'] }
      ]
    },
    {
      num: 4,
      id: 'winter-vest',
      name: '양털안감 겨울 패딩조끼',
      category: '겨울의류·방한',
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
        '블랙 · 그레이 2컬러 / 3XL(95-100) · 4XL(105) · 5XL(110) 사이즈',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['겨울', '조끼', '패딩조끼', '패딩', '양털', '의류', '방한', '보온'],
      optionGroups: [
        { label: '색상', values: ['블랙', '그레이'] },
        { label: '사이즈', values: ['3XL(95-100)', '4XL(105)', '5XL(110)'] }
      ],
      isClothing: true
    },
    {
      num: 16,
      id: 'fleece-hood-zipup',
      name: '웜코어 오버핏 기모 후드집업 (블랙·연그레이)',
      category: '겨울의류·방한',
      price: 11900,
      original: 16000,
      discount: 26,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-16-fleece-hood-zipup.jpg',
      short: '도톰한 기모 안감으로 겨울까지 입는 오버핏 후드집업.',
      points: [
        '도톰한 기모 안감이 들어간 겨울용 오버핏 후드집업',
        '블랙 · 연그레이 2컬러 / 95 · 100 · 105 사이즈',
        '지퍼 타입으로 아우터·이너로 두루 활용',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['후드집업', '기모', '겨울', '후드', '집업', '맨투맨', '의류', '방한', '오버핏', '웜코어'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '연그레이'] },
        { label: '사이즈', values: ['95', '100', '105'] }
      ],
      isClothing: true
    },
    {
      num: 17,
      id: 'fleece-jacket',
      name: '온기고정 양털 기모 플리스 집업 자켓 (4컬러)',
      category: '겨울의류·방한',
      price: 17900,
      original: 23000,
      discount: 22,
      badge: '시즌특가',
      badgeClass: 'season',
      image: 'assets/product-17-fleece-jacket.jpg',
      short: '보송한 양털 기모 안감의 플리스 집업 자켓.',
      points: [
        '보송보송한 양털 기모(플리스) 소재로 체온을 포근하게 지켜주는 집업 자켓',
        '블루 · 그린 · 블랙 · 그레이 4컬러',
        '사이즈 105(4XL) · 110(5XL)',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['플리스', '후리스', '집업', '양털', '기모', '자켓', '겨울', '방한', '의류', '뽀글이'],
      optionGroups: [
        { label: '컬러', values: ['블루', '그린', '블랙', '그레이'] },
        { label: '사이즈', values: ['105(4XL)', '110(5XL)'] }
      ],
      isClothing: true
    },
    {
      num: 18,
      id: 'winter-hood-neckwarmer',
      name: '남녀공용 겨울 방한 소프트 후드 넥워머 (4컬러)',
      category: '겨울의류·방한',
      price: 24900,
      original: 32000,
      discount: 22,
      badge: '시즌특가',
      badgeClass: 'season',
      image: 'assets/product-18-winter-hood-neckwarmer.jpg',
      short: '머리·목·얼굴을 한 번에 감싸는 소프트 기모 후드 넥워머.',
      points: [
        '모자와 목도리를 하나로 합친 후드형 넥워머(바라클라바)',
        '도톰하고 부드러운 방한 원단으로 머리·귀·목을 따뜻하게 보호',
        '아이보리 · 베이지 · 그레이 · 블랙 4컬러 / FREE 사이즈',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['넥워머', '목도리', '바라클라바', '후드넥워머', '방한', '겨울', '기모', '의류', '보온', '남녀공용'],
      optionGroups: [
        { label: '컬러', values: ['아이보리', '베이지', '그레이', '블랙'] },
        { label: '사이즈', values: ['FREE'] }
      ],
      isClothing: true
    },
    {
      num: 19,
      id: 'fleece-sweatshirt',
      name: 'LND 융기모 사계절 베이직 맨투맨 (블랙·그레이)',
      category: '겨울의류·방한',
      price: 14900,
      original: 20000,
      discount: 26,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-19-fleece-sweatshirt.jpg',
      short: '기모 안감을 더한 무지 라운드넥 맨투맨, 남녀공용 베이직 티셔츠.',
      points: [
        '도톰한 기모(융기모) 안감을 더한 방한용 베이직 맨투맨',
        '무지 라운드넥 디자인으로 남녀공용 데일리 착용에 좋음',
        '블랙 · 그레이 2컬러 / M-L · XL-2XL 사이즈',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['맨투맨', '기모', '융기모', '겨울', '티셔츠', '라운드넥', '남녀공용', '의류', '방한', '스웨트셔츠'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '그레이'] },
        { label: '사이즈', values: ['M-L', 'XL-2XL'] }
      ],
      isClothing: true
    },
    {
      num: 20,
      id: 'winter-touch-gloves',
      name: '남녀공용 터치 기모 방한 장갑 (1켤레)',
      category: '겨울의류·방한',
      price: 11900,
      original: 16000,
      discount: 26,
      badge: '시즌특가',
      badgeClass: 'season',
      image: 'assets/product-20-winter-touch-gloves.jpg',
      short: '스마트폰 터치가 되는 기모 안감 방한 장갑, 남성용·여성용 1켤레.',
      points: [
        '기모 안감으로 따뜻하게, 손가락 터치가 가능한 겨울 스포츠·등산 장갑',
        '남성용 L · 여성용 M 두 가지 사이즈 (1켤레)',
        '색상은 임의 발송됩니다',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['장갑', '방한장갑', '터치장갑', '기모장갑', '겨울장갑', '등산장갑', '스포츠장갑', '의류', '방한'],
      optionGroups: [
        { label: '사이즈', values: ['M (여성용)', 'L (남성용)'] }
      ],
      isClothing: true
    },
    {
      num: 21,
      id: 'trapper-hat',
      name: '귀덮개 방한모자 군밤모자 (네이비·그레이)',
      category: '겨울의류·방한',
      price: 15900,
      original: 21000,
      discount: 24,
      badge: '시즌특가',
      badgeClass: 'season',
      image: 'assets/product-21-trapper-hat.jpg',
      short: '귀와 목까지 감싸는 털 안감 귀덮개 방한모자.',
      points: [
        '귀를 덮어 주는 귀달이 디자인에 보온 안감을 넣은 올인원 방한모자',
        '겨울 등산·낚시·출퇴근에 쓰기 좋은 털모자',
        '네이비 · 그레이 2컬러 / FREE 사이즈',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['방한모자', '귀덮개', '귀달이모자', '군밤모자', '털모자', '비니', '겨울모자', '의류', '방한'],
      optionGroups: [
        { label: '컬러', values: ['네이비', '그레이'] }
      ],
      isClothing: true
    },
    {
      num: 22,
      id: 'fleece-slipper-socks',
      name: '융털 보온덧신 수면양말 (차콜·블랙)',
      category: '겨울의류·방한',
      price: 10900,
      original: 15000,
      discount: 27,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-22-fleece-slipper-socks.jpg',
      short: '융털 안감으로 발을 감싸는 보온 수면양말·덧신.',
      points: [
        '융털(플리스) 안감이 들어간 보온덧신형 수면양말',
        '집에서 덧신·양말처럼 신기 좋은 발싸개 타입',
        '차콜 · 블랙 2컬러',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['수면양말', '보온덧신', '덧신', '양말', '융털', '방한양말', '발싸개', '겨울', '방한', '의류'],
      optionGroups: [
        { label: '컬러', values: ['차콜', '블랙'] }
      ],
      isClothing: true
    },
    {
      num: 23,
      id: 'padded-winter-shoes',
      name: 'GM 패딩 방한화 남녀공용 (털 안감)',
      category: '신발·방한화',
      price: 16900,
      original: 22000,
      discount: 23,
      badge: '인기',
      badgeClass: 'hot',
      image: 'assets/product-23-padded-winter-shoes.jpg',
      short: '털 안감을 넣은 가벼운 패딩 방한화, 남녀 모두 사이즈 선택.',
      points: [
        '보송한 털 안감을 넣은 패딩 소재 방한화',
        '여성 36~40(블랙·와인) / 남성 40~44(블랙·그레이) 사이즈',
        '가벼운 패딩 소재로 겨울 등원·출근·산책에 편하게 신기 좋음',
        '신발 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다 (사이즈 교환 시에도 동일)'
      ],
      keywords: ['방한화', '패딩방한화', '털신발', '패딩신발', '겨울신발', '방한운동화', '털안감', '신발', '방한'],
      optionGroups: [
        { label: '옵션', values: ['여성 블랙 36','여성 블랙 37','여성 블랙 38','여성 블랙 39','여성 블랙 40','여성 와인 36','여성 와인 37','여성 와인 38','여성 와인 39','여성 와인 40','남성 블랙 40','남성 블랙 41','남성 블랙 42','남성 블랙 43','남성 블랙 44','남성 그레이 40','남성 그레이 41','남성 그레이 42','남성 그레이 43','남성 그레이 44'] }
      ],
      isClothing: true
    },
    {
      num: 24,
      id: 'suede-clog-slipper',
      name: '여성 스웨이드 버클 블로퍼 방한 슬리퍼',
      category: '신발·방한화',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-24-suede-clog-slipper.jpg',
      short: '스웨이드 소재에 버클 스트랩을 더한 여성용 방한 블로퍼.',
      points: [
        '스웨이드 소재에 버클 스트랩을 더한 겨울용 블로퍼 슬리퍼',
        '실내·외에서 편하게 신을 수 있는 데일리 방한화',
        '카멜 · 베이지 2컬러 / 36(230mm) · 38(240mm) · 39(245mm) · 40(250mm)',
        '신발 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다 (사이즈 교환 시에도 동일)'
      ],
      keywords: ['블로퍼', '방한슬리퍼', '털슬리퍼', '스웨이드', '버클', '여성신발', '겨울신발', '신발', '방한'],
      optionGroups: [
        { label: '컬러', values: ['카멜', '베이지'] },
        { label: '사이즈', values: ['36(230mm)', '38(240mm)', '39(245mm)', '40(250mm)'] }
      ],
      isClothing: true
    },
    {
      num: 25,
      id: 'fleece-lined-loafers',
      name: '모아 털안감 로퍼 (블랙·브라운·베이지)',
      category: '신발·방한화',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-25-fleece-lined-loafers.jpg',
      short: '털 안감을 넣어 겨울에도 따뜻한 데일리 로퍼.',
      points: [
        '기모(털) 안감을 넣어 겨울에도 따뜻하게 신는 로퍼',
        '블랙 · 브라운 · 베이지 3컬러 / 36(230)~40(250) 5가지 사이즈',
        '출근·외출 등 데일리 신발로 활용하기 좋은 기본 디자인',
        '신발 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다 (사이즈 교환 시에도 동일)'
      ],
      keywords: ['로퍼', '털안감', '기모로퍼', '방한로퍼', '겨울로퍼', '털신발', '신발', '방한', '데일리'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '브라운', '베이지'] },
        { label: '사이즈', values: ['36(230)', '37(235)', '38(240)', '39(245)', '40(250)'] }
      ],
      isClothing: true
    },
    {
      num: 46,
      id: 'silicone-bib-2p',
      name: '르메이어 실리콘 방수 턱받이 2P 세트 (KC)',
      category: '유아·아동용품',
      price: 12900,
      original: 18000,
      discount: 28,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-46-silicone-bib-2p.jpg',
      short: '실리콘 100% 방수 턱받이 2개 세트, 넓은 포켓과 6단계 목 조절로 이유식·식사 때 든든해요.',
      points: [
        '르메이어 실리콘 방수 턱받이 2P 세트 (같은 디자인 2개입)',
        '실리콘 100% · 넓은 포켓 · 6단계 목 사이즈 조절 · 20.5 × 30cm (목둘레 30~40cm)',
        '어린이제품 공급자적합성확인(KC) 완료 · 베이지래빗 · 블루베어 · 핑크플라워 3디자인',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['턱받이', '실리콘턱받이', '아기턱받이', '유아턱받이', '이유식턱받이', '방수턱받이', 'KC', '유아용품', '육아용품', '유아·아동용품'],
      optionGroups: [
        { label: '디자인', values: ['베이지래빗 2개입', '블루베어 2개입', '핑크플라워 2개입'] }
      ]
    },
    {
      num: 47,
      id: 'kids-fleece-muffler',
      name: 'KC인증 뽀글이 유아 끼우는 목도리 (9컬러)',
      category: '유아·아동용품',
      price: 11900,
      original: 16000,
      discount: 26,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-47-kids-fleece-muffler.jpg',
      short: '보송보송한 뽀글이 원단의 유아용 끼우는 목도리, KC 인증 받은 안전한 겨울 목 보온용품.',
      points: [
        'KC 인증 완료 뽀글이 유아 끼우는 목도리 (1개)',
        '한쪽 끝을 고리에 끼워 간편하게 착용하는 넥워머형 목도리',
        '보송보송한 뽀글이(플리스) 원단으로 목 주변을 따뜻하게',
        '피치 · 블루 · 화이트 · 옐로우 · 연핑크 · 퍼플 · 체리핑크 · 브라운 · 레드 9컬러'
      ],
      keywords: ['유아목도리', '아동목도리', '끼우는목도리', '뽀글이목도리', '넥워머', '머플러', 'KC인증', '겨울', '방한', '유아용품', '유아·아동용품'],
      optionGroups: [
        { label: '컬러', values: ['피치', '블루', '화이트', '옐로우', '연핑크', '퍼플', '체리핑크', '브라운', '레드'] }
      ]
    },
    {
      num: 48,
      id: 'magnetic-block-64pcs',
      name: 'KC인증 자석블럭 64pcs (테마 선택)',
      category: '유아·아동용품',
      price: 21900,
      original: 29000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-48-magnetic-block-64pcs.jpg',
      short: 'KC 안전확인을 받은 자석블럭 64피스, 픽셀 감성 테마로 쌓고 조립하는 두뇌발달 놀이.',
      points: [
        'KC 안전확인 신고 완료 자석블럭 64pcs (안전확인 신고번호 CB064R2424-5001)',
        '자석으로 붙여 원하는 모양으로 쌓고 조립하는 입체 블록 놀이',
        '혼합·금·나무판·나뭇잎·다이아·마그마·모래·물·우드·잔디·조약돌·철·흙길·흙·벽돌·스톤·스노우 17가지 테마',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['자석블럭', '자석블록', '블록', '블럭', '장난감', 'KC인증', '쌓기놀이', '조립놀이', '아동장난감', '유아·아동용품'],
      optionGroups: [
        { label: '테마', values: ['혼합(64p)', '금(64p)', '나무판(64p)', '나뭇잎(64p)', '다이아(64p)', '마그마(64p)', '모래(64p)', '물(64p)', '우드(64p)', '잔디(64p)', '조약돌(64p)', '철(64p)', '흙길(64p)', '흙(64p)', '벽돌(64p)', '스톤(64p)', '스노우(64p)'] }
      ]
    },
    {
      num: 49,
      id: 'peach-squishy',
      name: 'KC인증 복숭아 크런치 말랑이 (촉감놀이)',
      category: '유아·아동용품',
      price: 13900,
      original: 19000,
      discount: 27,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-49-peach-squishy.jpg',
      short: '말랑말랑 쫀득한 복숭아 모양 말랑이, KC 안전확인을 받은 촉감놀이 스트레스 해소 장난감.',
      points: [
        'KC 안전확인 완료 복숭아 크런치 슬랑이 말랑이 (8세 이상)',
        '손안에 쏙 들어오는 복숭아 모양, 말랑하고 쫀득한 촉감',
        '촉감놀이·스트레스 해소·선물용 미니 장난감',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['말랑이', '슬랑이', '촉감놀이', '스트레스볼', '복숭아', '장난감', 'KC인증', '아동장난감', '미니장난감', '유아·아동용품'],
      optionGroups: [
        { label: '구성', values: ['복숭아 말랑이 1개'] }
      ]
    },
    {
      num: 50,
      id: 'duck-bubble-gun',
      name: 'KC인증 듀얼모드 꼬마오리 자동 버블건',
      category: '유아·아동용품',
      price: 15900,
      original: 21000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-50-duck-bubble-gun.jpg',
      short: '버튼 하나로 비눗방울이 회오리처럼 쏟아지는 꼬마오리 자동 버블건, 버블액과 AA건전지까지 한 구성.',
      points: [
        'KC 인증 듀얼모드 꼬마오리 자동 버블건 (버블건 + 버블액 1개 + AA건전지 3개)',
        '5구 스핀 회오리 버블 — 1버튼 비눗방울 발사, 2버튼 LED 불빛 + 비눗방울 발사',
        '머리 위 꼬마오리 장식, 5분에 약 10,000개 비눗방울',
        '제품안전확인 신고 CB063R10615-3001 · 전자파적합성 MSIP-REI-3HY-Bubblegun-1'
      ],
      keywords: ['버블건', '비눗방울', '비누방울', '자동버블건', '꼬마오리', '장난감', 'KC인증', '야외놀이', '어린이장난감', '유아·아동용품'],
      optionGroups: [
        { label: '구성', values: ['꼬마오리 버블건 세트'] }
      ]
    },
    {
      num: 51,
      id: 'ribbon-hand-towel',
      name: '리본 핸드타올 답례품 세트 (3컬러)',
      category: '개업·방문선물',
      price: 11900,
      original: 16000,
      discount: 26,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-51-ribbon-hand-towel.jpg',
      short: '리본으로 곱게 포장한 핸드타올 1P 세트, 개업·방문 답례품으로 부담 없이 나눠 주기 좋아요.',
      points: [
        '리본 포장된 핸드타올 1P 답례품 세트',
        '그린리본 · 블루리본 · 핑크리본 3컬러 중 선택',
        '개업·집들이·행사 방문 답례품으로 활용하기 좋은 선물 포장',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['수건', '타올', '핸드타올', '답례품', '리본수건', '선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '리본 컬러', values: ['그린리본 세트', '블루리본 세트', '핑크리본 세트'] }
      ]
    },
    {
      num: 52,
      id: 'towel-2p-gift-set',
      name: '타올 2P 수건 답례품 세트 (4컬러)',
      category: '개업·방문선물',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-52-towel-2p-gift-set.jpg',
      short: '세면타올 2장을 한 세트로 묶은 답례품 세트 — 그레이·베이지와 브라운·퍼플 4가지 조합.',
      points: [
        '세면타올 2P(2장) 세트 답례품',
        '그레이브라운 · 그레이퍼플 · 베이지브라운 · 베이지퍼플 4컬러 조합',
        '개업·이사·행사 방문 답례용으로 실용적인 구성',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['수건', '타올', '세면타올', '2P', '답례품', '수건세트', '선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['그레이브라운', '그레이퍼플', '베이지브라운', '베이지퍼플'] }
      ]
    },
    {
      num: 53,
      id: 'classic-woodball-diffuser',
      name: '클래식 우드볼 디퓨저 200ml (3가지 향)',
      category: '개업·방문선물',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-53-classic-woodball-diffuser.jpg',
      short: '우드볼 캡과 리드스틱이 어울리는 200ml 클래식 디퓨저, 거실·현관·화장실에 은은하게 퍼지는 향.',
      points: [
        '200ml 대용량 클래식 우드볼 디퓨저',
        '스위트 피톤치드 · 허니 블랙체리 · 화이트 라벤더 3가지 향',
        '거실·현관·화장실·사무실에 두기 좋은 인테리어 방향제',
        '집들이·개업·방문 선물로 좋은 디퓨저 / 낱개 구매 상품'
      ],
      keywords: ['디퓨저', '방향제', '우드볼', '클래식', '200ml', '인테리어', '집들이', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '향', values: ['스위트 피톤치드', '허니 블랙체리', '화이트 라벤더'] }
      ]
    },
    {
      num: 54,
      id: 'mini-diffuser-50ml-set',
      name: '미니 디퓨저 50ml+10ml 세트 (6가지 향·개별 포장)',
      category: '개업·방문선물',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-54-mini-diffuser-50ml-set.jpg',
      short: '작은 선물 박스에 담긴 미니 디퓨저 50ml + 리필 10ml 세트, 개별 포장으로 답례품에 딱.',
      points: [
        '미니 디퓨저 50ml + 10ml 리필 세트, 개별 포장',
        '라벤더 · 블랙체리 · 레드프룻 · 클린코튼 · 그린애플 · 코블러섬 6가지 향',
        '개업·방문 답례품, 집들이 선물로 나눠 주기 좋은 구성',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['디퓨저', '미니디퓨저', '방향제', '세트', '개별포장', '답례품', '선물', '집들이', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '향', values: ['라벤더', '블랙체리', '레드프룻', '클린코튼', '그린애플', '코블러섬'] }
      ]
    },
    {
      num: 55,
      id: 'lucky-pouch-gypsum-4p',
      name: '복주머니 4p 석고방향제 세트 (2디자인·4향)',
      category: '개업·방문선물',
      price: 15900,
      original: 21000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-55-lucky-pouch-gypsum-4p.jpg',
      short: '금빛 주머니에 담긴 복(福) 모양 석고방향제 4개 세트, 개업·신년 답례품으로 좋아요.',
      points: [
        '복주머니/글자모양 2가지 디자인 × 4가지 향',
        '탐다오 · 라튤립 · 모하비 고스트 · No5 4가지 향',
        '차량·옷장·원룸·현관에 두기 좋은 석고방향제 4p 세트',
        '개업·신년 행사·집들이 선물 / 낱개 구매 상품'
      ],
      keywords: ['석고방향제', '복주머니', '방향제', '4p', '개업선물', '신년', '집들이', '답례품', '선물', '개업·방문선물'],
      optionGroups: [
        { label: '디자인', values: ['복주머니', '글자모양'] },
        { label: '향', values: ['탐다오', '라튤립', '모하비 고스트', 'No5'] }
      ]
    },
    {
      num: 56,
      id: 'aroma-glass-candle-3p',
      name: '아로마 글라스캔들 3종 세트 (선물 포장)',
      category: '개업·방문선물',
      price: 22900,
      original: 30000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-56-aroma-glass-candle-3p.jpg',
      short: '라벤더·유칼립투스·블랙체리 3가지 향의 글라스 캔들 세트, 선물용 핑크 박스에 담아 드려요.',
      points: [
        '라벤더 · 유칼립투스 · 블랙체리 3가지 아로마 글라스캔들 세트',
        '개별 유리컵 향초 3개 + 선물 포장 박스 구성',
        '침실·욕실·거실 무드 향초로, 개업·집들이 선물로 좋아요',
        '국내 제조 아로마 향초 / 낱개 구매 상품'
      ],
      keywords: ['캔들', '향초', '아로마', '글라스캔들', '선물세트', '개업선물', '집들이', '방향제', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['아로마 글라스캔들 3종 세트'] }
      ]
    },
    {
      num: 57,
      id: 'handwash-2-type-set',
      name: '아이깨끗해 핸드워시 2종 세트 (블루밍퍼플·순 파우더향 250ml)',
      category: '개업·방문선물',
      price: 18900,
      original: 25000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-57-handwash-2-type-set.jpg',
      short: '향긋한 블루밍퍼플과 보송보송 순 파우더향 250ml 두 병을 한 세트로 묶은 실속 핸드워시.',
      points: [
        '아이깨끗해 핸드워시 블루밍퍼플 250ml + 순 파우더향 250ml 각 1개(총 2개)',
        '개업·매장 화장실·집들이 답례용으로 실속 있는 손세정제 세트',
        '포밍 타입 거품 핸드워시로 매일 부담 없이 사용',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['핸드워시', '손세정제', '물비누', '아이깨끗해', '세트', '답례품', '선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['블루밍퍼플 250ml + 순 파우더향 250ml'] }
      ]
    },
    {
      num: 58,
      id: 'soki-dishcloth-soap-3p',
      name: '소키 행주전용비누 3개 세트 (무궁화비누)',
      category: '개업·방문선물',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-58-soki-dishcloth-soap-3p.jpg',
      short: '행주·설거지용으로 쓰는 무궁화 향 주방 비누 3개 세트, 집들이·개업 답례에 실용적이에요.',
      points: [
        '소키 행주전용비누(향균비누·무궁화비누) 3개 세트',
        '행주 세척·주방 설거지에 쓰기 좋은 주방 전용 비누',
        '실용적인 생활 꿀템 답례품·집들이 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['주방비누', '행주비누', '비누', '설거지비누', '무궁화비누', '답례품', '집들이', '선물', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['행주전용비누 3개'] }
      ]
    },
    {
      num: 59,
      id: 'aroma-bath-salt-set',
      name: '아로마 롤온 배스솔트 2종 세트 (라벤더)',
      category: '개업·방문선물',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-59-aroma-bath-salt-set.jpg',
      short: '라벤더 배스솔트와 아로마 롤온을 함께 담은 힐링 목욕 선물 세트.',
      points: [
        '아로마 롤온 + 배스솔트 2종 입욕제 세트 (라벤더 세트)',
        '반신욕·족욕·샤워 후 바디 케어에 쓰는 홈스파 선물',
        '마사지·집들이·개업·감사 답례품으로 좋은 릴렉싱 세트',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['입욕제', '배스솔트', '아로마', '롤온', '목욕', '홈스파', '선물세트', '개업선물', '집들이', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '세트', values: ['라벤더 세트'] }
      ]
    },
    {
      num: 60,
      id: 'gold-mug-2p-set',
      name: '골드 머그 2P 머그컵 세트 (도트·스트라이프)',
      category: '개업·방문선물',
      price: 19900,
      original: 27000,
      discount: 26,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-60-gold-mug-2p-set.jpg',
      short: '포인트 도트와 네이비 스트라이프 2가지 디자인, 골드 손잡이와 골드 바닥이 고급스러운 머그컵 2P.',
      points: [
        '도트 패턴 머그 + 스트라이프 패턴 머그 2P 세트',
        '골드 손잡이·골드 바닥 포인트로 카페 분위기 연출',
        '커피·차·우유 등 홈카페 머그컵으로, 부부·커플 선물로 좋아요',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['머그컵', '머그', '2P', '골드머그', '커피잔', '홈카페', '선물세트', '집들이', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['도트 1P + 스트라이프 1P (2P 세트)'] }
      ]
    },
    {
      num: 61,
      id: 'tyeso-mini-tumbler-300',
      name: 'TYESO 초경량 스텐 미니 텀블러 300ml (4컬러)',
      category: '개업·방문선물',
      price: 18900,
      original: 25000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-61-tyeso-mini-tumbler-300.jpg',
      short: '가볍게 들고 다니기 좋은 300ml 스테인리스 미니 텀블러, 그린·핑크·화이트·블랙 4컬러.',
      points: [
        'TYESO 초경량 스텐 미니 텀블러 300ml',
        '그린 · 핑크 · 화이트 · 블랙 4컬러 중 선택',
        '산책·러닝·출근길에 들기 좋은 슬림 사이즈 보온보냉 텀블러',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['텀블러', '미니텀블러', '스텐텀블러', '300ml', '보온병', 'TYESO', '타이소', '선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['그린', '핑크', '화이트', '블랙'] }
      ]
    },
    {
      num: 62,
      id: 'kitchenart-gold-thermos-350',
      name: '키친아트 골드스텐 보냉보온병 350ml',
      category: '개업·방문선물',
      price: 15900,
      original: 21000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-62-kitchenart-gold-thermos-350.jpg',
      short: '골드 컬러 바디의 키친아트 350ml 보냉·보온병, 선물 박스 포장으로 개업·집들이 선물에 좋아요.',
      points: [
        '키친아트 라팔 골드스텐 보냉보온병 350ml',
        '골드 메탈 바디에 브라운 캡이 어울리는 선물용 텀블러',
        '커피·차·물을 따뜻하게 또는 시원하게 휴대',
        '개별 선물 박스 포장 / 낱개 구매 상품'
      ],
      keywords: ['보온병', '보냉병', '텀블러', '키친아트', '350ml', '골드', '선물', '개업선물', '집들이', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['골드스텐 보냉보온병 350ml'] }
      ]
    },
    {
      num: 63,
      id: 'icheon-ceramic-tea-set',
      name: '이천도자기 이중시유 꼬마 다기 세트',
      category: '개업·방문선물',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-63-icheon-ceramic-tea-set.jpg',
      short: '이천도자기 특유의 유약 맛이 살아있는 꼬마 다기 1조 — 전통 찻잔 선물로 손색없어요.',
      points: [
        '이천도자기 이중시유 꼬마 다기 1조 세트',
        '덮개(뚜껑) · 잔 · 거름망 · 받침 구성',
        '차·대추차·도라지차 등 전통차를 즐기기 좋은 선물용 다기',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['다기', '도자기', '이천도자기', '찻잔', '전통찻잔', '선물', '다기세트', '개업선물', '집들이', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['꼬마 다기 1조 (덮개·잔·거름망·받침)'] }
      ]
    },
    {
      num: 64,
      id: 'silicone-zipper-bag-3set',
      name: 'TGL 다회용 실리콘 화이트 지퍼백 3종 세트 (500·1000·1500ml)',
      category: '개업·방문선물',
      price: 15900,
      original: 21000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-64-silicone-zipper-bag-3set.jpg',
      short: '냉장고·냉동실 정리에 좋은 다회용 실리콘 지퍼백 3가지 용량 세트.',
      points: [
        'TGL 다회용 실리콘 화이트 지퍼백 3종 (500ml · 1000ml · 1500ml)',
        '냉장·냉동 보관, 식재료 소분·밀키트 정리에 좋은 실리콘 지퍼백',
        '씻어서 여러 번 쓰는 다회용이라 집들이·개업 답례품으로 실용적',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['실리콘지퍼백', '지퍼백', '실리콘백', '냉장고정리', '주방용품', '다회용', '선물', '집들이', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['화이트 3종 세트 (500ml·1000ml·1500ml)'] }
      ]
    },
    {
      num: 65,
      id: 'bunny-humidifier-usb',
      name: '무드등 겸용 USB 토끼 미니 가습기 (3컬러)',
      category: '개업·방문선물',
      price: 18900,
      original: 25000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-65-bunny-humidifier-usb.jpg',
      short: '귀여운 토끼 모양 미니 가습기 — USB 전원으로 책상·침실에서 쓰고 무드등으로도 켜요.',
      points: [
        '무드등 겸용 USB 토끼 미니 가습기',
        '옐로우 · 민트 · 핑크 3컬러 중 선택',
        '책상·침실 등 USB로 쓰기 좋은 미니 가습기',
        '개업·집들이 선물, 사무실 책상 소품으로 좋아요'
      ],
      keywords: ['미니가습기', '가습기', 'USB가습기', '무드등', '토끼', '선물', '집들이', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['옐로우', '민트', '핑크'] }
      ]
    },
    {
      num: 66,
      id: 'hand-mirror-stand',
      name: '빈티지 스탠드 손거울 (소)',
      category: '개업·방문선물',
      price: 13900,
      original: 19000,
      discount: 27,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-66-hand-mirror-stand.jpg',
      short: '탁상에 세워 두거나 손에 들고 쓰는 빈티지 스타일 스탠드 손거울, 화장대·욕실에 잘 어울려요.',
      points: [
        '스탠드로 세워 쓰거나 손에 들고 쓰는 2WAY 손거울 (소)',
        '빈티지한 골동·실버 프레임 디자인',
        '화장대·욕실·침실에 두기 좋은 미니 손거울',
        '개별 주머니 포장 / 낱개 구매 상품'
      ],
      keywords: ['손거울', '거울', '스탠드거울', '탁상거울', '빈티지', '화장대', '선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['손거울 스탠드 (소)'] }
      ]
    },
    {
      num: 67,
      id: 'rabbit-auto-umbrella',
      name: '토끼 자동 양우산 접이식 암막 우산 (UPF50+)',
      category: '개업·방문선물',
      price: 18900,
      original: 25000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-67-rabbit-auto-umbrella.jpg',
      short: '토끼 패턴이 사랑스러운 원터치 자동 접이식 우산, 자외선 차단 암막으로 양산 겸용.',
      points: [
        '토끼 자동 양우산 — 원터치 자동 접이식 우산',
        'UPF50+ 자외선 차단 + 암막 코팅으로 햇빛·비 모두 대비',
        '가방에 쏙 들어가는 접이식 사이즈',
        '집들이·개업·답례품으로 좋은 실용 선물 / 낱개 구매 상품'
      ],
      keywords: ['우산', '양산', '자동우산', '접이식우산', '암막우산', '토끼', 'UPF50', '선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['토끼 자동 양우산 (화이트)'] }
      ]
    },
    {
      num: 68,
      id: 'mesh-net-bag',
      name: '그물 네트백 장바구니 가방 (브라운·블랙)',
      category: '개업·방문선물',
      price: 13900,
      original: 19000,
      discount: 27,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-68-mesh-net-bag.jpg',
      short: '가볍게 들고 다니는 그물 네트 숄더백, 장바구니·쇼핑백·휴양지 가방으로 두루.',
      points: [
        '대용량 그물 네트백 장바구니 (숄더백 겸용)',
        '브라운 · 블랙 2컬러 중 선택',
        '시장·마트 장바구니, 쇼핑백, 여행·휴양지 가방으로 활용',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['장바구니', '네트백', '그물가방', '에코백', '숄더백', '가방', '쇼핑백', '선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['브라운', '블랙'] }
      ]
    },
    {
      num: 69,
      id: 'loveletter-wet-wipes-5',
      name: '러브레터 포켓 물티슈 20매 캡형 5개입',
      category: '개업·방문선물',
      price: 12900,
      original: 18000,
      discount: 28,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-69-loveletter-wet-wipes-5.jpg',
      short: '가방에 쏙 들어가는 20매 캡형 휴대용 물티슈 5개 세트, 방문 답례품으로 나눠 주기 좋아요.',
      points: [
        '러브레터 물티슈 20매 캡형 × 5개입',
        '도톰한 엠보싱 원단의 휴대용 포켓 물티슈',
        '카페·매장·행사·개업 답례품으로 나눠 주기 좋은 실속 구성',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['물티슈', '휴대용물티슈', '포켓물티슈', '20매', '캡형', '답례품', '선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['20매 캡형 5개입'] }
      ]
    },
    {
      num: 70,
      id: 'slim-powerbank-5000',
      name: '모디스 슬림핏 보조배터리 5000mAh (C타입 케이블·8핀 젠더 포함)',
      category: '개업·방문선물',
      price: 11900,
      original: 16000,
      discount: 26,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-70-slim-powerbank-5000.jpg',
      short: '얇고 가벼운 5000mAh 슬림 보조배터리 — C타입 케이블과 8핀 젠더까지 함께 들어요.',
      points: [
        '모디스 슬림핏 보조배터리 5000mAh',
        '타입-C 케이블 + 8핀 젠더 포함 구성',
        '가방·주머니에 쏙 들어가는 슬림 화이트 디자인',
        '사무실·개업·방문 선물로 좋은 실용 아이템 / 낱개 구매 상품'
      ],
      keywords: ['보조배터리', '5000mAh', '슬림', 'C타입', '8핀', '충전기', '선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['모디스 슬림핏 5000mAh (화이트)'] }
      ]
    },
    {
      num: 71,
      id: 'gap-phone-holder',
      name: '빈틈거치대 만능 스마트폰·태블릿 거치대',
      category: '개업·방문선물',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-71-gap-phone-holder.jpg',
      short: '침대·책상·선반 틈에 집게로 고정하는 관절형 거치대, 스마트폰과 태블릿을 자유로운 각도로.',
      points: [
        '빈틈거치대(뚝딱거치대) 만능 관절형 거치대',
        '침대 헤드·책상·선반 틈에 집게로 고정해 사용',
        '스마트폰·태블릿을 원하는 각도로 볼 수 있는 자유 관절 암',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['거치대', '스마트폰거치대', '태블릿거치대', '핸드폰거치대', '빈틈거치대', '침대거치대', '선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['빈틈거치대 (블랙)'] }
      ]
    },
    {
      num: 72,
      id: 'pastel-padding-homeshoes',
      name: 'LND 파스텔 패딩 홈슈즈 (털안감·실내화)',
      category: '개업·방문선물',
      price: 12900,
      original: 18000,
      discount: 28,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-72-pastel-padding-homeshoes.jpg',
      short: '푹신한 털안감과 파스텔 컬러 패딩의 겨울 실내화 — 사무실·집에서 따뜻하게.',
      points: [
        'LND 파스텔 패딩 홈슈즈 (생활방수·털안감 털실내화)',
        '여성 옐로우·핑크·그린 (S/M/L), 남성 그레이 (L/XL)',
        '사무실·거실·침실에서 신기 좋은 겨울 털실내화',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['홈슈즈', '실내화', '털슬리퍼', '슬리퍼', '방한화', '겨울', 'LND', '선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '타입·사이즈', values: ['여성 옐로우 S', '여성 옐로우 M', '여성 옐로우 L', '여성 핑크 S', '여성 핑크 M', '여성 핑크 L', '여성 그린 S', '여성 그린 M', '여성 그린 L', '남성 그레이 L', '남성 그레이 XL'] }
      ]
    },
    {
      num: 73,
      id: 'sherpa-blanket-150x100',
      name: '도톰한 양털담요 극세사 무릎담요 150×100 (3컬러)',
      category: '개업·방문선물',
      price: 15900,
      original: 21000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-73-sherpa-blanket-150x100.jpg',
      short: '두툼한 양털 극세사 담요 — 무릎담요·소파담요로 쓰기 좋은 150×100cm, 3컬러.',
      points: [
        '도톰한 양털담요 (이중원단 극세사) 150 × 100cm',
        '미드나잇블루 · 오트베이지 · 웜그레이 3컬러',
        '무릎담요·소파담요·사무실 쿠션담요로 쓰기 좋아요',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['담요', '무릎담요', '양털담요', '극세사담요', '블랭킷', '겨울', '선물', '집들이', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['미드나잇블루', '오트베이지', '웜그레이'] }
      ]
    },
    {
      num: 74,
      id: 'crystal-mood-lamp',
      name: '크리스탈 무드등 LED 테이블 램프',
      category: '개업·방문선물',
      price: 14900,
      original: 20000,
      discount: 26,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-74-crystal-mood-lamp.jpg',
      short: '크리스탈 컷이 빛을 반사하는 감성 무드등 — 침실·카페·거실 테이블 위에 두기 좋아요.',
      points: [
        '크리스탈 무드등 LED 테이블 조명',
        '켜면 은은한 주황빛이 퍼지는 감성 인테리어 램프',
        '침실·거실·카페 테이블, 집들이·개업 선물로 좋아요',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['무드등', 'LED', '조명', '램프', '크리스탈', '인테리어', '집들이', '개업선물', '선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['크리스탈 무드등'] }
      ]
    },
    {
      num: 75,
      id: 'lucky-pollack-hanging',
      name: '개업 액막이 명태 (중형)',
      category: '개업·방문선물',
      price: 16900,
      original: 22000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-75-lucky-pollack-hanging.jpg',
      short: '복을 부르는 개업·집들이 액막이 명태 — 현관이나 벽에 걸어 두는 전통 장식 선물.',
      points: [
        '개업·집들이 선물 액막이 명태 (중형)',
        '명태 모양 나무 장식에 밧줄을 감아 만든 전통 행운 장식',
        '현관·사무실·매장 벽에 걸어 두는 개업 축하 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['액막이', '명태', '개업선물', '집들이', '풍수', '장식', '현관', '행운', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '크기', values: ['중형'] }
      ]
    },
    {
      num: 76,
      id: 'shinwoo-induction-saucepan-18',
      name: '신우 인덕션 편수냄비 18cm (스텐 3중바닥)',
      category: '주방·식기류',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-76-shinwoo-induction-saucepan-18.jpg',
      short: '인덕션에서 쓰는 18cm 스텐 편수냄비 — 라면·찌개·국물 요리에 손이 자주 가는 크기예요.',
      points: [
        '신우 인덕션 편수냄비 18cm (IH 3중 스텐인리스)',
        '한 손으로 들기 좋은 편수형 — 라면·찌개·국물·이유식 요리에 활용',
        'IH 인덕션용 3중 스텐인리스 바닥 구조',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['인덕션냄비', '편수냄비', '냄비', '스텐냄비', '라면냄비', '18cm', '신우', '주방용품', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['편수냄비 18cm'] }
      ]
    },
    {
      num: 77,
      id: 'shinwoo-induction-casserole-20',
      name: '신우 인덕션 양수냄비 20cm (스텐 3중바닥)',
      category: '주방·식기류',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-77-shinwoo-induction-casserole-20.jpg',
      short: '양쪽 손잡이가 있어 들고 옮기기 편한 인덕션용 20cm 양수냄비.',
      points: [
        '신우 인덕션 양수냄비 20cm (IH 3중 스텐인리스)',
        '양쪽 손잡이로 국·찌개·스튜를 끓이고 옮기기 편한 20cm 크기',
        'IH 인덕션용 3중 스텐인리스 바닥 구조',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['인덕션냄비', '양수냄비', '냄비', '스텐냄비', '20cm', '신우', '주방용품', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['양수냄비 20cm'] }
      ]
    },
    {
      num: 78,
      id: 'shinwoo-induction-jeongol-20',
      name: '신우 인덕션 전골냄비 20cm (스텐 3중바닥)',
      category: '주방·식기류',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-78-shinwoo-induction-jeongol-20.jpg',
      short: '낮고 넓은 20cm 전골냄비 — 전골·샤브샤브·찌개를 냄비째 식탁에 올리기 좋아요.',
      points: [
        '신우 인덕션 전골냄비 20cm (IH 3중 스텐인리스)',
        '낮고 넓은 전골형 — 전골·샤브샤브·부대찌개·어묵탕용',
        'IH 인덕션용 3중 스텐인리스 바닥 구조',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['인덕션냄비', '전골냄비', '냄비', '스텐냄비', '20cm', '신우', '주방용품', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['전골냄비 20cm'] }
      ]
    },
    {
      num: 79,
      id: 'kitchenflower-induction-ramen-pot-16',
      name: '키친플라워 인덕션 라면냄비 16cm (뚜껑 포함)',
      category: '주방·식기류',
      price: 21900,
      original: 29000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-79-kitchenflower-induction-ramen-pot-16.jpg',
      short: '뚜껑까지 있는 16cm 라면냄비 — 1~2인 라면·찌개·곰솥 요리를 한 냄비로.',
      points: [
        '키친플라워 인덕션 라면냄비 16cm (유리 뚜껑 포함)',
        '1~2인 분량 라면·찌개·국물·곰솥 요기에 알맞은 크기',
        '검은 손잡이와 유리 뚜껑으로 물 끓는 것을 보며 조리',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['인덕션냄비', '라면냄비', '곰솥', '냄비', '스텐냄비', '16cm', '키친플라워', '주방용품', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['라면냄비 16cm (뚜껑 포함)'] }
      ]
    },
    {
      num: 80,
      id: 'shinwoo-induction-frying-pan-24',
      name: '신우 인덕션 프라이팬 24cm (세라믹 코팅)',
      category: '주방·식기류',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-80-shinwoo-induction-frying-pan-24.jpg',
      short: '인덕션에서 바로 쓰는 24cm 세라믹 코팅 프라이팬 — 계란·고기·볶음 요리용.',
      points: [
        '신우 인덕션 프라이팬 24cm (세라믹 코팅)',
        '인덕션에서 사용하는 베이지 세라믹 코팅 프라이팬',
        '계란프라이·고기구이·볶음 등 데일리 요리에 좋은 24cm',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['인덕션프라이팬', '프라이팬', '후라이팬', '인덕션후라이팬', '세라믹', '24cm', '신우', '주방용품', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['프라이팬 24cm'] }
      ]
    },
    {
      num: 81,
      id: 'ih-coated-wok-pan-24',
      name: '인덕션 겸용 자일란코팅 궁중팬 24cm',
      category: '주방·식기류',
      price: 25900,
      original: 34000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-81-ih-coated-wok-pan-24.jpg',
      short: '볶음·튀김에 좋은 24cm 궁중팬 — 인덕션 겸용 IH 자일란 코팅.',
      points: [
        '인덕션 겸용 IH 자일란코팅 궁중팬 24cm',
        '둥글고 깊은 궁중형 — 볶음밥·볶음요리·튀김에 활용',
        '자일란 코팅으로 눌어붙지 않는 후라이팬',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['인덕션궁중팬', '궁중팬', '후라이팬', '프라이팬', '인덕션후라이팬', '웍', '24cm', '주방용품', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['궁중팬 24cm'] }
      ]
    },
    {
      num: 82,
      id: 'seshin-induction-egg-pan-2gu',
      name: '세신 인덕션 2구 에그팬 (계란후라이팬)',
      category: '주방·식기류',
      price: 29900,
      original: 39000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-82-seshin-induction-egg-pan-2gu.jpg',
      short: '계란 2개를 한 번에 부치는 인덕션 2구 에그팬 — 아침 준비가 빨라져요.',
      points: [
        '세신 인덕션 에그팬 2구 (계란후라이팬)',
        '두 칸으로 계란프라이 2개를 동시에 조리',
        '인덕션에서 쓰는 블랙 코팅 2구 팬',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['에그팬', '인덕션에그팬', '계란후라이팬', '후라이팬', '프라이팬', '2구', '세신', '주방용품', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['2구'] }
      ]
    },
    {
      num: 83,
      id: 'jso-induction-frying-pan-28',
      name: 'JSO HOME 세라믹 인덕션 프라이팬 28cm',
      category: '주방·식기류',
      price: 36900,
      original: 48000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-83-jso-induction-frying-pan-28.jpg',
      short: '온 가족 요리에 넉넉한 28cm 세라믹 프라이팬 — 크림 컬러로 주방이 화사해져요.',
      points: [
        'JSO HOME 세라믹 PG 인덕션 프라이팬 28cm',
        '크림 컬러 세라믹 코팅으로 3~4인 가족 요리에 넉넉한 28cm',
        '인덕션 프라이팬 · 전골·부침·볶음까지 두루 사용',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['인덕션프라이팬', '프라이팬', '후라이팬', '인덕션후라이팬', '세라믹', '28cm', 'JSO', '주방용품', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['프라이팬 28cm'] }
      ]
    },
    {
      num: 84,
      id: 'bone-china-side-plate-4p',
      name: '본차이나 원찬기 4P 소형 찬기 세트',
      category: '주방·식기류',
      price: 11900,
      original: 16000,
      discount: 26,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-84-bone-china-side-plate-4p.jpg',
      short: '반찬·앞접시로 쓰기 좋은 본차이나 화이트 소형 찬기 4개 세트.',
      points: [
        '본차이나 원찬기 4P세트 소형 찬기 (화이트 도자기)',
        '반찬·앞접시·과일 접시로 두루 쓰는 4개 세트',
        '깨끗한 화이트 본차이나로 어떤 식탁과도 잘 어울림',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['도자기', '찬기', '원찬기', '앞접시', '접시', '4P', '본차이나', '그릇세트', '도자기세트', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['원찬기 소형 4P'] }
      ]
    },
    {
      num: 85,
      id: 'porcelain-rice-bowl-4p',
      name: '도자기 공기 4P 세트 (밥그릇)',
      category: '주방·식기류',
      price: 15900,
      original: 21000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-85-porcelain-rice-bowl-4p.jpg',
      short: '온 가족 밥그릇으로 좋은 화이트 도자기 공기 4개 세트.',
      points: [
        '도자기 공기 4P세트 (밥그릇)',
        '4인 가족이 함께 쓰기 좋은 화이트 도자기 공기 4개',
        '국그릇·찬기와 함께 세트로 맞추기 좋은 밥그릇',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['도자기', '공기', '밥그릇', '그릇세트', '4P', '도자기그릇', '그릇', '도자기세트', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['공기 4P'] }
      ]
    },
    {
      num: 86,
      id: 'icheon-ceramic-side-dish-4p',
      name: '이천도자기 찬기 소 4P 접시 세트',
      category: '주방·식기류',
      price: 13900,
      original: 19000,
      discount: 27,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-86-icheon-ceramic-side-dish-4p.jpg',
      short: '은은한 파스텔빛 이천도자기 소형 찬기 4개 세트 — 반찬 그릇으로 예뻐요.',
      points: [
        '이천도자기 찬기 소 4P세트 (도자기 접시)',
        '은은한 아이보리·핑크빛 도자기로 반찬을 더 맛있게 보여 주는 찬기',
        '밥상·손님상·집들이 선물로 좋은 이천도자기 그릇',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['도자기', '찬기', '이천도자기', '접시', '반찬그릇', '4P', '그릇세트', '도자기세트', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['찬기 소 4P'] }
      ]
    },
    {
      num: 87,
      id: 'stainless-rice-soup-bowl-set',
      name: '스텐 공기·대접 세트 (밥공기 + 국그릇)',
      category: '주방·식기류',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-87-stainless-rice-soup-bowl-set.jpg',
      short: '깨지지 않고 오래 쓰는 스테인리스 밥공기·국그릇 세트.',
      points: [
        '스텐 공기·대접 세트 (밥공기 + 국그릇)',
        '깨지지 않는 스테인리스 식기 — 아이·어르신·캠핑용으로도 실용적',
        '밥공기와 국그릇을 함께 구성한 스텐 식기세트',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['스텐식기', '식기세트', '스텐그릇', '밥공기', '국그릇', '대접', '스테인리스', '그릇세트', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['스텐 공기·대접 세트'] }
      ]
    },
    {
      num: 88,
      id: 'bone-china-udon-bowl-2p',
      name: '본차이나 도자기 우동기 면기 2P 세트',
      category: '주방·식기류',
      price: 21900,
      original: 29000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-88-bone-china-udon-bowl-2p.jpg',
      short: '우동·라면·국수를 담기 좋은 본차이나 면기 2개 세트.',
      points: [
        '본차이나 도자기 우동기 2P세트 (면기)',
        '라면·우동·국수·냉면을 담기 좋은 깊은 면기 2개',
        '담백한 화이트 본차이나로 홈카페·한 끼 식탁에 잘 어울림',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['식기세트', '면기', '우동기', '라면그릇', '도자기', '본차이나', '2P', '그릇세트', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['본차이나 우동기 2P'] }
      ]
    },
    {
      num: 89,
      id: 'kitchenart-kimchi-container-6l',
      name: '키친아트 초코 김치통 6L (밀폐용기)',
      category: '주방·식기류',
      price: 12900,
      original: 17000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-89-kitchenart-kimchi-container-6l.jpg',
      short: '김장 김치를 넉넉하게 담는 키친아트 6L 밀폐 김치통.',
      points: [
        '키친아트 초코 김치통 6L (밀폐용기)',
        '김장김치·겉절이·깍두기 보관에 좋은 6L 대용량',
        '밀폐 뚜껑으로 냉장고 냄새를 줄여 주는 김치 보관통',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['김치통', '김장김치통', '밀폐용기', '반찬통', '키친아트', '6L', '김장', '주방용품', '주방·식기류'],
      optionGroups: [
        { label: '용량', values: ['6L'] }
      ]
    },
    {
      num: 90,
      id: 'locknlock-kimchi-container-hpl815d',
      name: '락앤락 김치통 보관용기 HPL815D',
      category: '주방·식기류',
      price: 10900,
      original: 15000,
      discount: 27,
      badge: '가성비',
      badgeClass: 'hot',
      image: 'assets/product-90-locknlock-kimchi-container-hpl815d.jpg',
      short: '1만원대 락앤락 김치통 — 김치·반찬을 깔끔하게 밀폐 보관.',
      points: [
        '락앤락 김치통 보관용기 HPL815D',
        '김치·절임·반찬 보관에 좋은 밀폐 김치통',
        '사각형 디자인으로 냉장고 수납이 깔끔',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['김치통', '락앤락', '밀폐용기', '김치보관', '반찬통', '보관용기', '김장', '주방용품', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['락앤락 김치통 HPL815D'] }
      ]
    },
    {
      num: 91,
      id: 'stainless-airtight-container-2set',
      name: '스텐 밀폐용기 2종세트 (1000ml + 700ml)',
      category: '주방·식기류',
      price: 11900,
      original: 16000,
      discount: 26,
      badge: '가성비',
      badgeClass: 'hot',
      image: 'assets/product-91-stainless-airtight-container-2set.jpg',
      short: '스테인리스 밀폐용기 1000ml·700ml 2개 세트 — 냄새 걱정 적은 스텐 보관용기.',
      points: [
        '스텐 밀폐용기 2종세트 (1000ml + 700ml)',
        '스테인리스 바디로 반찬·재료·커피·원두 보관에 좋은 밀폐용기',
        '직접 여닫는 뚜껑으로 깔끔한 밀폐 보관',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['스텐밀폐용기', '밀폐용기', '스텐용기', '반찬통', '보관용기', '2종세트', '주방용품', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['1000ml + 700ml 2종세트'] }
      ]
    },
    {
      num: 92,
      id: 'dot-mug-2p-set',
      name: '골드도트 머그컵 2P 세트 (크림)',
      category: '주방·식기류',
      price: 10900,
      original: 15000,
      discount: 27,
      badge: '가성비',
      badgeClass: 'hot',
      image: 'assets/product-92-dot-mug-2p-set.jpg',
      short: '크림빛 바탕에 도트 패턴이 귀여운 머그컵 2개 세트 — 1만원대 선물용.',
      points: [
        '골드도트 머그세트 2P (머그컵 2개)',
        '크림 컬러에 도트 패턴이 들어간 따뜻한 머그컵',
        '커피·차·우유 홈카페 머그컵, 부부·집들이 선물로 부담 없음',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['머그컵', '머그', '2P', '도트머그', '홈카페', '커피잔', '선물세트', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['머그컵 2P (2개 세트)'] }
      ]
    },
    {
      num: 93,
      id: 'ceramic-mug-2p-500ml',
      name: '도자기 머그컵 2P 세트 500ml (다이아 패턴)',
      category: '주방·식기류',
      price: 14900,
      original: 20000,
      discount: 26,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-93-ceramic-mug-2p-500ml.jpg',
      short: '500ml 넉넉한 도자기 머그컵 2개 세트 — 다이아 패턴의 화이트 머그.',
      points: [
        '도자기 머그컵 세트 2P 500ml (화이트 다이아 패턴)',
        '한 잔에 든든한 500ml 대용량 도자기 머그컵 2개',
        '화이트 바탕에 검정 다이아 패턴으로 모던한 홈카페',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['머그컵', '머그', '2P', '도자기머그컵', '500ml', '홈카페', '커피잔', '선물세트', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['머그컵 2P (500ml × 2개)'] }
      ]
    },
    {
      num: 94,
      id: 'royal-yugwa-gift-set',
      name: '궁중한과 유과 선물세트 A (전통 답례품)',
      category: '개업·방문선물',
      price: 10900,
      original: 15000,
      discount: 27,
      badge: '가성비',
      badgeClass: 'hot',
      image: 'assets/product-94-royal-yugwa-gift-set.jpg',
      short: '초록 선물 가방에 담아 드리는 전통 유과 세트 — 개업·명절·방문 답례에 좋아요.',
      points: [
        '궁중한과 A 유과 선물세트 (전통 한과)',
        '손님 접대·개업·집들이·명절 방문 답례에 좋은 전통 과자',
        '선물용 가방과 개별 포장으로 그대로 건네기 좋은 구성',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['한과', '유과', '전통과자', '답례품', '선물세트', '개업선물', '집들이', '방문선물', '명절', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['궁중한과 A 유과 선물세트'] }
      ]
    },
    {
      num: 95,
      id: 'kitchen-soap-towel-gift-set',
      name: '주방세제 + 키친타올 실속 선물세트',
      category: '개업·방문선물',
      price: 11900,
      original: 16000,
      discount: 26,
      badge: '가성비',
      badgeClass: 'hot',
      image: 'assets/product-95-kitchen-soap-towel-gift-set.jpg',
      short: '주방세제와 키친타올을 쇼핑백에 담은 실속 선물세트 — 새집·개업 방문에 딱.',
      points: [
        '주방세제 + 키친타올 실속 마음 선물세트',
        '매일 쓰는 주방세제와 키친타올을 함께 담은 실용 선물',
        '쇼핑백 포장으로 집들이·개업·이사 방문 선물에 그대로',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['주방세제', '키친타올', '선물세트', '답례품', '집들이', '개업선물', '방문선물', '이사선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['주방세제 + 키친타올 선물세트 (기본)'] }
      ]
    },
    {
      num: 96,
      id: 'silicone-oven-mitt-2p',
      name: '삼정 실리콘 오븐장갑 2개입 (주방 내열장갑)',
      category: '개업·방문선물',
      price: 9900,
      original: 13000,
      discount: 24,
      badge: '가성비',
      badgeClass: 'hot',
      image: 'assets/product-96-silicone-oven-mitt-2p.jpg',
      short: '9,900원짜리 실리콘 주방장갑 2개입 — 냄비·오븐 집을 때 안전하게.',
      points: [
        '삼정 실리콘 오븐장갑 2개입 (냄비·베이킹 내열장갑)',
        '뜨거운 냄비·오븐·에어프라이어를 잡을 때 쓰는 실리콘 장갑',
        '물에 씻어 쓰는 실리콘 소재로 위생적',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['오븐장갑', '주방장갑', '실리콘장갑', '냄비장갑', '내열장갑', '베이킹', '답례품', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['2개입 (색상 랜덤 발송)'] }
      ]
    },
    {
      num: 97,
      id: 'ring-towel-gift-set',
      name: '고리손수건 주방타올 답례품 세트 (2컬러)',
      category: '개업·방문선물',
      price: 11900,
      original: 16000,
      discount: 26,
      badge: '가성비',
      badgeClass: 'hot',
      image: 'assets/product-97-ring-towel-gift-set.jpg',
      short: '고리 달린 곰돌이 손수건 주방타올 세트 — 개업·방문 답례품으로 귀엽고 실용적.',
      points: [
        '고리손수건 주방타올 답례품선물세트 (2개 1세트)',
        '베이지+아이보리 / 블루+핑크 2가지 컬러 세트',
        '고리에 걸어 두고 쓰는 귀여운 주방 손수건·타올',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['손수건', '주방타올', '고리손수건', '답례품', '선물세트', '수건', '개업선물', '방문선물', '집들이', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['베이지+아이보리', '블루+핑크'] }
      ]
    },
    {
      num: 98,
      id: 'sugarwrap-kitchen-gift-set',
      name: '슈가랩 주방선물세트 1번 (에코 장갑·봉투·지퍼백)',
      category: '개업·방문선물',
      price: 9900,
      original: 13000,
      discount: 24,
      badge: '가성비',
      badgeClass: 'hot',
      image: 'assets/product-98-sugarwrap-kitchen-gift-set.jpg',
      short: '친환경 위생장갑·에코백·지퍼백을 한 박스에 담은 9,900원 주방 선물세트.',
      points: [
        '슈가랩 주방선물세트 1번 (키친 선물세트)',
        '에코 장갑 · 에코백 · 지퍼백을 담은 친환경 주방용품 세트',
        '매일 쓰는 주방 소모품이라 개업·집들이·방문 선물로 부담 없음',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['주방선물세트', '위생장갑', '지퍼백', '에코백', '친환경', '답례품', '선물세트', '집들이', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['주방선물세트 1번 (에코 장갑·봉투·지퍼백)'] }
      ]
    },
    {
      num: 99,
      id: 'cotton-color-dishcloth-3p',
      name: '순면 컬러 행주 3매입 세트 (옐로우·핑크·블루)',
      category: '개업·방문선물',
      price: 9900,
      original: 13000,
      discount: 24,
      badge: '가성비',
      badgeClass: 'hot',
      image: 'assets/product-99-cotton-color-dishcloth-3p.jpg',
      short: '노랑·핑크·파랑 체크 순면 행주 3장 — 빨아 쓰는 주방 행주로 실용 답례품.',
      points: [
        '순면 컬러행주 3매입 세트 (빨아 쓰는 면행주)',
        '옐로우 · 핑크 · 블루 체크 3가지 색상 1장씩',
        '설거지·싱크대·식탁 닦기에 좋은 두꺼운 순면 행주',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['행주', '면행주', '주방행주', '컬러행주', '순면', '3매', '답례품', '집들이', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['3매입 (옐로우·핑크·블루)'] }
      ]
    },
    {
      num: 100,
      id: 'towel-holder-set-white',
      name: '무타공 행주·키친타올 걸이 세트 (화이트)',
      category: '개업·방문선물',
      price: 10900,
      original: 15000,
      discount: 27,
      badge: '가성비',
      badgeClass: 'hot',
      image: 'assets/product-100-towel-holder-set-white.jpg',
      short: '벽에 붙여 쓰는 화이트 행주·키친타올 걸이 세트 — 새집·개업 방문 선물로 실용적.',
      points: [
        '무타공 행주·키친타올 걸이 세트 (화이트)',
        '행주걸이대와 키친타올 거치대를 함께 쓰는 주방정리 세트',
        '못 없이 붙이는 무타공 방식으로 싱크대 옆·벽면에 설치',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['행주걸이', '키친타올걸이', '키친타올거치대', '무타공', '주방정리', '주방소품', '답례품', '집들이', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['행주·키친타올 걸이 세트 (화이트)'] }
      ]
    },
    {
      num: 101,
      id: 'womens-fleece-pajama-set',
      name: '여성 극세사 수면잠옷 골지 상하세트 (10컬러)',
      category: '의류·패션',
      price: 10900,
      original: 15000,
      discount: 27,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-101-womens-fleece-pajama-set.jpg',
      short: '보들보들 극세사 골지 원단 상하세트 — 겨울밤 포근한 홈웨어 겸 파자마.',
      points: [
        '여성 극세사 수면잠옷 골지 상하세트 (상의 + 하의)',
        '골지 텍스처의 극세사 원단으로 가볍고 포근한 겨울 잠옷',
        '그레이·퍼플·블루·핫핑크·모카·베어·핑크·화이트·라벤더블루·리본 10컬러',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['수면잠옷', '잠옷', '홈웨어', '파자마', '극세사', '기모', '골지', '여성잠옷', '겨울잠옷', '실내복', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['그레이', '퍼플', '블루', '핫핑크', '모카', '베어', '핑크', '화이트', '라벤더블루', '리본'] }
      ]
      ,isClothing: true
    },
    {
      num: 102,
      id: 'mens-turtleneck-tee',
      name: 'LND 남성 베이직 목폴라 긴팔 티셔츠 (3컬러)',
      category: '의류·패션',
      price: 10900,
      original: 15000,
      discount: 27,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-102-mens-turtleneck-tee.jpg',
      short: '목을 부드럽게 감싸는 베이직 목폴라 — 이너로도 단독으로도 입는 남성 긴팔 티.',
      points: [
        'LND 남성 베이직 목폴라 긴팔 티셔츠 (터틀넥 이너티)',
        '화이트·블랙·차콜 3컬러 / 100·105·110 사이즈',
        '스웨터·점퍼 안에 받쳐 입기 좋은 무지 디자인',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['목폴라', '터틀넥', '남성티셔츠', '이너티', '긴팔티', '골지', '베이직', '겨울이너', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['화이트', '블랙', '차콜'] },
        { label: '사이즈', values: ['100', '105', '110'] }
      ]
      ,isClothing: true
    },
    {
      num: 103,
      id: 'kids-basic-sweatsuit',
      name: '무지 아동 상하복 세트 (7컬러 · 6~13세)',
      category: '의류·패션',
      price: 11900,
      original: 17000,
      discount: 30,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-103-kids-basic-sweatsuit.jpg',
      short: '맨투맨+팬츠로 구성된 무지 아동 상하복 — 7가지 컬러로 가족·단체 등원룩.',
      points: [
        '무지 아동 상하복 세트 (맨투맨 + 팬츠)',
        '에메랄드·옐로우·핑크·레드·코발트·블랙·퍼플 7컬러',
        'M·L·XL·XXL 4사이즈 (6~13세) · 인쇄 없는 무지 구성',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['아동복', '상하복', '아동상하복', '키즈복', '맨투맨', '단체복', '등원룩', '무지', '아이옷', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['에메랄드', '옐로우', '핑크', '레드', '코발트', '블랙', '퍼플'] },
        { label: '사이즈', values: ['M', 'L', 'XL', 'XXL'] }
      ]
      ,isClothing: true
    },
    {
      num: 104,
      id: 'thermal-underwear-set',
      name: '차르미 하뜨 기모내의 발열 내의 상하세트 (블랙)',
      category: '의류·패션',
      price: 12900,
      original: 17000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-104-thermal-underwear-set.jpg',
      short: '기모 안감으로 보온성을 살린 남녀 공용 발열 내의 상하세트 — 겨울 이너웨어.',
      points: [
        '차르미 하뜨 기모내의 상하세트 (상의 + 하의, 블랙)',
        '쫀쫀한 신축성 원단으로 겨울철 베이스레이어로 착용',
        '95(L) · 100(XL) · 105(XXL) 3사이즈',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['기모내의', '발열내의', '내복', '내의', '상하세트', '보온내의', '타이즈', '이너웨어', '겨울내복', '의류·패션'],
      optionGroups: [
        { label: '사이즈', values: ['95(L)', '100(XL)', '105(XXL)'] }
      ]
      ,isClothing: true
    },
    {
      num: 105,
      id: 'lightweight-padded-vest',
      name: '경량 패딩조끼 브이넥·유넥 (남녀공용)',
      category: '의류·패션',
      price: 13900,
      original: 18000,
      discount: 23,
      badge: '가성비',
      badgeClass: 'hot',
      image: 'assets/product-105-lightweight-padded-vest.jpg',
      short: '니트·후드티 위에 가볍게 걸치는 초경량 이너 패딩조끼 — 남녀공용.',
      points: [
        '경량 패딩조끼 (브이넥·유넥)',
        '울트라 라이트 초경량 이너 패딩 베스트 — 겨울 레이어드용',
        '브이넥 블랙 M~XXL / 유넥 베이지·블랙 L·XL',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['경량패딩조끼', '패딩조끼', '이너패딩', '조끼', '패딩베스트', '브이넥', '유넥', '남녀공용', '겨울조끼', '의류·패션'],
      optionGroups: [
        { label: '옵션', values: ['브이넥 블랙 M', '브이넥 블랙 L', '브이넥 블랙 XL', '브이넥 블랙 XXL', '유넥 베이지 L', '유넥 베이지 XL', '유넥 블랙 L', '유넥 블랙 XL'] }
      ]
      ,isClothing: true
    },
    {
      num: 106,
      id: 'weekend-fleece-sweatshirt',
      name: '위캔드 따숩 오버핏 기모 맨투맨 (그레이·머스타드)',
      category: '의류·패션',
      price: 15900,
      original: 21000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-106-weekend-fleece-sweatshirt.jpg',
      short: '도톰한 기모 안감의 오버핏 맨투맨 — WEEKEND 프린트로 캐주얼한 겨울 데일리룩.',
      points: [
        '위캔드 따숩 오버핏 기모맨투맨',
        '부드러운 기모 안감으로 따뜻한 겨울 데일리 맨투맨',
        '그레이·머스타드 2컬러 / 여유 있는 오버핏',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['기모맨투맨', '맨투맨', '오버핏', '맨투맨티', '긴팔티', '기모', '프린트맨투맨', '겨울맨투맨', '커플룩', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['그레이', '머스타드'] }
      ]
      ,isClothing: true
    },
    {
      num: 107,
      id: 'womens-light-padded-vest',
      name: '여성 초경량 180G 패딩조끼 베스트 (2컬러)',
      category: '의류·패션',
      price: 15900,
      original: 21000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-107-womens-light-padded-vest.jpg',
      short: '가볍고 따뜻한 180G 초경량 여성 패딩조끼 — 니트·셔츠 위에 레이어드하기 좋아요.',
      points: [
        '여성 초경량 180G 패딩조끼 베스트',
        '블랙·아이보리 2컬러 / 44-55(3XL)·66-77(5XL) 2사이즈',
        '가벼운 무게감과 누빔 충전재로 간절기·겨울 이너 베스트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['여성패딩조끼', '패딩조끼', '경량패딩', '패딩베스트', '초경량', '이너패딩', '조끼', '가을조끼', '겨울조끼', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '아이보리'] },
        { label: '사이즈', values: ['44-55', '66-77'] }
      ]
      ,isClothing: true
    },
    {
      num: 108,
      id: 'kids-fleece-jogger-pants',
      name: '아동 기모 밴딩 조거 팬츠 (6컬러 · 110~140)',
      category: '의류·패션',
      price: 15900,
      original: 21000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-108-kids-fleece-jogger-pants.jpg',
      short: '안감 기모로 따뜻한 아동 밴딩 조거팬츠 — 6가지 컬러, 110~140 사이즈.',
      points: [
        '아동 기모 밴딩 조거 팬츠 (겨울 방한 바지)',
        '연그레이·다크그레이·네이비·베이지·카키·브라운 6컬러',
        '허리 밴딩으로 편하게 입는 110·120·130·140 사이즈',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['아동바지', '기모바지', '조거팬츠', '아동조거팬츠', '키즈팬츠', '방한바지', '밴딩바지', '기모팬츠', '아이옷', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['연그레이', '다크그레이', '네이비', '베이지', '카키', '브라운'] },
        { label: '사이즈', values: ['110', '120', '130', '140'] }
      ]
      ,isClothing: true
    },
    {
      num: 109,
      id: 'snowday-fleece-wide-pants',
      name: '스노우데이 도톰 융털 와이드 팬츠 (4컬러 · 44~66)',
      category: '의류·패션',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-109-snowday-fleece-wide-pants.jpg',
      short: '안쪽까지 도톰한 융털 기모 와이드 팬츠 — 밴딩 허리로 편하고 따뜻한 겨울 바지.',
      points: [
        '스노우데이 도톰 융털 와이드 팬츠 (여성 · 44~66)',
        '아이보리·베이지·그레이·블랙 4컬러',
        '밴딩 허리와 넉넉한 와이드 핏으로 활동감 있는 겨울 트레이닝 팬츠',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['융털팬츠', '기모팬츠', '와이드팬츠', '겨울바지', '밴딩바지', '트레이닝팬츠', '융기모', '여성바지', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['아이보리', '베이지', '그레이', '블랙'] }
      ]
      ,isClothing: true
    },
    {
      num: 110,
      id: 'roka-fleece-jogger-pants',
      name: 'ROKA 로카 윈터히트 기모 밴딩 조거 팬츠 (3컬러)',
      category: '의류·패션',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-110-roka-fleece-jogger-pants.jpg',
      short: '윈터 기모 안감의 로카 조거 팬츠 — 밴딩 허리로 편한 겨울 작업·운동 바지.',
      points: [
        'ROKA 로카 윈터히트 기모 밴딩 조거 팬츠 (남성)',
        '블랙·그레이·네이비 3컬러 / M(28-30)·L(32-34)·XL(36-38인치)',
        '기모 안감과 밴딩 허리로 겨울철 활동에 편한 조거 핏',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['기모바지', '조거팬츠', '남성바지', '밴딩바지', '겨울바지', '방한바지', 'ROKA', '로카', '트레이닝바지', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '그레이', '네이비'] },
        { label: '사이즈', values: ['M (28-30)', 'L (32-34)', 'XL (36-38)'] }
      ]
      ,isClothing: true
    },
    {
      num: 111,
      id: 'ribbed-turtleneck-knit',
      name: '융털 안감 반폴라 골지 니트 (여성 · 6컬러)',
      category: '의류·패션',
      price: 18900,
      original: 25000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-111-ribbed-turtleneck-knit.jpg',
      short: '안감에 융털을 더한 반폴라 골지 니트 — 목까지 따뜻한 겨울 여성 니트.',
      points: [
        '융털 안감 반폴라 골지 니트 (여성용 목폴라)',
        '화이트·오트밀·카멜·브라운·그레이·블랙 6컬러',
        '골지 짜임과 반폴라 넥으로 따뜻하게 감싸는 겨울 니트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['니트', '골지니트', '반폴라', '목폴라', '여성니트', '융털니트', '터틀넥', '겨울니트', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['화이트', '오트밀', '카멜', '브라운', '그레이', '블랙'] }
      ]
      ,isClothing: true
    },
    {
      num: 112,
      id: 'fleece-zipup-jacket',
      name: '양털 후리스 집업 자켓 (6컬러 · L·XL)',
      category: '의류·패션',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: '가성비',
      badgeClass: 'hot',
      image: 'assets/product-112-fleece-zipup-jacket.jpg',
      short: '부드러운 보아털 양털 후리스 집업 — 6컬러로 남녀공용 커플 자켓.',
      points: [
        '부드러운 양털 후리스 집업 자켓',
        '아이보리·베이지·소라·블랙·그레이·핑크 6컬러',
        '보아털 원단으로 가볍고 포근한 겨울 아우터',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['후리스', '플리스', '후리스집업', '양털자켓', '뽀글이', '후리스자켓', '집업', '커플룩', '겨울아우터', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['아이보리', '베이지', '소라', '블랙', '그레이', '핑크'] },
        { label: '사이즈', values: ['L', 'XL'] }
      ]
      ,isClothing: true
    },
    {
      num: 113,
      id: 'lettering-fleece-hoodie',
      name: 'LND 레터링 오버핏 기모 후드티 (3컬러)',
      category: '의류·패션',
      price: 22900,
      original: 30000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-113-lettering-fleece-hoodie.jpg',
      short: '프론트 레터링이 포인트인 오버핏 기모 후드티 — 오트밀·네이비·와인 3컬러.',
      points: [
        'LND 레터링 오버핏 기모 후드티 (리프레쉬 기모 후드티)',
        '오트밀·네이비·와인 3컬러',
        '기모 안감과 넉넉한 오버핏으로 겨울 데일리룩에 좋은 후드티',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['기모후드티', '후드티', '오버핏후드', '레터링후드티', '맨투맨', '후드집업', '겨울후드티', '여성후드티', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['오트밀', '네이비', '와인'] }
      ]
      ,isClothing: true
    },
    {
      num: 114,
      id: 'light-hooded-short-puffer',
      name: '프리미엄 경량 후드 숏패딩 (3컬러 · 95~110)',
      category: '의류·패션',
      price: 23900,
      original: 31000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-114-light-hooded-short-puffer.jpg',
      short: '가볍게 입는 후드형 경량 숏패딩 — 블랙·아이보리·그레이 3컬러.',
      points: [
        '프리미엄 경량 후드 숏패딩 (남녀공용)',
        '블랙·아이보리·그레이 3컬러 / 국내 L(95)~3XL(110) 4사이즈',
        '후드 일체형 경량 패딩으로 겨울 아우터·이너 겸용',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['경량패딩', '숏패딩', '후드패딩', '패딩점퍼', '경량숏패딩', '겨울패딩', '아우터', '남녀공용', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '아이보리', '그레이'] },
        { label: '사이즈', values: ['L(95)', 'XL(100)', '2XL(105)', '3XL(110)'] }
      ]
      ,isClothing: true
    },
    {
      num: 115,
      id: 'kids-quilted-vest',
      name: '키즈 물결누빔 경량패딩 조끼 (8컬러 · 100~130)',
      category: '의류·패션',
      price: 25900,
      original: 34000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-115-kids-quilted-vest.jpg',
      short: '물결 누빔이 귀여운 아동 경량패딩 조끼 — 8컬러, 100~130 사이즈.',
      points: [
        '키즈 물결누빔 경량패딩 조끼 (아동 경량패딩 점퍼)',
        '크림·핑크·민트·블루·블랙·진베이지·네이비·연퍼플 8컬러',
        '100·110·120·130 사이즈 · 네이비는 130 사이즈만 판매',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['키즈패딩', '아동패딩', '패딩조끼', '경량패딩', '물결누빔', '키즈조끼', '아동복', '겨울조끼', '아이옷', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['크림', '핑크', '민트', '블루', '블랙', '진베이지', '네이비', '연퍼플'] },
        { label: '사이즈', values: ['100', '110', '120', '130'] }
      ]
      ,isClothing: true
    },
    {
      num: 116,
      id: 'vaseline-handcream-4set',
      name: '바세린 핸드크림 80ml 4개 세트 (데일리·케라틴·딥·콜라겐)',
      category: '개업·방문선물',
      price: 10900,
      original: 15000,
      discount: 27,
      badge: '가성비',
      badgeClass: 'hot',
      image: 'assets/product-116-vaseline-handcream-4set.jpg',
      short: '바세린 핸드크림 80ml 4개 — 개업·방문 답례품으로 부담 없는 실속 핸드케어 세트.',
      points: [
        '바세린 핸드크림 80ml 4개 (판촉·답례품 세트)',
        '데일리+케라틴+딥+콜라겐 4종 혼합 또는 단일 타입 4개 선택',
        '건조한 손을 촉촉하게 지켜 주는 데일리 핸드크림',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['핸드크림', '바세린', '핸드크림 세트', '답례품', '방문선물', '개업선물', '판촉물', '사은품', '집들이선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['4종 혼합(데일리+케라틴+딥+콜라겐)', '데일리 4개', '케라틴 4개', '콜라겐 4개', '딥 4개'] }
      ]
    },
    {
      num: 117,
      id: 'carabiner-auto-umbrella',
      name: '카라비너 자동 고리우산 (6컬러)',
      category: '개업·방문선물',
      price: 10900,
      original: 15000,
      discount: 27,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-117-carabiner-auto-umbrella.jpg',
      short: '카라비너로 가방에 걸어 두는 자동 고리우산 — 강풍에도 든든한 10K 이중창살.',
      points: [
        '카라비너 10K 자동 고리우산 (디자인 특허등록)',
        '네이비·블랙·딥그린·베이지·민트·그레이 6컬러',
        '가방·벨트에 걸어 두는 카라비너 손잡이 · 강한 바람에 튼튼한 이중창살',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['우산', '자동우산', '고리우산', '카라비너우산', '장우산', '양산', '답례품', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['네이비', '블랙', '딥그린', '베이지', '민트', '그레이'] }
      ]
    },
    {
      num: 118,
      id: '12l-straw-tumbler',
      name: '1.2L 스텐304 빨대 손잡이 텀블러 (7컬러)',
      category: '개업·방문선물',
      price: 11900,
      original: 16000,
      discount: 26,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-118-12l-straw-tumbler.jpg',
      short: '1.2L 대용량 스테인리스 304 텀블러 — 빨대와 손잡이가 있어 운동·차량·사무실에 딱.',
      points: [
        '1.2L 스텐304 대용량 손잡이 텀블러 (빨대 포함)',
        '블랙·화이트·민트·블루·핑크·레드·그레이 7컬러',
        '보온·보냉이 되는 스테인리스 304 진공 텀블러 · 차량·운동·헬스용',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['텀블러', '대용량텀블러', '빨대텀블러', '손잡이텀블러', '스텐텀블러', '보온병', '물통', '1.2L', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '화이트', '민트', '블루', '핑크', '레드', '그레이'] }
      ]
    },
    {
      num: 119,
      id: 'waffle-microfiber-dishcloth-10',
      name: '와플 극세사 행주 10장 세트 (3컬러)',
      category: '개업·방문선물',
      price: 11900,
      original: 16000,
      discount: 26,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-119-waffle-microfiber-dishcloth-10.jpg',
      short: '보풀 없이 잘 닦이는 와플 극세사 행주 10장 — 카페·주방·개업 답례품으로 좋아요.',
      points: [
        '와플 극세사 행주 10장 한 세트 (카페·주방 행주)',
        '그레이·화이트·브라운 3컬러',
        '와플 조직과 도톰한 원단으로 물기·기름기를 깔끔하게 닦아 냄',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['행주', '극세사행주', '와플행주', '주방행주', '카페행주', '행주세트', '답례품', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['그레이', '화이트', '브라운'] }
      ]
    },
    {
      num: 120,
      id: 'canvas-eco-tote-bag',
      name: '캔버스 에코백 포코 (3컬러)',
      category: '개업·방문선물',
      price: 12900,
      original: 17000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-120-canvas-eco-tote-bag.jpg',
      short: '심플한 캔버스 에코백 — 블랙·베이지·아이보리, 데일리 숄더·장바구니로 두루.',
      points: [
        '포코 캔버스 에코백 (숄더 토트백)',
        '블랙·베이지·아이보리 3컬러',
        '학원·장보기·데일리 외출에 두루 쓰는 심플 캔버스 가방',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['에코백', '캔버스백', '토트백', '숄더백', '가방', '장바구니', '답례품', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '베이지', '아이보리'] }
      ]
    },
    {
      num: 121,
      id: 'metal-ballpen-4p',
      name: '기업 선물용 메탈 볼펜 0.5mm 4p 세트',
      category: '개업·방문선물',
      price: 14900,
      original: 20000,
      discount: 26,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-121-metal-ballpen-4p.jpg',
      short: '고급스러운 메탈 바디 볼펜 4자루 세트 — 개업·기업·거래처 선물로 부담 없는 기념품.',
      points: [
        '기업 선물용 메탈 볼펜 0.5mm 4p 세트 (사무용품)',
        '색상 랜덤 4자루 구성 · 깔끔한 메탈 바디',
        '개업 기념품·거래처·행사 사은품으로 좋은 실속 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['볼펜', '메탈볼펜', '볼펜세트', '기념품', '개업기념품', '사은품', '판촉물', '사무용품', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['4p (색상 랜덤)'] }
      ]
    },
    {
      num: 122,
      id: 'mini-soko-ring',
      name: '국산 미니 소코뚜레 (개업 전통 소품)',
      category: '개업·방문선물',
      price: 16900,
      original: 22000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-122-mini-soko-ring.jpg',
      short: '소가 여물통에 코를 넣고 먹던 고리를 본뜬 전통 장식 — 개업·집들이 액막이 선물로 좋아요.',
      points: [
        '국산 미니 소코뚜레 (전통 소품)',
        '복과 재물이 들어온다는 뜻을 담은 개업·집들이 기념 선물',
        '원목 고리와 밧줄 구성으로 인테리어 소품으로도 좋음',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['소코뚜레', '개업선물', '개업 기념품', '전통소품', '액막이', '집들이선물', '행운 소품', '인테리어', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['미니 소코뚜레 (단일 구성)'] }
      ]
    },
    {
      num: 123,
      id: 'lilac-auto-folding-umbrella',
      name: '라일락 꽃무늬 3단 자동 양우산 (암막)',
      category: '개업·방문선물',
      price: 17900,
      original: 24000,
      discount: 25,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-123-lilac-auto-folding-umbrella.jpg',
      short: '라일락 꽃무늬와 리본이 사랑스러운 3단 자동 양우산 — 자외선 막는 암막 겸용.',
      points: [
        '라일락 꽃무늬 3단 자동우산 (양산 겸용 암막 우산)',
        '꽃무늬 패턴과 큰 리본 포인트',
        '자동으로 펼쳐지는 3단 접이식 · 양산으로도 쓰는 암막 원단',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['우산', '양우산', '자동우산', '3단우산', '암막우산', '양산', '꽃무늬우산', '접이식우산', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['라일락 꽃무늬 (단일 구성)'] }
      ]
    },
    {
      num: 124,
      id: 'bath-towel-2set',
      name: '바스타월 대형수건 2종세트 (4컬러)',
      category: '개업·방문선물',
      price: 18900,
      original: 25000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-124-bath-towel-2set.jpg',
      short: '도톰한 극세사 대형 바스타월 2장 세트 — 샤워·사우나·물놀이용으로 넉넉한 수건.',
      points: [
        '바스타월 대형수건 2종세트 (샤워타올·사우나타올)',
        '베이지·핑크·딥블루·그레이 4컬러',
        '극세사 원단으로 물기를 잘 흡수하는 도톰한 대형 수건 2장',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['수건', '대형수건', '바스타월', '극세사수건', '샤워타올', '사우나타올', '수건세트', '답례품', '집들이선물', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['베이지', '핑크', '딥블루', '그레이'] }
      ]
    },
    {
      num: 125,
      id: 'handgrip-vacuum-bottle-700',
      name: '핸드그립 스텐 보온보냉병 700ml (2컬러)',
      category: '개업·방문선물',
      price: 22900,
      original: 30000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-125-handgrip-vacuum-bottle-700.jpg',
      short: '손에 쥐는 핸들 손잡이가 있는 700ml 스테인리스 보온병 — 야외·차량·등산에 든든해요.',
      points: [
        '핸드그립 스텐 아웃도어 보냉·보온병 700ml',
        '블루·실버 2컬러',
        '핸들 손잡이와 넉넉한 700ml 용량으로 야외·차량용에 좋은 진공 보온병',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['보온병', '보냉병', '스텐보온병', '보온보냉병', '700ml', '핸들보온병', '물병', '텀블러', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['블루', '실버'] }
      ]
    },
    {
      num: 126,
      id: 'vnh-acacia-honey-2400',
      name: 'VNH 사양 아카시아벌꿀 2.4kg (국산)',
      category: '식품·명절선물',
      price: 41900,
      original: 55000,
      discount: 24,
      badge: '설날',
      badgeClass: 'season',
      image: 'assets/product-126-vnh-acacia-honey-2400.jpg',
      short: '국내산 아카시아벌꿀 2.4kg 한 병 — 설날·명절 선물과 답례에 넉넉한 대용량 벌꿀.',
      points: [
        'VNH 사양 아카시아벌꿀 2.4kg 1병',
        '국내산(국산) 벌꿀 / 2.4kg 대용량',
        '설날·명절 부모님·지인 선물로 좋은 실속 벌꿀',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['벌꿀', '꿀', '아카시아벌꿀', '아카시아꿀', '사양벌꿀', 'VNH', '2.4kg', '국산꿀', '설날', '명절선물', '설선물', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['2.4kg 1병'] }
      ]
    },
    {
      num: 127,
      id: 'vnh-wildflower-honey-2400',
      name: 'VNH 사양 잡화꿀 2.4kg (국산)',
      category: '식품·명절선물',
      price: 43400,
      original: 57000,
      discount: 24,
      badge: '설날',
      badgeClass: 'season',
      image: 'assets/product-127-vnh-wildflower-honey-2400.jpg',
      short: '국내산 잡화꿀 2.4kg 한 병 — 여러 꽃에서 모은 향긋한 벌꿀.',
      points: [
        'VNH 사양 잡화꿀 2.4kg 1병',
        '국내산(국산) 벌꿀 / 2.4kg 대용량',
        '설날·명절 부모님·지인 선물로 좋은 실속 벌꿀',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['벌꿀', '꿀', '잡화꿀', '야생화꿀', '사양벌꿀', 'VNH', '2.4kg', '국산꿀', '설날', '명절선물', '설선물', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['2.4kg 1병'] }
      ]
    },
    {
      num: 128,
      id: 'vnh-chestnut-honey-2400',
      name: 'VNH 사양 밤나무꿀 2.4kg (국산)',
      category: '식품·명절선물',
      price: 50200,
      original: 66000,
      discount: 24,
      badge: '설날',
      badgeClass: 'season',
      image: 'assets/product-128-vnh-chestnut-honey-2400.jpg',
      short: '국내산 밤나무꿀 2.4kg 한 병 — 진하고 묵직한 밤꿀.',
      points: [
        'VNH 사양 밤나무꿀 2.4kg 1병',
        '국내산(국산) 벌꿀 / 2.4kg 대용량',
        '설날·명절 부모님·지인 선물로 좋은 실속 벌꿀',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['벌꿀', '꿀', '밤나무꿀', '밤꿀', '사양벌꿀', 'VNH', '2.4kg', '국산꿀', '설날', '명절선물', '설선물', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['2.4kg 1병'] }
      ]
    },
    {
      num: 129,
      id: 'hangwa-gungjung-19-oranda',
      name: '한과 선물세트 궁중 19호 오란다',
      category: '식품·명절선물',
      price: 28000,
      original: 36000,
      discount: 22,
      badge: '설날',
      badgeClass: 'season',
      image: 'assets/product-129-hangwa-gungjung-19-oranda.jpg',
      short: '고급 보자기형 선물 상자에 담은 궁중 19호 오란다 — 설날·명절 답례품.',
      points: [
        '한과 선물세트 궁중 19호 오란다',
        '고급 보자기형 선물 상자 포장',
        '설날·명절·기념일 답례품으로 좋은 전통 한과',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['한과', '오란다', '한과선물세트', '궁중한과', '궁중19호', '전통과자', '설날', '명절선물', '답례품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['궁중 19호 오란다'] }
      ]
    },
    {
      num: 130,
      id: 'hangwa-gungjung-15-yakgwa',
      name: '한과 선물세트 궁중 15호 약과',
      category: '식품·명절선물',
      price: 28000,
      original: 36000,
      discount: 22,
      badge: '설날',
      badgeClass: 'season',
      image: 'assets/product-130-hangwa-gungjung-15-yakgwa.jpg',
      short: '한과 선물세트 궁중 15호 약과 — 고급 선물 상자에 담은 전통 약과.',
      points: [
        '한과 선물세트 궁중 15호 약과',
        '고급 선물 상자 포장',
        '설날·명절·기념일 답례품으로 좋은 전통 약과',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['한과', '약과', '한과선물세트', '궁중한과', '궁중15호', '전통과자', '설날', '명절선물', '답례품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['궁중 15호 약과'] }
      ]
    },
    {
      num: 131,
      id: 'gomaun-yakgwa-gift-set',
      name: '약과 선물세트 고마운약과',
      category: '식품·명절선물',
      price: 32100,
      original: 42000,
      discount: 24,
      badge: '설날',
      badgeClass: 'season',
      image: 'assets/product-131-gomaun-yakgwa-gift-set.jpg',
      short: '라벤더 선물 상자에 담은 약과 선물세트 — 감사 인사를 전하기 좋은 전통 약과.',
      points: [
        '약과 선물세트 고마운약과',
        '라벤더 선물 상자 + 약과 개별 포장',
        '설날·명절·답례품으로 좋은 전통 약과',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['약과', '약과선물세트', '고마운약과', '한과', '전통과자', '설날', '명절선물', '답례품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['고마운약과 선물세트'] }
      ]
    },
    {
      num: 132,
      id: 'hangwa-gungjung-6',
      name: '한과 선물세트 6호 궁중한과',
      category: '식품·명절선물',
      price: 34100,
      original: 45000,
      discount: 24,
      badge: '설날',
      badgeClass: 'season',
      image: 'assets/product-132-hangwa-gungjung-6.jpg',
      short: '2단 선물 상자와 쇼핑백에 담은 궁중한과 6호 — 설날·명절 선물세트.',
      points: [
        '한과 선물세트 6호 궁중한과',
        '2단 선물 상자 + 쇼핑백 포장',
        '설날·명절·답례품으로 좋은 전통 한과',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['한과', '한과선물세트', '궁중한과', '6호', '전통과자', '설날', '명절선물', '답례품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['궁중한과 6호'] }
      ]
    },
    {
      num: 133,
      id: 'mug-cup-2p',
      name: '파리·커피 프린트 머그컵 2P 세트',
      category: '개업·방문선물',
      price: 6000,
      original: 7900,
      discount: 24,
      badge: '실속',
      badgeClass: 'hot',
      image: 'assets/product-133-mug-cup-2p.jpg',
      short: '파리 에펠탑과 커피 프린트의 머그컵 2개 세트 — 6,000원대 실속 방문선물.',
      points: [
        '러브앤코리아 머그컵 2P 세트',
        '파리(에펠탑)·커피 프린트 도자기 머그컵 2개',
        '한 쌍으로 구성된 2P 머그컵 세트',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['머그컵', '머그컵2p', '머그잔', '커피잔', '도자기머그컵', '2P세트', '방문선물', '개업선물', '6천원', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['2P 세트'] }
      ]
    },
    {
      num: 134,
      id: 'bamboo-wet-wipes-72',
      name: '밤부 촉촉 물티슈 72매 (대나무 코튼)',
      category: '개업·방문선물',
      price: 6000,
      original: 7900,
      discount: 24,
      badge: '실속',
      badgeClass: 'hot',
      image: 'assets/product-134-bamboo-wet-wipes-72.jpg',
      short: '대나무 코튼 원단의 도톰한 엠보싱 물티슈 72매 — 6,000원대 실속 답례품.',
      points: [
        '프리미엄 밤부 촉촉 물티슈 72매 1팩',
        '대나무 코튼 원단 도톰한 엠보싱 물티슈',
        '캡형 뚜껑으로 휴대·사용이 편리',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['물티슈', '밤부', '대나무물티슈', '72매', '물티슈캡형', '답례품', '방문선물', '6천원', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['72매 1팩'] }
      ]
    },
    {
      num: 135,
      id: 'double-sided-dishcloth-4set',
      name: '양면 설거지 주방 행주 4종세트 (극세사)',
      category: '개업·방문선물',
      price: 6000,
      original: 7900,
      discount: 24,
      badge: '실속',
      badgeClass: 'hot',
      image: 'assets/product-135-double-sided-dishcloth-4set.jpg',
      short: '흡수 잘 되는 극세사 양면 행주 4종세트 — 6,000원대 실속 주방 답례품.',
      points: [
        '양면 설거지 주방 행주 4종세트',
        '극세사 양면 원단으로 흡수·청소에 좋은 행주',
        '설거지·싱크대 청소용 4종세트',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['행주', '주방행주', '극세사행주', '설거지행주', '행주세트', '4종세트', '주방용품', '방문선물', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['4종세트'] }
      ]
    },
    {
      num: 136,
      id: 'flower-rabbit-chopstick-rest-3p',
      name: '꽃토끼 젓가락받침 3P세트 (수저받침)',
      category: '개업·방문선물',
      price: 6000,
      original: 7900,
      discount: 24,
      badge: '실속',
      badgeClass: 'hot',
      image: 'assets/product-136-flower-rabbit-chopstick-rest-3p.jpg',
      short: '꽃과 토끼 모양의 수저받침 3개 세트 — 식탁에 놓기 좋은 6,000원대 선물.',
      points: [
        '꽃토끼 젓가락받침 3P세트',
        '꽃·토끼 모양 수저받침 3개',
        '식탁 위 수저받침·젓가락받침으로 귀여운 소품',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['젓가락받침', '수저받침', '저분받침', '커트러리', '식탁소품', '꽃토끼', '답례품', '방문선물', '6천원', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['3P세트'] }
      ]
    },
    {
      num: 137,
      id: 'jogakbo-pouch-gift',
      name: '슬림 조각보 복주머니 답례품 파우치 (4컬러)',
      category: '개업·방문선물',
      price: 6000,
      original: 7900,
      discount: 24,
      badge: '실속',
      badgeClass: 'hot',
      image: 'assets/product-137-jogakbo-pouch-gift.jpg',
      short: '전통 조각보 무늬 슬림 복주머니 파우치 — 세뱃돈·답례품에 어울리는 6,000원대 선물.',
      points: [
        '슬림 조각보 복주머니 답례품 파우치',
        '노랑·연두·분홍·자주 4컬러',
        '둥근 손잡이와 끈으로 묶는 전통 복주머니형 파우치',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['복주머니', '파우치', '조각보', '답례품', '세뱃돈', '전통', '설날', '방문선물', '6천원', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['노랑', '연두', '분홍', '자주'] }
      ]
    },
    {
      num: 138,
      id: 'bolgyo-organic-rice-set',
      name: '벌교 유기농 쌀 선물세트 (보성)',
      category: '개업·방문선물',
      price: 29900,
      original: 39000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-138-bolgyo-organic-rice-set.jpg',
      short: '전남 보성 벌교 유기농 쌀을 선물 상자에 담은 세트 — 부담 없는 방문 답례품.',
      points: [
        '벌교 유기농 쌀 선물세트 (보성)',
        '전남 보성 벌교 유기농 쌀 / 선물 상자 포장',
        '원산지 국산(전라남도 보성)',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['쌀', '유기농쌀', '벌교쌀', '보성쌀', '쌀선물세트', '쌀답례품', '명절선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['벌교 유기농 쌀 선물세트'] }
      ]
    },
    {
      num: 139,
      id: 'gwangcheon-table-gim-12',
      name: '광천 식탁김 선물세트 15g×12봉',
      category: '개업·방문선물',
      price: 27900,
      original: 36000,
      discount: 22,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-139-gwangcheon-table-gim-12.jpg',
      short: '손에 들기 좋은 손잡이형 선물 상자에 담은 식탁김 15g×12봉 — 설날·방문 답례에 좋은 실속 김.',
      points: [
        '광천 5호 식탁김 선물세트 (15g×12봉)',
        '국산 광천김 / HACCP 인증',
        '손잡이형 선물 상자 포장',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['김', '광천김', '식탁김', '조미김', '김선물세트', '김 12봉', '설날', '명절선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['15g×12봉'] }
      ]
    },
    {
      num: 140,
      id: 'wando-cut-miyeok-10',
      name: '완도 소포장 커트미역 20g×10봉',
      category: '개업·방문선물',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-140-wando-cut-miyeok-10.jpg',
      short: '20g씩 소포장한 국산 완도 커트미역 10봉 — 생일 미역국·명절 답례품.',
      points: [
        '국산 완도 소포장 커트미역 20g×10봉',
        '원산지 국산 / 20g 소포장 10봉',
        '생일 미역국·명절 선물·답례품으로 좋은 건미역',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['미역', '건미역', '커트미역', '완도미역', '자른미역', '미역선물세트', '20g', '10봉', '명절선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['20g×10봉'] }
      ]
    },
    {
      num: 141,
      id: 'mineral-salt-4set',
      name: '미네랄 청정 소금 4종 선물세트 (히말라야 핑크솔트)',
      category: '개업·방문선물',
      price: 15900,
      original: 21000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-141-mineral-salt-4set.jpg',
      short: '보라색 선물 상자에 담은 히말라야 핑크솔트·맛소금 4종 세트 — 부담 없는 실속 소금 선물.',
      points: [
        '미네랄 청정 소금 4종 선물세트',
        '히말라야 핑크솔트 250g 2개 + 표고버섯소금 200g + 청정암염소금 200g',
        '손잡이형 선물 상자 포장',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['소금', '핑크솔트', '히말라야소금', '천일염', '소금선물세트', '맛소금', '소금답례품', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['4종 선물세트'] }
      ]
    },
    {
      num: 142,
      id: 'kitchen-detergent-gift-set',
      name: '국산 주방세제 기획세트 (선물상자)',
      category: '개업·방문선물',
      price: 12900,
      original: 17000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-142-kitchen-detergent-gift-set.jpg',
      short: '참그린 주방세제 1L와 주방용품을 선물 상자에 담은 기획세트 — 집들이·방문 답례에 좋아요.',
      points: [
        '국산 주방세제 기획세트',
        '참그린 기름기 뽀드득 주방세제 1L + 유니지퍼백 + 바세린 핸드크림 구성',
        '선물 상자·쇼핑백 포장',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['주방세제', '설거지세제', '참그린', '주방세제선물세트', '세제선물세트', '기획세트', '집들이선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['주방세제 기획세트'] }
      ]
    },
    {
      num: 143,
      id: 'hoppang-scrubber-4set',
      name: '호빵 수세미 4종 선물세트 (핸드메이드)',
      category: '개업·방문선물',
      price: 14900,
      original: 19900,
      discount: 25,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-143-hoppang-scrubber-4set.jpg',
      short: '호빵 모양 핸드메이드 수세미 4개를 리본 크라프트 상자에 담은 선물세트 — 국산.',
      points: [
        '호빵 수세미 4종 핸드메이드 주방용품',
        '핑크·옐로우·블루 3컬러 선택',
        '리본 끈 크라프트 선물 상자 포장 / 국산(대구)',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['수세미', '호빵수세미', '핸드메이드수세미', '주방수세미', '수세미선물세트', '수세미세트', '답례품', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['핑크', '옐로우', '블루'] }
      ]
    },
    {
      num: 144,
      id: 'bone-china-5p-bowl-set',
      name: '본차이나 5p 그릇세트 (대접 5개 / 공기 5개)',
      category: '개업·방문선물',
      price: 22900,
      original: 29000,
      discount: 21,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-144-bone-china-5p-bowl-set.jpg',
      short: '화이트 본차이나 대접 5개 또는 공기 5개를 선물 상자에 담은 그릇세트 — 집들이·개업 답례품.',
      points: [
        '본차이나 5p 그릇세트 (선물 상자 포장)',
        '본-대접 5p 또는 본-공기 5p 선택',
        '화이트 본차이나 그릇 5개 구성',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['그릇세트', '그릇선물세트', '본차이나', '대접', '공기', '밥그릇', '식기세트', '집들이선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['본-대접 5p', '본-공기 5p'] }
      ]
    },
    {
      num: 145,
      id: 'kids-golji-sweatshirt',
      name: '쏘잉 골지 아동 맨투맨 (민트그린·피치핑크 · 5~13호 · KC)',
      category: '의류·패션',
      tag: '아동복',
      price: 9900,
      original: 13000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-145-kids-golji-sweatshirt.jpg',
      short: '결이 곱고 신축성 좋은 골지 원단의 아동 긴팔 맨투맨 — 민트그린·피치핑크 2컬러, 5~13호.',
      points: [
        '쏘잉 골지 아동 맨투맨 (민트그린 · 피치핑크 2컬러)',
        '국내산(인천) · 폴리에스터 60%, 레이온 35%, 폴리우레탄 5% 골지 원단',
        '5호·7호·9호·11호·13호 (5~13세) · 부드럽고 신축성 있는 착용감',
        'KC 안전확인 인증번호 CB014D008-0001r',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['아동복', '키즈', '아동맨투맨', '골지맨투맨', '맨투맨', '긴팔티', '등원룩', '어린이집', '유치원', 'KC인증', '쏘잉', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['민트그린', '피치핑크'] },
        { label: '사이즈', values: ['5호', '7호', '9호', '11호', '13호'] }
      ]
      ,isClothing: true
    },
    {
      num: 146,
      id: 'kids-fleece-sweatshirt',
      name: '국내산 아동 기모맨투맨 (6컬러 · S~XL · KC)',
      category: '의류·패션',
      tag: '아동복',
      price: 13900,
      original: 18000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-146-kids-fleece-sweatshirt.jpg',
      short: '부드러운 기모 안감의 국내산 아동 맨투맨 — 레드·로얄블루·머스타드·인디핑크·화이트·그린 6컬러.',
      points: [
        '국내산 유아동 기모맨투맨 (레드·로얄블루·머스타드·인디핑크·화이트·그린 6컬러)',
        '기모 안감으로 따뜻한 겨울 데일리 맨투맨 · 권장 사용연령 3세~8세',
        'S · M · L · XL 4사이즈 / 제조자 금정어패럴',
        'KC 안전인증 인증번호 CB014H282-2001',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['아동복', '키즈', '기모맨투맨', '아동맨투맨', '키즈맨투맨', '긴팔티', '기모티', '등원룩', '어린이집', '국내산', 'KC인증', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['레드', '로얄블루', '머스타드', '인디핑크', '화이트', '그린'] },
        { label: '사이즈', values: ['S', 'M', 'L', 'XL'] }
      ]
      ,isClothing: true
    },
    {
      num: 147,
      id: 'kids-fleece-straight-pants',
      name: '아동 사선지 기모 일자 팬츠 (4컬러 · 5~13호 · KC)',
      category: '의류·패션',
      tag: '아동복',
      price: 13900,
      original: 18000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-147-kids-fleece-straight-pants.jpg',
      short: '사선지 조직의 도톰한 기모 일자 팬츠 — 블랙·차콜·베이지·블루 4컬러, 5~13호.',
      points: [
        '아동 사선지 기모일자팬츠 (블랙·차콜·베이지·블루 4컬러)',
        '면 65%, 폴리에스터 30%, 폴리우레탄 5% · 기모 안감으로 따뜻한 겨울 바지',
        '5호·7호·9호·11호·13호 (5~13세) · 국내산(인천)',
        'KC 안전확인 인증번호 CB014D008-0003r',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['아동복', '키즈', '아동바지', '기모팬츠', '기모일자팬츠', '키즈팬츠', '방한바지', '등원룩', '어린이집', 'KC인증', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '차콜', '베이지', '블루'] },
        { label: '사이즈', values: ['5호', '7호', '9호', '11호', '13호'] }
      ]
      ,isClothing: true
    },
    {
      num: 148,
      id: 'kids-bonnet-ribbon-pajama',
      name: '배냇베이비 아동 긴팔 셔링 실내복 상하세트 (3컬러 · KC)',
      category: '의류·패션',
      tag: '아동복',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-148-kids-bonnet-ribbon-pajama.jpg',
      short: '리본·플라워 패턴에 셔링 장식을 더한 긴팔 실내복 상하세트 — 리본·퍼플포지·퍼플블라썸 3컬러.',
      points: [
        '배냇베이비 아동 긴팔 셔링 실내복 상하세트 (상의 + 하의)',
        '리본 · 퍼플포지 · 퍼플블라썸 3컬러 / XS·M·L·XL',
        '셔링 프릴 마감으로 귀엽고 부드러운 잠옷·실내복 (일부 옵션은 조기 품절될 수 있습니다)',
        'KC 안전인증 인증번호 CB017R883-2001',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['아동복', '키즈', '아동잠옷', '키즈잠옷', '실내복', '셔링실내복', '긴팔실내복', '배냇베이비', '파자마', '홈웨어', 'KC인증', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['리본', '퍼플포지', '퍼플블라썸'] },
        { label: '사이즈', values: ['XS', 'M', 'L', 'XL'] }
      ]
      ,isClothing: true
    },
    {
      num: 149,
      id: 'kids-bonnet-heart-pajama',
      name: '배냇베이비 아동 긴팔 하트 실내복 상하세트 (KC)',
      category: '의류·패션',
      tag: '아동복',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-149-kids-bonnet-heart-pajama.jpg',
      short: '하트 패턴이 사랑스러운 셔링 긴팔 실내복 상하세트 — XXS~XL 6사이즈.',
      points: [
        '배냇베이비 아동 긴팔 셔링 실내복 상하세트 (하트팝)',
        'XXS · XS · S · M · L · XL 6사이즈',
        '셔링 프릴 마감의 부드러운 잠옷·실내복',
        'KC 안전인증 인증번호 CB017R883-2001',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['아동복', '키즈', '아동잠옷', '키즈잠옷', '실내복', '셔링실내복', '긴팔실내복', '배냇베이비', '하트잠옷', '파자마', 'KC인증', '의류·패션'],
      optionGroups: [
        { label: '사이즈', values: ['XXS', 'XS', 'S', 'M', 'L', 'XL'] }
      ]
      ,isClothing: true
    },
    {
      num: 150,
      id: 'senior-women-quilted-vest',
      name: '어머니 초경량 누빔 패딩조끼 베스트 (2타입 · FREE)',
      category: '의류·패션',
      tag: '어르신·효도복',
      price: 13900,
      original: 18000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-150-senior-women-quilted-vest.jpg',
      short: '가볍고 따뜻한 초경량 누빔 패딩조끼 — 부모님 실내·외출 레이어드용, FREE 사이즈.',
      points: [
        '여성 초경량 누빔 패딩조끼 베스트 (FREE)',
        'TW 초경량 패딩조끼(아이보리 계열) · 블랙 2타입',
        '가벼운 누빔 충전재로 실내·외출 시 레이어드하기 좋은 보온 조끼',
        '부모님·어머니 효도 선물로 좋은 실용 아이템',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['어르신', '효도복', '시니어', '부모님선물', '어머니옷', '어르신조끼', '패딩조끼', '누빔조끼', '경량조끼', '방한조끼', '중년여성', '의류·패션'],
      optionGroups: [
        { label: '타입', values: ['TW 초경량 패딩조끼 (아이보리 계열)', '블랙 (FREE)'] }
      ]
      ,isClothing: true
    },
    {
      num: 151,
      id: 'senior-women-round-cardigan',
      name: '어머니 라운드 니트 가디건 (5컬러 · FREE)',
      category: '의류·패션',
      tag: '어르신·효도복',
      price: 14900,
      original: 19500,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-151-senior-women-round-cardigan.jpg',
      short: '단추 여밈의 라운드넥 니트 가디건 — 베이지·블랙·소라·아이보리·라벤더 5컬러, FREE.',
      points: [
        '여성 라운드 니트 가디건 (5컬러)',
        '베이지 · 블랙 · 소라 · 아이보리 · 라벤더 / FREE 사이즈 · 국산',
        '단추 여밈으로 겉옷·실내복·레이어드까지 두루 입는 데일리 가디건',
        '부모님·어머니 효도 선물로 좋은 실용 아이템',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['어르신', '효도복', '시니어', '부모님선물', '어머니옷', '가디건', '니트가디건', '라운드가디건', '중년여성', '겨울가디건', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['베이지', '블랙', '소라', '아이보리', '라벤더'] }
      ]
      ,isClothing: true
    },
    {
      num: 152,
      id: 'senior-women-fleece-pants',
      name: '어머니 기모 밴딩 일자 팬츠 (3컬러 · FREE)',
      category: '의류·패션',
      tag: '어르신·효도복',
      price: 14900,
      original: 19500,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-152-senior-women-fleece-pants.jpg',
      short: '허리 밴딩으로 편한 기모 일자 팬츠 — 블랙·그레이·아이보리 3컬러, FREE(77까지).',
      points: [
        '여성 기모 밴딩 일자 팬츠 (블랙·그레이·아이보리 3컬러)',
        'FREE(77까지) · 허리 밴딩과 조임끈으로 편하게 입는 기모 바지',
        '도톰한 기모 안감으로 겨울철 활동·외출에 따뜻한 팬츠',
        '부모님·어머니 효도 선물로 좋은 실용 아이템',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['어르신', '효도복', '시니어', '부모님선물', '어머니옷', '기모바지', '밴딩바지', '일자팬츠', '편한바지', '중년여성', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '그레이', '아이보리'] }
      ]
      ,isClothing: true
    },
    {
      num: 153,
      id: 'senior-women-thermal-set',
      name: '어머니 기모 내의 상하세트 (베이지·퍼플)',
      category: '의류·패션',
      tag: '어르신·효도복',
      price: 25900,
      original: 34000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-153-senior-women-thermal-set.jpg',
      short: '부드러운 기모 안감의 여성 내의 상하세트 — 베이지·퍼플 2컬러, 상의·하의 사이즈 선택.',
      points: [
        '여성 기모 내의 상하세트 (상의 + 하의, 국산)',
        '베이지 · 퍼플 2컬러 / 상의·하의 사이즈 각각 선택 (L·XL·2XL)',
        '보온성 좋은 기모 안감으로 겨울철 이너웨어·부모님 내복으로 좋은 세트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['어르신', '효도복', '시니어', '부모님선물', '어머니옷', '기모내의', '내복세트', '상하세트', '중년여성', '발열내의', '겨울내복', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['베이지', '퍼플'] },
        { label: '사이즈(상의/하의)', values: ['L/L', 'L/XL', 'L/2XL', 'XL/L', 'XL/XL', 'XL/2XL', '2XL/L', '2XL/XL', '2XL/2XL'] }
      ]
      ,isClothing: true
    },
    {
      num: 154,
      id: 'senior-men-fleece-vest',
      name: '아버지 양털 안감 경량 누빔 패딩조끼 (블랙)',
      category: '의류·패션',
      tag: '어르신·효도복',
      price: 29900,
      original: 39000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-154-senior-men-fleece-vest.jpg',
      short: '양털 안감과 누빔 충전재로 따뜻한 남성 경량 패딩조끼 — 블랙, L(90~95)·3XL(100~105).',
      points: [
        '남성 양털 안감 경량 누빔 패딩조끼 (블랙)',
        'L(90-95) · 3XL(100-105) 2사이즈',
        '양털(퍼) 안감 + 누빔 충전재로 겨울 내외출 시 따뜻한 조끼',
        '아버지·할아버지 효도 선물로 좋은 실용 아이템',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['어르신', '효도복', '시니어', '부모님선물', '아버지옷', '남성조끼', '패딩조끼', '누빔조끼', '양털조끼', '방한조끼', '중년남성', '의류·패션'],
      optionGroups: [
        { label: '사이즈', values: ['L(90-95)', '3XL(100-105)'] }
      ]
      ,isClothing: true
    },
    {
      num: 155,
      id: 'senior-men-thermal-set',
      name: '아버지 기모 내복 상하세트 (블랙·그레이)',
      category: '의류·패션',
      tag: '어르신·효도복',
      price: 35900,
      original: 47000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-155-senior-men-thermal-set.jpg',
      short: '보온성 좋은 기모 내복 상하세트 — 블랙·그레이 2컬러, 상의·하의 사이즈 선택(95~110).',
      points: [
        '남성 기모 내복 상하세트 (상의 + 하의, 국산)',
        '블랙 · 그레이 2컬러 / 상의·하의 사이즈 각각 선택 (95~110)',
        '겨울철 보온 방한 기모 안감으로 따뜻한 내복',
        '아버지·할아버지 효도 선물로 좋은 실용 세트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['어르신', '효도복', '시니어', '부모님선물', '아버지옷', '남성내복', '기모내의', '내복세트', '상하세트', '중년남성', '발열내의', '겨울내복', '의류·패션'],
      optionGroups: [
        { label: '컬러', values: ['블랙', '그레이'] },
        { label: '사이즈(상의/하의)', values: ['95/95', '95/100', '95/105', '95/110', '100/95', '100/100', '100/105', '100/110', '105/95', '105/100', '105/105', '105/110', '110/95', '110/100', '110/105', '110/110'] }
      ]
      ,isClothing: true
    },
    {
      num: 156,
      id: 'songwol-hotel-towel-2p-box',
      name: '송월타올 감사타올 호텔수건 2P 손잡이박스 세트 (11조합)',
      category: '개업·방문선물',
      tag: '선물박스',
      price: 14900,
      original: 19500,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-156-songwol-hotel-towel-2p-box.jpg',
      short: '송월 호텔수건 2장을 손잡이 선물상자에 담은 세트 — 감사 라벨 포장으로 답례품에 딱.',
      points: [
        '송월타올 감사타올 호텔수건 2P + 손잡이 선물상자 세트',
        '진갈색·연갈색·아이보리·연회색·진회색 조합 11가지 (섞어서 포함)',
        '손잡이 상자에 "고맙습니다" 라벨 포장 — 칠순·팔순·결혼·행사 답례품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['송월타올', '호텔수건', '수건선물세트', '답례품', '개업선물', '방문선물', '선물박스', '손잡이박스', '감사타올', '결혼답례품', '칠순', '팔순', '개업·방문선물'],
      optionGroups: [
        { label: '수건 2매 조합', values: ['진갈색+연갈색', '진갈색+아이보리', '진갈색+연회색', '진갈색+진회색', '연갈색+아이보리', '연갈색+연회색', '연갈색+진회색', '아이보리+연회색', '아이보리+진회색', '연회색+진회색', '섞어서'] }
      ]
    },
    {
      num: 157,
      id: 'locknlock-4p-gift-set',
      name: '락앤락 클래식 4P 밀폐용기 기프트세트 2호 (선물박스)',
      category: '개업·방문선물',
      tag: '선물박스',
      price: 17900,
      original: 23500,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-157-locknlock-4p-gift-set.jpg',
      short: '락앤락 클래식 밀폐용기 4개를 손잡이 선물박스에 담은 기프트세트 — 실용적인 집들이·개업 선물.',
      points: [
        '락앤락 클래식 4P 밀폐용기 기프트세트 2호',
        '손잡이형 선물박스 포장 — 따로 포장할 필요 없이 바로 전하기 좋은 세트',
        '매일 쓰는 밀폐용기 4개 구성으로 실용적인 집들이·개업·방문 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['락앤락', '밀폐용기', '기프트세트', '선물세트', '집들이선물', '개업선물', '방문선물', '주방선물', '선물박스', '반찬통', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['클래식 4P 기프트세트 2호'] }
      ]
    },
    {
      num: 158,
      id: 'mcnulty-brazil-drip-coffee',
      name: '맥널티 핸드드립 커피 선물세트 브라질 세라도 NY2 (8g×7T)',
      category: '개업·방문선물',
      tag: '선물박스',
      price: 12900,
      original: 17000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-158-mcnulty-brazil-drip-coffee.jpg',
      short: '브라질 세라도 NY2 원두를 담은 핸드드립 커피 7티백 선물세트 — 커피 좋아하는 분께 실속 선물.',
      points: [
        '맥널티 핸드 드립커피 브라질 세라도 NY2 8g × 7T',
        '싱글 오리진 원두 100% (브라질 세라도) · 1포 8g × 7개입 선물 상자',
        '개봉해 바로 즐기는 핸드드립 커피 — 집들이·개업·방문 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['드립백', '핸드드립커피', '커피선물세트', '맥널티', '브라질', '원두', '커피답례품', '개업선물', '방문선물', '집들이선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['8g × 7T 1상자'] }
      ]
    },
    {
      num: 159,
      id: 'handmade-soap-gift-set-3',
      name: '천연 오일 수제 비누 선물세트 3구 + 쇼핑백',
      category: '개업·방문선물',
      tag: '선물박스',
      price: 23900,
      original: 31000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-159-handmade-soap-gift-set-3.jpg',
      short: '천연 오일로 만든 수제 비누 3구 선물세트 — 쇼핑백 포함, 집들이·명절·단체 답례품.',
      points: [
        '천연 오일 수제 비누 선물세트 3구 (비누 3개 + 쇼핑백)',
        '국내 제작 수제 비누 · 저자극 보습 세안용 (플라워 문양)',
        '선물 상자 + 쇼핑백 포장으로 바로 전하기 좋은 답례품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수제비누', '비누선물세트', '천연비누', '선물세트', '쇼핑백', '답례품', '집들이선물', '개업선물', '방문선물', '명절선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['3구 세트 (비누 3개 + 쇼핑백)'] }
      ]
    },
    {
      num: 160,
      id: 'winter-socks-gift-set-5',
      name: '겨울 양말 선물세트 5켤레 박스포장 (고양이·클스마스)',
      category: '의류·패션',
      tag: '양말 선물세트',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-160-winter-socks-gift-set-5.jpg',
      short: '따뜻한 겨울 양말 5켤레를 선물 박스에 담은 세트 — 고양이·클스마스 2디자인.',
      points: [
        '겨울 양말 선물세트 5켤레 + 선물 박스 포장',
        '고양이 · 클스마스 2디자인 (클스마스 디자인은 +200원)',
        '박스포장이라 따로 포장할 필요 없이 바로 전하기 좋은 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['양말선물세트', '답례품', '개업선물', '단체선물', '겨울선물', '겨울양말', '양말', '박스포장', '고양이양말', '크리스마스', '의류·패션'],
      optionGroups: [
        { label: '디자인', values: ['고양이', '클스마스 (+200원)'] }
      ]
      ,optionExtra: { '클스마스 (+200원)': 200 }
      ,isClothing: true
    },
    {
      num: 161,
      id: 'cookplus-gift-set-2-300ml-4p',
      name: '쿡플러스 2호 선물세트 300ml 4P (냉동밥·반찬 보관용기 · 선물박스)',
      category: '개업·방문선물',
      tag: '선물박스',
      price: 6000,
      original: 7900,
      discount: 24,
      badge: '실속',
      badgeClass: 'hot',
      image: 'assets/product-161-cookplus-gift-set-2.jpg',
      short: '그린·화이트 인쇄 선물박스에 담은 국산 300ml 식품용기 4개입 — 냉동밥·반찬 보관용, 6,000원대 실속 답례품.',
      points: [
        '쿡플러스 2호 선물세트 300ml 4개입 (인쇄 선물박스 포장)',
        '그린·화이트 인쇄 선물박스에 담아 따로 포장할 필요 없는 국산 식품용기',
        '냉동밥 보관·반찬 보관·냉장고 정리용기로 매일 쓰는 실용 구성',
        '국산(대한민국) / 300ml 4개입 / 제조사 한아름리빙',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['쿡플러스', '선물세트', '반찬통', '밀폐용기', '냉동밥보관', '냉장고정리', '식품용기', '용기세트', '답례품', '집들이선물', '개업선물', '방문선물', '6천원', '6000원', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['300ml 4개입 선물세트'] }
      ]
    },
    {
      num: 162,
      id: 'cookplus-gift-set-1-300ml-3p',
      name: '쿡플러스 1호 선물세트 300ml 3P (냉동밥·반찬 보관용기 · 선물박스)',
      category: '개업·방문선물',
      tag: '선물박스',
      price: 4500,
      original: 5900,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-162-cookplus-gift-set-1.jpg',
      short: '선물박스에 담은 국산 300ml 식품용기 3개입 — 4,500원대 부담 없는 실속 답례품.',
      points: [
        '쿡플러스 1호 선물세트 300ml 3개입 (선물박스 포장)',
        '그린·화이트 인쇄 선물박스에 담아 그대로 전하기 좋은 국산 식품용기',
        '냉동밥 보관·반찬 보관·냉장고 정리용기로 매일 쓰는 실용 구성',
        '국산(대한민국) / 300ml 3개입 / 제조사 한아름리빙',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['쿡플러스', '선물세트', '반찬통', '밀폐용기', '냉동밥보관', '냉장고정리', '식품용기', '용기세트', '답례품', '집들이선물', '개업선물', '방문선물', '4천원', '4500원', '가성비', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['300ml 3개입 선물세트'] }
      ]
    },
    {
      num: 163,
      id: 'posse-round-plate-lid-set-box',
      name: '[박스포장] 포어스 원형접시 뚜껑세트 그레이 (무지박스·칼라박스)',
      category: '개업·방문선물',
      tag: '선물박스',
      price: 5900,
      original: 7900,
      discount: 25,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-163-posse-plate-lid-set-box.jpg',
      short: '전자레인지용 커버로 쓰는 원형 접시 뚜껑세트 — 무지박스 또는 칼라박스 포장, 국산 PP.',
      points: [
        '[박스포장] 포어스 원형접시 뚜껑세트 그레이',
        '전자레인지 조리 시 기름 튐 방지 커버 겸 받침 접시',
        'PP(폴리프로필렌) 재질 · 국산 · 그레이',
        '박스 선택: 무지박스 5,900원 / 칼라박스 (+600원) 6,500원',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['포어스', '원형접시', '접시뚜껑', '전자레인지커버', '전자렌지받침', '기름튐방지', '푸드커버', '선물박스', '답례품', '집들이선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '박스', values: ['무지박스', '칼라박스 (+600원)'] }
      ]
      ,optionExtra: { '칼라박스 (+600원)': 600 }
    },
    {
      num: 164,
      id: 'mini-first-aid-box',
      name: '직사각 비상구급함 소형 (반투명 칸막이 구급상자 · 국산)',
      category: '개업·방문선물',
      price: 3500,
      original: 4700,
      discount: 26,
      badge: '실속',
      badgeClass: 'hot',
      image: 'assets/product-164-mini-first-aid-box.jpg',
      short: '반투명 소형 구급함 — 칸막이로 응급용품을 나눠 담는 휴대용 구급상자, 3,500원 실속 생활용품.',
      points: [
        '직사각 비상구급함 소형 (칸막이 구급상자)',
        '반투명 재질로 안이 보이고 칸막이로 응급용품을 나눠 보관',
        '국산 · 휴대용 소형 사이즈 — 집·차량·사무실 비상용',
        '구급함 본체 단품 (약품·응급용품 미포함)',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['구급함', '비상구급함', '구급상자', '응급용품', '상비약함', '보관함', '수납케이스', '반투명', '생활용품', '개업선물', '방문선물', '3500원', '실속', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['직사각 비상구급함 소형 1개'] }
      ]
    },
    {
      num: 165,
      id: 'fold-boston-bag-cabin',
      name: '폴드 접이식 기내용 보스턴백 (45×33.5cm · 3컬러)',
      category: '여행·캐리어',
      price: 29900,
      original: 39000,
      discount: 23,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-165-fold-boston-bag.jpg',
      short: '접어서 가방에 쏙 넣어 다니는 폴드 보스턴백 — 기내용 캐리어에 걸쳐 쓰는 대용량 여행가방, 3컬러.',
      points: [
        '폴드 접이식 여행용 보스턴백 (기내용 캐리어 보조가방)',
        '캐리어 손잡이에 걸쳐 쓰는 보스턴백 — 접으면 작게 접혀 휴대 간편',
        '45 × 33.5cm · 로즈핑크 · 그린 · 베이비핑크 3컬러',
        '"Chase Goals" 캐릭터 프린트 · 가벼운 원단',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['보스턴백', '접이식가방', '폴드백', '여행가방', '기내용가방', '캐리어보조가방', '여행용품', '짐가방', '기내반입', '여행', '여행·캐리어'],
      optionGroups: [
        { label: '색상', values: ['로즈핑크', '그린', '베이비핑크'] }
      ]
    },
    {
      num: 166,
      id: 'm35-morningtone-carry-on-20',
      name: 'M35 모닝톤 기내용 캐리어 20인치 (4디자인)',
      category: '여행·캐리어',
      price: 78900,
      original: 99000,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-166-carry-on-20.jpg',
      short: '기내 반입 사이즈 20인치 캐리어 — M35 시리즈 4가지 디자인(ANALOGUE·FLAMINGO·VIVID LONDON·CLOUD).',
      points: [
        'M35 모닝톤 기내용 캐리어 20인치',
        '기내 반입 가능한 20인치 사이즈 · 4가지 디자인 선택',
        'M35 ANALOGUE 20 · M35 FLAMINGO 20 · M35 VIVID LONDON 20 · M35 CLOUD 20',
        '여행·출장용 하드 캐리어',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['캐리어', '기내용캐리어', '20인치캐리어', '여행가방', '하드캐리어', '모닝톤', 'M35', '기내반입', '여행용품', '여행', '여행·캐리어'],
      optionGroups: [
        { label: '디자인', values: ['M35 ANALOGUE 20', 'M35 FLAMINGO 20', 'M35 VIVID LONDON 20', 'M35 CLOUD 20'] }
      ]
    },
    {
      num: 167,
      id: 'cupcake-towel-favor',
      name: '컵케이크 수건 답례품 (컬러 랜덤 · 개별 포장)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7000,
      original: 9200,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-167-cupcake-towel-favor.jpg',
      short: '컵케이크 모양으로 접어 리본 포장한 핸드타월 답례품 — 돌잔치·행사·개업 답례용, 컬러 랜덤 발송.',
      points: [
        '컵케이크 모양 핸드타월 답례품 (개별 포장)',
        '지름 8.5×7cm · 펼치면 30×30cm 핸드타월 1개',
        '리본·컵케이크 포장지로 개별 포장된 답례품',
        '컬러 랜덤 발송 (포장 리본·부자재는 조금씩 다를 수 있음)',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['컵케이크수건', '수건답례품', '핸드타월', '돌잔치답례품', '행사답례품', '답례품', '개업선물', '방문선물', '수건', '랜덤발송', '개업·방문선물'],
      optionGroups: [
        { label: '컬러', values: ['랜덤 발송'] }
      ]
    },
    {
      num: 168,
      id: 'bear-hand-towel',
      name: '베어 핸드타월 답례품 (개별 포장 · 베이지·크림)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7500,
      original: 9900,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-168-bear-hand-towel.jpg',
      short: '곰 인형이 달린 핸드타월 답례품 — 불투명 개별 포장가방에 담아 바로 나눠 주기 좋은 돌잔치·행사 답례품.',
      points: [
        '베어 핸드타월 돌잔치 답례품 (개별 불투명 포장)',
        '손수건 29×29cm · 곰 11×15cm · 포장 가방 13×17cm',
        '베이지·크림 색상 · 개별 포장가방 포장',
        '불량 포장 외 교환 불가 안내',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['베어핸드타월', '곰수건', '수건답례품', '핸드타월', '돌잔치답례품', '행사답례품', '답례품', '개업선물', '방문선물', '수건', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['베어 핸드타월 1개 (개별 포장)'] }
      ]
    },
    {
      num: 169,
      id: 'glass-mug-2p-set',
      name: '유리머그 2P 세트 (손잡이 유리컵 · 전용 박스 포장)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7000,
      original: 9200,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-169-glass-mug-2p-set.jpg',
      short: '손잡이가 달린 유리머그 2개를 전용 박스에 담은 세트 — 흔들리지 않는 전용 박스 포장, 7,000원대 답례품.',
      points: [
        '유리머그 2p 세트 (손잡이 유리컵 2개)',
        '73×87mm 유리제 · 2개 1세트',
        '손잡이 박스에 2개가 고정된 전용 박스 포장',
        '배송 중 파손 시 사진 첨부 후 교환·환불 접수 (수령 후 7일 이내)',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['유리머그', '머그컵', '유리컵', '머그2p', '유리머그2p', '답례품', '집들이선물', '개업선물', '방문선물', '커피잔', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['유리머그 2p 세트 (전용 박스)'] }
      ]
    },
    {
      num: 170,
      id: 'microfiber-dishcloth-10p',
      name: '극세사 벨벳 다용도 행주 10p (색상 랜덤)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7000,
      original: 9200,
      discount: 24,
      badge: '실속',
      badgeClass: 'hot',
      image: 'assets/product-170-microfiber-dishcloth-10p.jpg',
      short: '보들보들 극세사 벨벳 원단의 다용도 행주 10장 — 주방 수세미·행주로 두루 쓰는 7,000원대 실속 답례품.',
      points: [
        '극세사 벨벳 다용도 주방 수세미 행주 10p',
        '25×16cm · 극세사 벨벳 원단',
        '색상 랜덤 발송',
        '설거지·행주·청소용으로 두루 쓰는 실용 구성',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['극세사행주', '행주', '주방행주', '수세미', '행주10p', '벨벳행주', '답례품', '주방선물', '개업선물', '방문선물', '랜덤발송', '개업·방문선물'],
      optionGroups: [
        { label: '색상', values: ['랜덤 발송'] }
      ]
    },
    {
      num: 171,
      id: 'embroidery-hand-towel',
      name: '자수 핸드타월 (그레이·베이지 · 35×75cm)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7000,
      original: 9200,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-171-embroidery-hand-towel.jpg',
      short: '은은한 자수가 들어간 면 핸드타월 — 그레이·베이지 2색, 35×75cm 넉넉한 크기.',
      points: [
        '생활용품 자수 수건 핸드타월 (면 35×75cm)',
        '색상 선택: 그레이 / 베이지',
        '은은한 자수 포인트 · 면 원단',
        '50장 이상 자수 커스텀 제작 문의 가능 (제작 15일)',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['자수수건', '자수핸드타월', '핸드타월', '수건', '타월', '답례품', '개업선물', '방문선물', '그레이', '베이지', '개업·방문선물'],
      optionGroups: [
        { label: '색상', values: ['그레이', '베이지'] }
      ]
    },
    {
      num: 172,
      id: 'ginseng-soap-4set',
      name: '건강한 인삼비누 4개입 선물세트 (90g×4)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-172-ginseng-soap-4set.jpg',
      short: '인삼 추출물과 인삼향을 담은 고체비누 4개입 — 선물 상자에 담긴 인삼비누 세트.',
      points: [
        '건강한 인삼비누 4개입 (90g × 4개입)',
        '인삼추출물·인삼향 고체비누 · 세안·세수 겸용',
        '화장품 품질표시: 제조업자 (주)크리오디엔에스 / 책임판매업자 (주)크리오',
        '사용기한은 제품 하단 별도 표기 · 사용상 주의사항은 상품 상세 참고',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['인삼비누', '비누', '비누선물세트', '고체비누', '세안비누', '선물세트', '답례품', '개업선물', '방문선물', '집들이선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['인삼비누 4개입 (90g×4)'] }
      ]
    },
    {
      num: 173,
      id: 'canvas-eco-bag-35',
      name: '캔버스 에코백 화이트 (35×27cm · 데일리 숄더백)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7000,
      original: 9200,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-173-canvas-eco-bag.jpg',
      short: '무지 캔버스 원단의 화이트 에코백 — 가로 35×세로 27cm, 끈 21cm 데일리 숄더·쇼퍼백.',
      points: [
        '화이트 무지 캔버스 에코백 (가로S)',
        '가로 35cm × 세로 27cm × 끈 21cm · 무게 약 86g',
        '캔버스(면) 원단의 데일리 숄더백·쇼퍼백',
        '낱개 구매 상품 / 5만원 이상 무료배송'
      ],
      keywords: ['에코백', '캔버스백', '캔버스에코백', '무지에코백', '숄더백', '쇼퍼백', '가방', '답례품', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['화이트 에코백 35×27cm'] }
      ]
    },
    {
      num: 174,
      id: 'touch-knit-gloves-6color',
      name: '눈꽃 터치 니트 장갑 (6컬러 · 스마트폰 터치 · FREE)',
      category: '겨울의류·방한',
      price: 7500,
      original: 9900,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-174-touch-knit-gloves.jpg',
      short: '눈꽃 패턴 니트 장갑 — 스마트폰 터치 가능, 기모 안감으로 따뜻한 겨울 장갑, 6컬러.',
      points: [
        '눈꽃 패턴 터치 니트 장갑 (FREE 사이즈)',
        '너비 10.5cm × 총기장 21cm · 기모 안감',
        '스마트폰 터치 기능 · 손세탁 권장',
        '색상 6종: 블랙 · 네이비 · 그레이 · 핑크 · 카키 · 다크그레이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['장갑', '니트장갑', '터치장갑', '겨울장갑', '방한장갑', '눈꽃장갑', '기모장갑', '스마트폰터치', '겨울용품', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['블랙', '네이비', '그레이', '핑크', '카키', '다크그레이'] }
      ]
      ,isClothing: true
    },
    {
      num: 175,
      id: 'gupo-guksu-gift-set-5',
      name: '구포국수 5종 선물세트 (250g×5봉 · 둥글레·비트·콩 소면)',
      category: '식품·명절선물',
      tag: '국수세트',
      price: 13900,
      original: 17500,
      discount: 21,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-175-guksu-gift-set-5.jpg',
      short: '명절·집들이·답례 선물로 좋은 구포국수 5종 선물세트 — 둥글레·비트·콩 등을 담은 250g×5봉 박스 포장.',
      points: [
        '구포국수 5종 선물세트 (250g × 5봉 · 선물박스 포장)',
        '둥글레·비트·콩·소면 등 5가지 국수 구성 (상세 구성은 상품 정보 참고)',
        '상품군: 가공식품 / 유통기한: 제조일로부터 1년 (제조연월일 2026년)',
        '원산지: 국내(부산) · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['구포국수', '국수선물세트', '국수세트', '소면', '건면', '둥글레', '비트', '콩국수', '명절선물', '설날선물', '답례품', '집들이선물', '선물세트', '가공식품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['5종 선물세트 250g×5봉'] }
      ]
    },
    {
      num: 176,
      id: 'gupo-guksu-gift-set-4',
      name: '구포국수 4종 선물세트 (250g×4봉 · 둥글레·시금치·소면·자색고구마)',
      category: '식품·명절선물',
      tag: '국수세트',
      price: 11900,
      original: 15000,
      discount: 21,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-176-guksu-gift-set-4.jpg',
      short: '둥글레·시금치·소면·자색고구마 4가지 색국수 250g×4봉 선물세트 — 알뜰한 명절·답례 선물.',
      points: [
        '구포국수 4종 선물세트 (250g × 4봉 · 선물박스 포장)',
        '둥글레·시금치·소면·자색고구마 4가지 구성',
        '상품군: 가공식품 / 유통기한: 제조일로부터 1년 (제조연월일 2026년)',
        '원산지: 국내(부산) · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['구포국수', '국수선물세트', '국수세트', '소면', '건면', '시금치국수', '자색고구마국수', '명절선물', '설날선물', '답례품', '집들이선물', '선물세트', '가공식품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['4종 선물세트 250g×4봉'] }
      ]
    },
    {
      num: 177,
      id: 'chakhan-nurungji-mixed-1-2kg',
      name: '착한누룽지 혼합세트 1.2kg (현미·백미·찹쌀·흑미·보리 120g×10봉)',
      category: '식품·명절선물',
      tag: '국수세트',
      price: 29900,
      original: 38000,
      discount: 21,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-177-nurungji-mixed-1-2kg.jpg',
      short: '현미·백미·찹쌀·흑미·보리 5가지 누룽지를 담은 1.2kg 박스 선물세트 — 끓는 물만 부으면 되는 간편 누룽지.',
      points: [
        '현미·백미·찹쌀·흑미·보리 혼합 누룽지 세트 1,200g (120g × 10봉 · 박스 포장)',
        '상품군: 가공식품 / 식품의 유형: 기타 곡물 가공품',
        '유통기한: 제조일로부터 8개월 (수시 생산 · 제조일자는 상품 하단 표기)',
        '원산지: 국내산 (대전 생산) · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['누룽지', '누룽지선물세트', '혼합누룽지', '현미누룽지', '찹쌀누룽지', '흑미누룽지', '보리누룽지', '간식', '명절선물', '설날선물', '답례품', '부모님선물', '선물세트', '가공식품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['혼합세트 1200g (120g×10봉)'] }
      ]
    },
    {
      num: 178,
      id: 'lettering-embroidery-towel-5p',
      name: '순면 파스텔 레터링자수 수건 5P 세트 (국산)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 24900,
      original: 32000,
      discount: 22,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-178-towel-5p-lettering.jpg',
      short: '파스텔 5컬러에 레터링 자수를 넣은 순면 수건 5장 세트 — 국산 원단, 집들이·개업 답례품.',
      points: [
        '순면 파스텔 레터링자수 수건 5P 세트 (국산)',
        '파스텔 컬러 5장 구성 · 레터링 자수 포인트',
        '원산지: 국내산 · 면 100% 순면 타월',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수건', '수건세트', '수건5장', '타월', '면타월', '답례품', '개업선물', '집들이선물', '방문선물', '레터링수건', '자수수건', '파스텔수건', '국산수건', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['수건 5장 세트'] }
      ]
    },
    {
      num: 179,
      id: 'butterfly-bow-towel-3p',
      name: '나비 샤링 왕관자수 수건 3P 세트 (화이트·옐로우·핑크)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 25900,
      original: 33000,
      discount: 22,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-179-towel-3p-butterfly-bow.jpg',
      short: '왕관 자수와 나비 샤링 장식이 들어간 수건 3장 세트 — 화이트·옐로우·핑크, 선물 포장.',
      points: [
        '나비 샤링 왕관자수 수건 3P 세트',
        '구성: 화이트 · 옐로우 · 핑크 3장',
        '왕관 자수 + 나비 샤링 포인트 · 개별 포장',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수건', '수건세트', '수건3장', '타월', '왕관자수', '나비샤링', '답례품', '개업선물', '집들이선물', '방문선물', '선물세트', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['수건 3장 세트 (화이트·옐로우·핑크)'] }
      ]
    },
    {
      num: 180,
      id: 'butterfly-bow-towel-2p',
      name: '나비 샤링 왕관자수 수건 2P 세트 (옐로우·블루)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 17900,
      original: 23000,
      discount: 22,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-180-towel-2p-butterfly-bow.jpg',
      short: '왕관 자수와 나비 샤링 장식이 들어간 수건 2장 세트 — 옐로우·블루, 가벼운 답례 선물.',
      points: [
        '나비 샤링 왕관자수 수건 2P 세트',
        '구성: 옐로우 · 블루 2장',
        '왕관 자수 + 나비 샤링 포인트 · 개별 포장',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수건', '수건세트', '수건2장', '타월', '왕관자수', '나비샤링', '답례품', '개업선물', '집들이선물', '방문선물', '선물세트', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['수건 2장 세트 (옐로우·블루)'] }
      ]
    },
    {
      num: 181,
      id: 'pastel-face-towel-3p',
      name: '순면 파스텔 세면 수건 3P 세트 (국산 · 블루·옐로우·민트)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 28900,
      original: 37000,
      discount: 22,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-181-towel-3p-pastel.jpg',
      short: '국산 순면 세면 수건 3장 세트 — 파스텔 블루·옐로우·민트, 손님용·답례품으로 좋은 도톰한 타월.',
      points: [
        '순면 파스텔 세면 수건 3P 세트 (국산)',
        '구성: 블루 · 옐로우 · 민트 3장',
        '원산지: 국내산 · 순면 타월',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수건', '수건세트', '세면수건', '타월', '국산수건', '파스텔수건', '답례품', '개업선물', '집들이선물', '방문선물', '손님용수건', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['세면 수건 3장 세트'] }
      ]
    },
    {
      num: 182,
      id: 'cheer-embroidery-towel-150g',
      name: '응원 자수 수건 150g (LUCK·나는베리굿·럭키걸)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 12900,
      original: 16900,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-182-cheer-towel-150g.jpg',
      short: '합격·생일·퇴사 응원 문구를 자수로 넣은 150g 도톰 수건 — LUCK이다·나는베리굿이다·럭키걸입니다 3문구.',
      points: [
        '응원 자수 수건 150g (도톰한 면 타월)',
        '문구 선택: LUCK이다 / 나는베리굿이다 / 럭키걸입니다',
        '합격 기원·생일·퇴사·입학 축하 선물용 자수 문구',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수건', '응원수건', '자수수건', '합격기원', '퇴사선물', '생일선물', '답례품', '개업선물', '방문선물', '문구수건', '타월', '개업·방문선물'],
      optionGroups: [
        { label: '문구', values: ['LUCK이다', '나는베리굿이다', '럭키걸입니다'] }
      ]
    },
    {
      num: 183,
      id: 'hotel-towel-soft-white',
      name: '프리미엄 호텔 수건 소프트 (화이트 · 도톰한 타월)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 9900,
      original: 13000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-183-hotel-towel-soft.jpg',
      short: '호텔식 도톰한 화이트 수건 — 부드러운 감촉과 높은 흡수력, 집들이·개업 답례품으로 좋은 기본 수건.',
      points: [
        '프리미엄 호텔 수건 소프트 (화이트)',
        '도톰하고 부드러운 호텔식 타월 · 높은 흡수력',
        '색상: 화이트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수건', '호텔수건', '타월', '화이트수건', '답례품', '개업선물', '집들이선물', '방문선물', '도톰한수건', '프리미엄수건', '개업·방문선물'],
      optionGroups: [
        { label: '색상', values: ['화이트'] }
      ]
    },
    {
      num: 184,
      id: 'cotton-towel-gray-beige',
      name: '순면 욕실 코튼 타월 답례품 (그레이·베이지)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 9900,
      original: 13000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-184-cotton-towel-gray-beige.jpg',
      short: '차분한 그레이·베이지 2색 순면 타월 — 욕실·세면·행사 답례품으로 좋은 코튼 타월.',
      points: [
        '순면 욕실 흡수력 코튼 타월 답례품',
        '색상 선택: 그레이 / 베이지',
        '순면 코튼 원단 · 욕실·세면용',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수건', '타월', '코튼타월', '욕실수건', '그레이수건', '베이지수건', '답례품', '개업선물', '집들이선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '색상', values: ['그레이', '베이지'] }
      ]
    },
    {
      num: 185,
      id: 'crown-embroidery-diamond-towel',
      name: '수건 왕관자수 순면 다이아무늬 (4컬러)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 10900,
      original: 14000,
      discount: 22,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-185-crown-embroidery-towel.jpg',
      short: '다이아무늬 원단에 왕관 자수를 넣은 순면 수건 — 레드·화이트·그린·블루 4컬러.',
      points: [
        '수건 왕관자수 순면 다이아무늬',
        '색상 선택: 레드 / 화이트 / 그린 / 블루',
        '다이아 패턴 원단 + 왕관 자수 포인트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수건', '타월', '왕관자수', '다이아수건', '답례품', '개업선물', '집들이선물', '방문선물', '4컬러수건', '개업·방문선물'],
      optionGroups: [
        { label: '색상', values: ['레드', '화이트', '그린', '블루'] }
      ]
    },
    {
      num: 186,
      id: 'plaid-reversible-scarf-mens',
      name: '남성 격자 양면 목도리 (그레이·블랙 · 겨울 방한)',
      category: '겨울의류·방한',
      price: 10900,
      original: 14000,
      discount: 22,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-186-plaid-scarf-mens.jpg',
      short: '격자 패턴 양면 목도리 — 두툼한 겨울 방한 목도리, 그레이·블랙 2색.',
      points: [
        '겨울 남성 패션 격자 양면 목도리',
        '색상 선택: 그레이 / 블랙',
        '도톰한 양면 격자 패턴 · 남녀 공용 가능',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['목도리', '남성목도리', '격자목도리', '양면목도리', '머플러', '방한용품', '겨울용품', '겨울선물', '답례품', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['그레이', '블랙'] }
      ]
      ,isClothing: true
    },
    {
      num: 187,
      id: 'reversible-knit-scarf-womens',
      name: '여성 양면 니트 스카프 머플러 (그레이·블랙)',
      category: '겨울의류·방한',
      price: 16900,
      original: 22000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-187-knit-scarf-womens.jpg',
      short: '부드러운 양면 니트 스카프 — 따뜻하고 가벼운 여성용 겨울 목도리, 그레이·블랙.',
      points: [
        '양면 니트 스카프 겨울용 여자 머플러',
        '색상 선택: 그레이 / 블랙',
        '부드러운 니트 원단 · 양면 착용 가능',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['목도리', '여성목도리', '니트스카프', '머플러', '스카프', '양면목도리', '방한용품', '겨울용품', '겨울선물', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['그레이', '블랙'] }
      ]
      ,isClothing: true
    },
    {
      num: 188,
      id: 'dress-socks-10p-wave',
      name: '남성 신사 정장양말 10켤레 (모자무늬 · 검정·회색)',
      category: '의류·패션',
      tag: '양말 선물세트',
      price: 16900,
      original: 22000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-188-dress-socks-10p.jpg',
      short: '정장·비즈니스에 어울리는 신사양말 10켤레 세트 — 모자무늬 패턴, 검정·회색.',
      points: [
        '남자 신사 정장양말 정장양말(모자) 10켤레',
        '색상 선택: 검정색 / 회색 / 랜덤 색상 임의 발송',
        '국내산 · 정장·비즈니스용 중목 양말',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['양말', '정장양말', '신사양말', '남성양말', '양말세트', '양말10켤레', '선물세트', '답례품', '명절선물', '의류·패션'],
      optionGroups: [
        { label: '색상', values: ['검정색', '회색', '랜덤 색상 임의 발송'] }
      ]
    },
    {
      num: 189,
      id: 'fleece-warm-indoor-slippers',
      name: '극세사 보온 실내슬리퍼 (5타입 · 겨울 홈슈즈)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7900,
      original: 10000,
      discount: 21,
      badge: '실속',
      badgeClass: 'hot',
      image: 'assets/product-189-fleece-indoor-slippers.jpg',
      short: '극세사 원단으로 따뜻한 겨울 실내슬리퍼 — 여성용 4컬러·남성용 그레이, 5타입.',
      points: [
        '따뜻한 겨울 홈 실내화 극세사 보온 실내슬리퍼',
        '타입 선택: 베이지 여성용 / 레드 여성용 / 핑크 여성용 / 그레이 여성용 / 그레이 남성용',
        '극세사 보온 원단 · 가정용 실내화',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['실내화', '실내슬리퍼', '슬리퍼', '겨울실내화', '홈슈즈', '극세사', '보온', '방한', '집들이선물', '답례품', '개업·방문선물'],
      optionGroups: [
        { label: '타입', values: ['베이지 여성용', '레드 여성용', '핑크 여성용', '그레이 여성용', '그레이 남성용'] }
      ]
    },
    {
      num: 190,
      id: 'modern-color-mug-red',
      name: '모던 심플컬러 도자기 머그컵 레드 (국산)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 10900,
      original: 14000,
      discount: 22,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-190-modern-mug-red.jpg',
      short: '선명한 레드 컬러의 모던 도자기 머그컵 — 국산, 홈카페·사무실·개업 답례품.',
      points: [
        '모던 심플컬러 머그컵 (레드) 도자기 머그잔',
        '원산지: 국내산 · 제조사 케이아트',
        '깔끔한 원색 레드 컬러 · 홈카페·사무실용',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['머그컵', '머그잔', '도자기머그컵', '레드머그컵', '홈카페', '커피잔', '답례품', '개업선물', '집들이선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '색상', values: ['레드'] }
      ]
    },
    {
      num: 191,
      id: 'stella-mug',
      name: '스텔라 머그컵 (플라워 도자기 머그잔)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 10900,
      original: 14000,
      discount: 22,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-191-stella-mug.jpg',
      short: '플라워 패턴이 들어간 스텔라 도자기 머그컵 — 홈카페·선물용 감성 머그잔.',
      points: [
        '스텔라 머그컵 (도자기 머그잔)',
        '플라워 패턴 포인트 · 홈카페·커피·차 겸용',
        '원산지: 중국 · 선물용 도자기 머그컵',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['머그컵', '머그잔', '스텔라머그컵', '플라워머그컵', '도자기머그컵', '홈카페', '커피잔', '답례품', '개업선물', '집들이선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['스텔라 머그컵 1개'] }
      ]
    },
    {
      num: 192,
      id: 'steel-cutlery-2p-silver',
      name: '스텐 2인용 실버 수저세트 (숟가락·젓가락 · 선물박스)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 15900,
      original: 20900,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-192-steel-cutlery-2p-silver.jpg',
      short: '스테인리스 2인용 실버 수저세트 — 숟가락·젓가락 2벌, 선물박스 포장, 신혼·집들이 선물.',
      points: [
        '스텐 2인용 실버 수저세트 (신혼부부·집들이 선물)',
        '구성: 숟가락 2 · 젓가락 2 (2인용) · 선물박스 포장',
        '스테인리스 실버 컬러 · 원산지 중국',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수저세트', '수저', '스텐수저', '2인수저세트', '커트러리', '신혼부부선물', '집들이선물', '답례품', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['2인용 수저세트 (실버)'] }
      ]
    },
    {
      num: 193,
      id: 'hanabi-couple-cutlery',
      name: '하나비 부부 수저세트 (국산 · 테이블아트)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 15900,
      original: 20900,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-193-hanabi-couple-cutlery.jpg',
      short: '국산 하나비 부부 수저세트 — 숟가락·젓가락 2벌이 박스에 담긴 신혼·명절 선물세트.',
      points: [
        '하나비 부부 수저세트 (국산 · 제조사 테이블아트)',
        '숟가락·젓가락 2인용 · 선물박스 구성',
        '원산지: 대한민국 · 상품군: 주방용품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수저세트', '부부수저', '하나비', '국산수저', '2인수저세트', '신혼부부선물', '명절선물', '답례품', '집들이선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['부부 수저세트 2인용'] }
      ]
    },
    {
      num: 194,
      id: 'smile-ceramic-cutlery-2p',
      name: '스마일 도자기 숟가락·젓가락 2인 세트 (세라믹)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7900,
      original: 10000,
      discount: 21,
      badge: '실속',
      badgeClass: 'hot',
      image: 'assets/product-194-smile-ceramic-cutlery-2p.jpg',
      short: '웃는 얼굴이 그려진 도자기 숟가락·젓가락 2인 세트 — 귀여운 세라믹 수저, 집들이·개업 답례품.',
      points: [
        '스마일 도자기 숟가락 젓가락 2인 수저세트',
        '구성: 스마일 도자기 숟가락·젓가락 2인 세트',
        '재질: 도자기제 · 크기 27×13cm (268g)',
        '원산지: 중국 · 상품군: 주방용품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수저세트', '도자기수저', '스마일수저', '세라믹수저', '2인수저세트', '집들이선물', '답례품', '개업선물', '방문선물', '귀여운수저', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['스마일 2인 수저세트'] }
      ]
    },
    {
      num: 195,
      id: 'steel-kimchi-container-1800',
      name: '스테인리스 김치통 반찬통 밀폐용기 1800ml (메띠끄)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 12900,
      original: 17000,
      discount: 24,
      badge: '추천',
      badgeClass: 'pick',
      image: 'assets/product-195-steel-kimchi-container-1800.jpg',
      short: '스테인리스 1800ml 김치통·반찬통 — 밀폐 뚜껑과 고무 패킹으로 냉장고 보관에 좋은 용기.',
      points: [
        '스테인리스 김치통 반찬통 밀폐용기 1800ml (메띠끄)',
        '재질: 스테인리스·PP·고무제 · 용량 1800ml',
        '원산지: 중국 · 제조자: 펀타스틱',
        '수입식품안전관리특별법에 따른 수입신고를 필한 제품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['김치통', '반찬통', '밀폐용기', '스텐용기', '스테인리스', '1800ml', '주방용품', '답례품', '집들이선물', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '용량', values: ['1800ml'] }
      ]
    },
    {
      num: 196,
      id: 'multi-veg-scissors',
      name: '다중날 다용도 채소 가위 (샐러드·채칼 · 스테인리스)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 12900,
      original: 17000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-196-multi-veg-scissors.jpg',
      short: '여러 겹의 날로 채소를 한 번에 써는 다용도 채소 가위 — 샐러드·김가루·채칼 겸용 주방가위.',
      points: [
        '다중 날 다용도 채소 가위 (멀티 채칼)',
        '여러 겹 날로 채소·샐러드 재료를 한 번에 절단',
        '스테인리스 날 · 주방·캠핑용',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['채소가위', '주방가위', '다용도가위', '채칼', '멀티가위', '샐러드', '주방용품', '주방용품', '답례품', '개업선물', '집들이선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['다중날 채소 가위 1개'] }
      ]
    },
    {
      num: 197,
      id: 'steel-handle-strainer',
      name: '스텐 핸들 채망 (거름망·채반 · 밀가루·면 건지기)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 11900,
      original: 15900,
      discount: 25,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-197-steel-handle-strainer.jpg',
      short: '손잡이가 달린 스테인리스 채망 — 밀가루 체·면 건지기·튀김 거름망으로 쓰는 주방 채반.',
      points: [
        '스테인리스 핸들 채망 (다용도 거름망)',
        '밀가루 체·면 건지기·튀김 거름망 겸용',
        '스테인리스 스틸 · 긴 손잡이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['채망', '거름망', '채반', '체', '스텐채망', '주방용품', '면건지기', '튀김망', '답례품', '개업선물', '집들이선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['스텐 핸들 채망 1개'] }
      ]
    },
    {
      num: 198,
      id: 'melamine-udon-bowl-5-red',
      name: '멜라민 우동면기 5호 빨강 (특면기 · 면기그릇)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 19900,
      original: 26000,
      discount: 23,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-198-melamine-udon-bowl-5.jpg',
      short: '빨간 컬러의 멜라민 우동면기 5호 — 가볍고 깨지지 않는 면기 그릇, 가정·업소용.',
      points: [
        '멜라민 특면기 5호 (빨강색 우동면기)',
        '가볍고 내구성 좋은 멜라민 소재',
        '우동·국수·냉면 그릇 · 5호 사이즈',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['우동면기', '면기', '멜라민그릇', '우동그릇', '국수그릇', '그릇', '주방용품', '답례품', '개업선물', '집들이선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['멜라민 특면기 5호 빨강'] }
      ]
    },
    {
      num: 199,
      id: 'honeycomb-shower-ball',
      name: '벌집 샤워볼 (4컬러 · 부드러운 목욕 스펀지)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 5900,
      original: 7900,
      discount: 25,
      badge: '실속',
      badgeClass: 'hot',
      image: 'assets/product-199-honeycomb-shower-ball.jpg',
      short: '벌집 모양 거품이 잘 나는 샤워볼 — 핑크·그린·옐로우·퍼플 4컬러, 욕실·목욕 선물.',
      points: [
        '벌집 샤워볼 (부드러운 샤워 스펀지)',
        '색상 선택: 핑크 / 그린 / 옐로우 / 퍼플',
        '벌집 구조로 거품이 풍부한 목욕·세안용 샤워볼',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['샤워볼', '목욕용품', '욕실용품', '샤워스펀지', '벌집샤워볼', '거품', '답례품', '개업선물', '집들이선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '색상', values: ['핑크', '그린', '옐로우', '퍼플'] }
      ]
    },
    {
      num: 200,
      id: 'diy-mini-leather-bag-5p',
      name: 'DIY 미니 가죽 가방 구디백 5P 세트 (소형 · 스카프)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 11900,
      original: 15900,
      discount: 25,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-200-diy-mini-leather-bag-5p.jpg',
      short: '미니 가죽 가방 모양 구디백 5개 세트 — 스카프 장식의 소형 답례품·선물 포장 가방.',
      points: [
        'DIY 미니 가죽 가방 구디백 스카프 5P 세트 (소형)',
        '구성: 미니 가죽 가방 5개 + 스카프 장식',
        '답례품·구디백·선물 포장용 소형 가방',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['구디백', '답례품', '가방', '미니가방', '가죽가방', '선물포장', 'DIY', '개업선물', '집들이선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['미니 가죽 가방 5P 세트'] }
      ]
    },
    {
      num: 201,
      id: 'vintage-baseball-cap',
      name: '빈티지 야구모자 볼캡 (5컬러 · 남녀공용)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 9900,
      original: 13000,
      discount: 24,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-201-vintage-baseball-cap.jpg',
      short: '빈티지 워싱 감성의 야구모자 볼캡 — 네이비·핑크·그레이·블랙·그린 5컬러, 남녀공용.',
      points: [
        '빈티지 야구모자 남녀공용 볼캡',
        '색상 선택: 네이비 / 핑크 / 그레이 / 블랙 / 그린',
        '데일리·골프·캠핑·여행용 야구모자',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '의류 상품으로 교환·반품 시 왕복 반품비 6,000원이 발생합니다'
      ],
      keywords: ['야구모자', '볼캡', '모자', '남녀공용', '빈티지모자', '데일리모자', '여행모자', '답례품', '개업선물', '방문선물', '개업·방문선물'],
      optionGroups: [
        { label: '색상', values: ['네이비', '핑크', '그레이', '블랙', '그린'] }
      ]
    },
    {
      num: 202,
      id: 'hotel-towel-box-2p-30',
      name: '30수 호텔수건 선물박스 2P 세트 (선물용 세면 타월)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 26900,
      original: 33700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-202-hotel-towel-box-2p.jpg',
      short: '30수 호텔 타월 2장을 선물박스에 담은 실속 수건 선물세트.',
      points: [
        '30수 호텔 타월 2장(2P) 구성',
        '선물박스 포장으로 개업·집들이·방문 답례에 그대로',
        '도톰한 30수 원단으로 일상 사용감이 좋은 호텔 타월',
        '명절·감사 인사 선물로 부담 없는 가격',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수건', '호텔수건', '타월', '수건선물세트', '수건세트', '2P', '선물박스', '답례품', '개업선물', '집들이', '방문선물', '세면타월'],
      optionGroups: [
        { label: '구성', values: ['2P 선물박스 세트'] }
      ]
    },
    {
      num: 203,
      id: 'hotel-towel-handlebox-2p-40',
      name: '40수 호텔수건 2P 손잡이박스 세트 (선물용 수건)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 26900,
      original: 33700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-203-hotel-towel-handlebox-2p.jpg',
      short: '40수 호텔 타월 2장을 손잡이 선물박스에 담아 전하는 수건 선물세트.',
      points: [
        '40수 호텔 타월 2장(2P) 구성',
        '손잡이가 있는 선물박스 포장으로 들고 가기 편한 방문 선물',
        '개업·집들이·감사 답례품으로 활용하기 좋은 수건 세트',
        '국내 유명 타월 제조사 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수건', '호텔수건', '타월', '수건선물세트', '수건세트', '2P', '손잡이박스', '답례품', '개업선물', '집들이', '방문선물', '감사선물'],
      optionGroups: [
        { label: '구성', values: ['2P 손잡이박스 세트'] }
      ]
    },
    {
      num: 204,
      id: 'towel-gift-box-2p-card',
      name: '수건 선물세트 2P (감사 답례품 · 박스·스티커 포함)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 27900,
      original: 34900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-204-towel-gift-box-2p.jpg',
      short: '호텔용 타월 2장을 박스에 담고 감사 스티커까지 포함한 답례품 세트.',
      points: [
        '호텔용 타월 2장(2P) 구성',
        '박스 포장 + 감사 스티커 포함으로 받는 분께 바로 전달 가능',
        '승진·개업·집들이·감사 인사 답례품으로 좋은 수건 세트',
        '실속 있는 가격대의 방문 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수건', '호텔수건', '수건선물세트', '수건세트', '2P', '답례품', '감사선물', '박스포장', '개업선물', '집들이', '방문선물'],
      optionGroups: [
        { label: '구성', values: ['2P 박스 세트 (스티커 포함)'] }
      ]
    },
    {
      num: 205,
      id: 'towel-200g-40-gift',
      name: '수건 200g 40수 선물용 세트 (도톰한 타월)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-205-towel-200g-40.jpg',
      short: '200g의 도톰한 40수 수건을 선물용으로 묶은 실속 수건 세트.',
      points: [
        '200g 40수 도톰한 원단의 수건 선물용 세트',
        '흡수력과 촉감이 좋아 실용적인 답례품',
        '개업·집들이·명절 선물로 부담 없는 가격',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수건', '40수수건', '수건세트', '수건선물세트', '200g', '타월', '선물용', '답례품', '개업선물', '집들이', '방문선물'],
      optionGroups: [
        { label: '구성', values: ['선물용 세트'] }
      ]
    },
    {
      num: 206,
      id: 'funny-quote-towel-4p',
      name: '웃긴 문구 자존감 수건 4종 세트 (친구·직장인 선물)',
      category: '개업·방문선물',
      price: 28900,
      original: 36200,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-206-funny-quote-towel-4p.jpg',
      short: '웃긴 문구를 자수로 새긴 수건 4종 세트 — 친구·직장인 선물로 센스 있는 응원 타월.',
      points: [
        '문구 자수 수건 4종 세트',
        '생일·응원·퇴사·개업 축하 선물로 센스 있는 위트 있는 문구',
        '실용적인 타월이라 오래 쓰는 선물',
        '친구·직장인·가족 선물 추천',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수건', '문구수건', '자존감수건', '타월', '4종세트', '웃긴선물', '친구선물', '직장인선물', '응원선물', '퇴사선물', '개업선물', '집들이'],
      optionGroups: [
        { label: '구성', values: ['4종 세트'] }
      ]
    },
    {
      num: 207,
      id: 'bone-china-mug-4p',
      name: '본차이나 커피잔 4P 머그컵 세트 (머그 선물 답례품)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 12900,
      original: 16200,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-207-bone-china-mug-4p.jpg',
      short: '본차이나 소재 커피잔 4개를 한 세트로 담은 머그컵 선물세트.',
      points: [
        '본차이나 커피잔 4개(4P) 세트',
        '개업·집들이·답례품으로 좋은 도자기 머그컵',
        '홈카페·사무실에서 쓰기 좋은 실용 선물',
        '리뷰 20건의 인기 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['머그컵', '머그컵세트', '커피잔', '본차이나', '도자기', '4P', '선물세트', '답례품', '개업선물', '집들이', '홈카페', '방문선물'],
      optionGroups: [
        { label: '구성', values: ['4P 세트'] }
      ]
    },
    {
      num: 208,
      id: 'lid-ceramic-mug-set',
      name: '뚜껑 포함 도자기 머그컵 세트 (예쁜 선물용 머그)',
      category: '개업·방문선물',
      price: 14900,
      original: 18700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-208-lid-ceramic-mug-set.jpg',
      short: '뚜껑이 함께 있는 도자기 머그컵 세트 — 먼지 걱정 없이 쓰는 선물용 머그.',
      points: [
        '뚜껑이 포함된 도자기 머그컵 세트',
        '생일·개업·집들이 선물로 예쁜 디자인의 머그잔',
        '홈카페·사무실용 데일리 머그컵',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['머그컵', '뚜껑머그', '도자기컵', '머그컵세트', '선물', '생일선물', '개업선물', '집들이', '홈카페', '커피잔', '답례품'],
      optionGroups: [
        { label: '구성', values: ['뚜껑 포함 머그컵 세트'] }
      ]
    },
    {
      num: 209,
      id: 'lid-spoon-mug-set',
      name: '뚜껑·스푼 포함 통통 머그컵 세트 (선물용 머그잔)',
      category: '개업·방문선물',
      price: 22900,
      original: 28700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-209-lid-spoon-mug-set.jpg',
      short: '뚜껑과 스푼을 함께 담은 통통한 도자기 머그컵 세트.',
      points: [
        '머그컵 + 뚜껑 + 스푼 구성',
        '기념품·개업·집들이 선물로 좋은 도자기 머그컵',
        '커피숍 감성의 홈카페 머그잔',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['머그컵', '뚜껑머그', '스푼머그', '도자기머그', '머그컵세트', '선물용', '개업선물', '집들이', '홈카페', '커피잔', '답례품'],
      optionGroups: [
        { label: '구성', values: ['머그컵 + 뚜껑 + 스푼'] }
      ]
    },
    {
      num: 210,
      id: 'bone-china-white-mug-4p',
      name: '본차이나 화이트 머그컵 4P 세트 350ml',
      category: '개업·방문선물',
      tag: '답례품',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-210-bone-china-white-mug-4p.jpg',
      short: '350ml 본차이나 화이트 머그컵 4개 세트 — 어디에나 어울리는 기본 머그.',
      points: [
        '350ml 본차이나 머그컵 4개(4P) 세트',
        '어떤 공간에도 어울리는 화이트 기본 디자인',
        '개업·집들이·답례품으로 좋은 실용적인 머그컵',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['머그컵', '본차이나', '화이트머그', '4P', '머그컵세트', '350ml', '답례품', '집들이', '개업선물', '홈카페', '커피잔'],
      optionGroups: [
        { label: '구성', values: ['350ml 4P 세트'] }
      ]
    },
    {
      num: 211,
      id: 'coffee-cup-saucer-250',
      name: '도자기 커피잔·받침 세트 250ml (화이트 머그)',
      category: '개업·방문선물',
      price: 18900,
      original: 23700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-211-coffee-cup-saucer-250.jpg',
      short: '250ml 도자기 커피잔과 받침을 함께 담은 찻잔 세트.',
      points: [
        '250ml 커피잔 + 받침 세트',
        '심플한 화이트 도자기 디자인',
        '홈카페·집들이·개업 선물로 좋은 라떼 머그',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['커피잔', '찻잔', '받침', '도자기', '커피잔세트', '머그컵', '250ml', '집들이', '개업선물', '홈카페', '선물'],
      optionGroups: [
        { label: '구성', values: ['커피잔 + 받침 세트'] }
      ]
    },
    {
      num: 212,
      id: 'kitchen-gift-3set',
      name: '감성 주방선물세트 3종 (순행주·수세미·고무장갑)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-212-kitchen-gift-3set.jpg',
      short: '순면 행주·수세미·고무장갑을 담은 실속 주방 선물세트 3종.',
      points: [
        '순면 행주 + 수세미 + 고무장갑 3종 구성',
        '집들이·개업·답례품으로 실용적인 주방 선물',
        '매일 쓰는 물건이라 받는 분이 반가워하는 세트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['주방선물세트', '주방용품', '행주', '수세미', '고무장갑', '3종세트', '집들이', '답례품', '개업선물', '방문선물', '선물세트'],
      optionGroups: [
        { label: '구성', values: ['3종 세트 (순행주·수세미·고무장갑)'] }
      ]
    },
    {
      num: 213,
      id: 'kitchen-scissors-4p',
      name: '주방가위 4개입 선물세트 (답례품·판촉용)',
      category: '주방·식기류',
      price: 20900,
      original: 26200,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-213-kitchen-scissors-4p.jpg',
      short: '주방가위 4개를 한 세트로 담은 선물·판촉용 세트.',
      points: [
        '주방가위 4개입 세트',
        '개업·답례·판촉 선물로 나눠 주기 좋은 구성',
        '4색 구성의 다용도 주방가위',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['주방가위', '가위세트', '4개입', '주방용품', '답례품', '선물세트', '판촉물', '개업선물', '집들이', '방문선물'],
      optionGroups: [
        { label: '구성', values: ['4개입 세트'] }
      ]
    },
    {
      num: 214,
      id: 'lacquered-cutlery-set',
      name: '옻칠 수저세트 (한식 젓가락·수저 선물세트)',
      category: '개업·방문선물',
      price: 20900,
      original: 26200,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-214-lacquered-cutlery-set.jpg',
      short: '옻칠 마감의 한식 수저·젓가락 세트 — 집들이·명절 선물로 좋은 전통 식기.',
      points: [
        '옻칠 마감 수저·젓가락 세트',
        '한식 테이블에 어울리는 전통 디자인',
        '집들이·명절·개업 선물로 좋은 식기 선물세트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수저세트', '옻칠', '젓가락', '한식수저', '전통수저', '식기', '선물세트', '집들이', '명절선물', '개업선물', '답례품'],
      optionGroups: [
        { label: '구성', values: ['수저·젓가락 세트'] }
      ]
    },
    {
      num: 215,
      id: 'wood-knife-set-6',
      name: '우드 칼세트 6종 (스테인리스 주방칼 선물세트)',
      category: '주방·식기류',
      price: 18900,
      original: 23700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-215-wood-knife-set-6.jpg',
      short: '우드 핸들 스테인리스 주방칼 5종과 필러를 담은 6종 칼세트.',
      points: [
        '우드 핸들 주방칼 6종 세트(주방칼 5종 + 필러)',
        '스테인리스 블레이드에 따뜻한 우드 핸들',
        '신혼·집들이·개업 주방 선물로 좋은 칼세트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['칼세트', '주방칼', '우드칼', '6종', '필러', '주방용품', '집들이', '신혼', '개업선물', '선물세트', '스테인리스'],
      optionGroups: [
        { label: '구성', values: ['우드 칼세트 6종'] }
      ]
    },
    {
      num: 216,
      id: 'rice-soup-bowl-set',
      name: '밥그릇·장국그릇 세트 (선물용 식기세트)',
      category: '주방·식기류',
      price: 20900,
      original: 26200,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-216-rice-soup-bowl-set.jpg',
      short: '밥그릇과 장국그릇을 함께 담은 선물용 식기세트.',
      points: [
        '밥그릇 + 장국그릇 세트',
        '집들이·신혼·개업 선물로 좋은 실용 식기',
        '매일 쓰는 그릇이라 오래 쓰는 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['밥그릇', '장국그릇', '국그릇', '식기세트', '그릇세트', '집들이', '신혼', '선물세트', '개업선물', '주방용품'],
      optionGroups: [
        { label: '구성', values: ['밥그릇·장국그릇 세트'] }
      ]
    },
    {
      num: 217,
      id: 'turtle-couple-cutlery',
      name: '거북부부 수저세트 (명절·집들이 선물 식기)',
      category: '개업·방문선물',
      price: 25900,
      original: 32400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-217-turtle-couple-cutlery.jpg',
      short: '거북 부부 디자인의 수저세트 — 장수와 복을 담은 집들이·명절 선물.',
      points: [
        '거북부부 디자인 수저세트',
        '장수·복을 기원하는 의미의 선물용 수저',
        '집들이·명절·신혼 선물로 좋은 식기세트',
        '리뷰 13건의 인기 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수저세트', '거북부부', '집들이', '명절선물', '식기', '신혼', '선물세트', '개업선물', '답례품', '수저'],
      optionGroups: [
        { label: '구성', values: ['부부 수저세트'] }
      ]
    },
    {
      num: 218,
      id: 'wood-lacquer-cutlery-4p',
      name: '원목 옻칠 수저세트 4p (나무젓가락 선물세트)',
      category: '개업·방문선물',
      price: 25900,
      original: 32400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-218-wood-lacquer-cutlery-4p.jpg',
      short: '원목에 옻칠을 입힌 수저·나무젓가락 4p 선물세트.',
      points: [
        '원목 옻칠 수저세트 4p 구성',
        '나무젓가락과 수저가 어우러진 전통 식기 선물',
        '집들이·명절·개업 선물로 좋은 세트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수저세트', '나무젓가락', '원목', '옻칠', '4p', '전통식기', '집들이', '명절선물', '개업선물', '선물세트'],
      optionGroups: [
        { label: '구성', values: ['4p 수저세트'] }
      ]
    },
    {
      num: 219,
      id: 'steel-dessert-cutlery',
      name: '시라인 스테인리스 커트러리 디저트 스푼·포크 세트',
      category: '주방·식기류',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-219-steel-dessert-cutlery.jpg',
      short: '디저트 스푼·디저트 포크·잼 스푼으로 구성된 스테인리스 양식기 세트.',
      points: [
        '디저트 스푼·디저트 포크·잼 스푼 구성',
        '시라인 슬림 디자인의 스테인리스 커트러리',
        '신혼·집들이·홈카페 선물로 좋은 양식기세트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['커트러리', '디저트스푼', '디저트포크', '양식기세트', '스테인리스', '수저세트', '신혼', '집들이', '홈카페', '선물'],
      optionGroups: [
        { label: '구성', values: ['디저트 스푼·포크·잼스푼 세트'] }
      ]
    },
    {
      num: 220,
      id: 'avocado-bowl-rest-set',
      name: '아보카도 그릇·수저받침 세트 (집들이 선물)',
      category: '개업·방문선물',
      price: 20900,
      original: 26200,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-220-avocado-bowl-rest-set.jpg',
      short: '아보카도 모양 그릇과 수저받침으로 구성된 귀여운 식기 선물세트.',
      points: [
        '아보카도 모양 그릇 + 수저받침 세트',
        '주방에 포인트를 주는 귀여운 디자인',
        '집들이·결혼·개업 선물로 좋은 식기 소품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['그릇', '수저받침', '아보카도', '식기', '집들이', '결혼선물', '개업선물', '선물세트', '주방용품', '도자기'],
      optionGroups: [
        { label: '구성', values: ['그릇 + 수저받침 세트'] }
      ]
    },
    {
      num: 221,
      id: 'steel-teaspoon-fork-case',
      name: '스테인리스 티스푼·포크 세트 (전용 케이스)',
      category: '주방·식기류',
      price: 8900,
      original: 11200,
      discount: 21,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-221-steel-teaspoon-fork-case.jpg',
      short: '티스푼과 포크를 전용 케이스에 담은 양식기 선물세트.',
      points: [
        '티타늄 코팅 410 스테인리스 티스푼·포크 세트',
        '전용 케이스(7×2.5×16cm) 포장으로 선물하기 좋음',
        '집들이·결혼 선물·사무실 티포크로 활용',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['티스푼', '포크', '양식기', '티포크', '케이스', '스테인리스', '집들이', '결혼선물', '선물세트', '수저세트'],
      optionGroups: [
        { label: '구성', values: ['티스푼·포크 + 전용 케이스'] }
      ]
    },
    {
      num: 222,
      id: 'ceramic-side-plate-4p',
      name: '도자기 찬기 1호 4P 세트 (집들이·신혼 그릇)',
      category: '주방·식기류',
      price: 25900,
      original: 32400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-222-ceramic-side-plate-4p.jpg',
      short: '도자기 찬기 4개를 한 세트로 담은 집들이·신혼 그릇세트.',
      points: [
        '찬기 1호 4개(4P) 세트',
        '신혼·집들이 그릇 선물로 좋은 실용 식기',
        '반찬·앞접시로 매일 쓰는 도자기',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['찬기', '앞접시', '그릇세트', '식기세트', '도자기', '4P', '집들이', '신혼', '선물세트', '주방용품'],
      optionGroups: [
        { label: '구성', values: ['찬기 1호 4P 세트'] }
      ]
    },
    {
      num: 223,
      id: 'dish-drying-rack',
      name: '물빠짐 식기건조대 (주방 식기건조기)',
      category: '주방·식기류',
      price: 8900,
      original: 11200,
      discount: 21,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-223-dish-drying-rack.jpg',
      short: '그릇·컵을 세워 말리는 물빠짐 식기건조대.',
      points: [
        '물빠짐 구조의 주방 식기건조대',
        '설거지 후 그릇·컵을 깔끔하게 건조',
        '집들이·신혼 주방 선물로 실용적',
        '리뷰 52건의 인기 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['식기건조대', '식기건조기', '주방용품', '물빠짐', '건조대', '집들이', '신혼', '선물', '주방정리', '설거지'],
      optionGroups: [
        { label: '구성', values: ['식기건조대 1개'] }
      ]
    },
    {
      num: 224,
      id: 'pollack-doorbell',
      name: '명태 도어벨 (현관문 종 · 개업·집들이 선물)',
      category: '개업·방문선물',
      price: 12900,
      original: 16200,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-224-pollack-doorbell.jpg',
      short: '명태 모양 현관문 도어벨 — 개업·집들이·신혼집 선물로 좋은 문종.',
      points: [
        '현관문에 다는 명태 모양 도어벨',
        '출입할 때 맑은 종소리가 나는 문종',
        '개업·집들이·신혼부부 선물로 좋은 의미의 소품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['도어벨', '문종', '명태', '현관종', '집들이', '개업선물', '신혼', '방문선물', '소품', '인테리어', '선물'],
      optionGroups: [
        { label: '구성', values: ['도어벨 1개'] }
      ]
    },
    {
      num: 225,
      id: 'wood-doorbell',
      name: '원목 우드 도어벨 (현관 문종 · 집들이 선물)',
      category: '개업·방문선물',
      price: 20900,
      original: 26200,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-225-wood-doorbell.jpg',
      short: '원목으로 만든 현관문 도어벨 — 따뜻한 소리와 감성의 집들이 선물.',
      points: [
        '원목 우드 도어벨(현관문 종)',
        '따뜻한 나무 질감의 인테리어 소품',
        '집들이·개업·신혼집 선물 추천',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['도어벨', '우드도어벨', '문종', '현관종', '원목', '집들이', '개업선물', '인테리어', '소품', '선물'],
      optionGroups: [
        { label: '구성', values: ['우드 도어벨 1개'] }
      ]
    },
    {
      num: 226,
      id: 'gold-toad-trio',
      name: '삼족두꺼비 복두꺼비 장식 (개업·집들이 선물)',
      category: '개업·방문선물',
      price: 14900,
      original: 18700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-226-gold-toad-trio.jpg',
      short: '재물과 복을 부르는 삼족두꺼비 장식 — 개업·집들이 선물로 좋은 소품.',
      points: [
        '삼족두꺼비(복두꺼비) 장식',
        '재물·복을 기원하는 개업·집들이 선물',
        '선반·책상·매장에 놓기 좋은 인테리어 소품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['두꺼비', '삼족두꺼비', '복두꺼비', '개업선물', '집들이', '인테리어', '소품', '풍수', '장식', '선물'],
      optionGroups: [
        { label: '구성', values: ['두꺼비 장식 1개'] }
      ]
    },
    {
      num: 227,
      id: 'golden-owl-decor',
      name: '황금 부엉이 인테리어 장식 (개업·집들이 선물)',
      category: '개업·방문선물',
      price: 22900,
      original: 28700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-227-golden-owl-decor.jpg',
      short: '금빛 부엉이 장식 인형 — 돈이 들어온다는 의미의 개업·집들이 선물.',
      points: [
        '황금 부엉이 장식 인형',
        '지혜·재물을 상징하는 인테리어 소품',
        '개업·이사·집들이 선물로 좋은 장식품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['부엉이', '황금부엉이', '장식', '인테리어', '소품', '개업선물', '집들이', '이사선물', '선물', '장식품'],
      optionGroups: [
        { label: '구성', values: ['부엉이 장식 1개'] }
      ]
    },
    {
      num: 228,
      id: 'mini-money-tree',
      name: '미니 돈나무 풍수 소품 (개업·집들이 장식)',
      category: '개업·방문선물',
      price: 8900,
      original: 11200,
      discount: 21,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-228-mini-money-tree.jpg',
      short: '재물운을 부르는 미니 돈나무 풍수 소품.',
      points: [
        '미니 돈나무 풍수 소품',
        '개업·집들이·식당 장식으로 좋은 재물운 소품',
        '선반·책상 위에 올려 두기 좋은 크기',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['돈나무', '풍수', '소품', '개업선물', '집들이', '재물운', '인테리어', '장식', '결혼선물', '선물'],
      optionGroups: [
        { label: '구성', values: ['미니 돈나무 1개'] }
      ]
    },
    {
      num: 229,
      id: 'soju-glass-set',
      name: '감성 소주잔 세트 (집들이 선물용)',
      category: '주방·식기류',
      price: 8900,
      original: 11200,
      discount: 21,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-229-soju-glass-set.jpg',
      short: '집들이 선물로 좋은 감성 소주잔 세트.',
      points: [
        '감성 소주잔 세트',
        '집들이·신혼·개업 선물로 좋은 술잔 세트',
        '소주·하이볼 등 다양한 술에 어울리는 잔',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['소주잔', '술잔', '잔세트', '집들이', '선물세트', '개업선물', '신혼', '감성소주잔', '주방용품', '선물'],
      optionGroups: [
        { label: '구성', values: ['소주잔 세트'] }
      ]
    },
    {
      num: 230,
      id: 'incense-glass-tray',
      name: '인센스 유리 트레이·홀더 (인테리어 소품)',
      category: '개업·방문선물',
      price: 14900,
      original: 18700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-230-incense-glass-tray.jpg',
      short: '인센스를 올려 두는 유리 트레이·홀더 — 향과 함께 공간을 꾸미는 집들이 선물.',
      points: [
        '인센스용 유리 트레이 + 홀더',
        '재가 떨어져도 깔끔한 인테리어 소품',
        '집들이·개업·방문 선물로 감성 있는 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['인센스', '트레이', '홀더', '유리', '인테리어', '소품', '집들이', '개업선물', '선물', '향'],
      optionGroups: [
        { label: '구성', values: ['유리 트레이·홀더 세트'] }
      ]
    },
    {
      num: 231,
      id: 'sand-art-frame',
      name: '모래멍 샌드 아트 액자 (블랙+블루 · 전용 케이스)',
      category: '개업·방문선물',
      price: 22900,
      original: 28700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-231-sand-art-frame.jpg',
      short: '액자를 돌리면 모래가 흘러 그림이 바뀌는 샌드 아트 액자 — 전용 케이스 포장.',
      points: [
        '모래가 흐르며 그림이 바뀌는 샌드 아트 액자',
        '블랙 + 블루 색상',
        '전용 케이스(23×5×19cm) 포장으로 선물하기 좋음',
        '집들이·개업·생일 선물용 인테리어 소품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['샌드아트', '모래액자', '액자', '인테리어', '소품', '집들이', '개업선물', '선물', '모래멍', '케이스'],
      optionGroups: [
        { label: '구성', values: ['샌드 아트 액자 (블랙+블루)'] }
      ]
    },
    {
      num: 232,
      id: 'toilet-paper-wreath',
      name: '집들이 휴지 화환 (센스 있는 신혼부부 선물)',
      category: '개업·방문선물',
      price: 12900,
      original: 16200,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-232-toilet-paper-wreath.jpg',
      short: '두루마리 휴지로 만든 센스 있는 집들이 화환 — 실용과 웃음을 함께 주는 선물.',
      points: [
        '두루마리 휴지로 만든 집들이 화환',
        '신혼부부·이사 집들이 선물로 센스 있는 아이디어 상품',
        '실용적인 휴지라 오래 쓰는 선물',
        '리뷰 12건의 인기 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['휴지화환', '집들이', '화환', '신혼부부', '이사선물', '센스있는선물', '개업선물', '웃긴선물', '선물', '휴지'],
      optionGroups: [
        { label: '구성', values: ['휴지 화환 1세트'] }
      ]
    },
    {
      num: 233,
      id: 'versailles-jewelry-box-s',
      name: '베르사유 주얼리 보관함 소세트 (화이트 · 선물포장 박스)',
      category: '수납·리빙박스',
      price: 24900,
      original: 31200,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-233-versailles-jewelry-box-s.jpg',
      short: '베르사유 스타일의 주얼리 보관함 소세트 — 선물포장 박스에 담아 전하는 케이스형 선물.',
      points: [
        '베르사유 주얼리 보관함 소세트(화이트)',
        '목걸이·팔찌·귀걸이를 정리하는 주얼리 케이스',
        '선물포장 박스 포함으로 그대로 선물 가능',
        '결혼·생일·집들이 선물 추천',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['주얼리케이스', '보석함', '보관함', '악세사리', '케이스', '선물포장', '결혼선물', '생일선물', '집들이', '선물'],
      optionGroups: [
        { label: '구성', values: ['소세트 (화이트)'] }
      ]
    },
    {
      num: 234,
      id: 'goldline-jewelry-case-l-teal',
      name: '골드라인 대세트케이스 보석함 (청록 · 선물포장)',
      category: '수납·리빙박스',
      price: 22900,
      original: 28700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-234-goldline-jewelry-case-l.jpg',
      short: '골드라인 장식의 대형 주얼리 보관함 — 청록 컬러 선물포장 박스.',
      points: [
        '골드라인 대세트케이스 보석함(청록)',
        '목걸이·팔찌·귀걸이·반지를 한곳에 정리',
        '선물포장 박스 포함으로 케이스 선물에 그대로',
        '결혼·생일·집들이 선물 추천',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['주얼리케이스', '보석함', '보관함', '대세트', '골드라인', '청록', '선물포장', '케이스', '결혼선물', '생일선물', '선물'],
      optionGroups: [
        { label: '구성', values: ['대세트 (청록)'] }
      ]
    },
    {
      num: 235,
      id: 'goldline-jewelry-case-m-white',
      name: '골드라인 중세트케이스 보석함 (화이트 · 선물포장)',
      category: '수납·리빙박스',
      price: 17900,
      original: 22400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-235-goldline-jewelry-case-m.jpg',
      short: '골드라인 장식의 중형 주얼리 보관함 — 화이트 컬러 선물포장 박스.',
      points: [
        '골드라인 중세트케이스 보석함(화이트)',
        '악세사리를 칸별로 정리하는 주얼리 케이스',
        '선물포장 박스 포함으로 케이스 선물에 그대로',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['주얼리케이스', '보석함', '보관함', '중세트', '골드라인', '화이트', '선물포장', '케이스', '결혼선물', '생일선물', '선물'],
      optionGroups: [
        { label: '구성', values: ['중세트 (화이트)'] }
      ]
    },
    {
      num: 236,
      id: 'gold-rim-flip-case',
      name: '금테 플립형 주얼리 세트케이스 (보석함)',
      category: '수납·리빙박스',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-236-gold-rim-flip-case.jpg',
      short: '금테 장식의 플립형 주얼리 세트케이스 — 열면 목걸이·귀걸이를 정리하는 보석함.',
      points: [
        '금테 플립형 주얼리 세트케이스',
        '목걸이·팔찌·귀걸이 보관',
        '선물용으로 바로 쓰기 좋은 보석함',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['주얼리케이스', '보석함', '세트케이스', '플립형', '금테', '악세사리', '보관함', '선물', '생일선물', '결혼선물'],
      optionGroups: [
        { label: '구성', values: ['플립형 세트케이스'] }
      ]
    },
    {
      num: 237,
      id: 'crown-jewelry-case-s',
      name: '크라운 주얼리 소세트 하드케이스 (화이트)',
      category: '수납·리빙박스',
      price: 17900,
      original: 22400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-237-crown-jewelry-case-s.jpg',
      short: '크라운 장식의 소형 하드케이스 — 흔들림 없이 보관하는 주얼리 케이스.',
      points: [
        '크라운 주얼리 소세트 하드케이스(화이트)',
        '단단한 하드케이스로 악세사리 보관',
        '선물 상자로 바로 쓰기 좋은 주얼리 케이스',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['주얼리케이스', '보석함', '하드케이스', '크라운', '화이트', '악세사리', '보관함', '선물상자', '생일선물', '결혼선물'],
      optionGroups: [
        { label: '구성', values: ['소세트 하드케이스 (화이트)'] }
      ]
    },
    {
      num: 238,
      id: 'luxury-jewelry-case',
      name: '럭셔리 쥬얼리 케이스 (목걸이·귀걸이 겸용 보관함)',
      category: '수납·리빙박스',
      price: 25900,
      original: 32400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-238-luxury-jewelry-case.jpg',
      short: '목걸이와 귀걸이를 함께 보관하는 럭셔리 주얼리 케이스.',
      points: [
        '목걸이·귀걸이 겸용 럭셔리 쥬얼리 케이스',
        '악세사리를 깔끔하게 정리하는 선물용 보석함',
        '생일·결혼·집들이 선물 추천',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['주얼리케이스', '보석함', '목걸이케이스', '귀걸이케이스', '럭셔리', '악세사리', '보관함', '선물', '생일선물', '결혼선물'],
      optionGroups: [
        { label: '구성', values: ['쥬얼리 케이스 1개'] }
      ]
    },
    {
      num: 239,
      id: 'jewelry-box-set',
      name: '케이스 보석함 세트 (악세사리 쥬얼리 정리함)',
      category: '수납·리빙박스',
      price: 20900,
      original: 26200,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-239-jewelry-box-set.jpg',
      short: '악세사리를 종류별로 정리하는 케이스형 보석함 세트.',
      points: [
        '악세사리 쥬얼리 보관함 세트',
        '반지·귀걸이·목걸이를 나눠 담는 정리함',
        '선물함으로 쓰기 좋은 케이스형 보석함',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['보석함', '케이스', '주얼리', '정리함', '보관함', '악세사리', '선물함', '세트', '생일선물', '집들이'],
      optionGroups: [
        { label: '구성', values: ['보석함 세트'] }
      ]
    },
    {
      num: 240,
      id: 'leather-feel-hard-case',
      name: '가죽느낌 주얼리 하드케이스 (팔찌 긴사각)',
      category: '수납·리빙박스',
      price: 9900,
      original: 12400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-240-leather-feel-hard-case.jpg',
      short: '가죽 질감의 단단한 하드케이스 — 팔찌를 길게 보관하는 주얼리 케이스.',
      points: [
        '가죽 느낌의 하드케이스(긴사각)',
        '스펀지 내장으로 팔찌·장신구를 보호',
        '단단한 케이스라 선물 포장에도 좋음',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['주얼리케이스', '하드케이스', '팔찌케이스', '가죽케이스', '보석함', '보관함', '악세사리', '케이스', '선물'],
      optionGroups: [
        { label: '구성', values: ['긴사각 하드케이스 1개'] }
      ]
    },
    {
      num: 241,
      id: 'travel-passport-tag-box',
      name: '여행용 여권지갑 + 러기지택 세트 (박스포장 · 6컬러)',
      category: '여행·캐리어',
      tag: '답례품',
      price: 22900,
      original: 28700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-241-travel-passport-tag-box.jpg',
      short: '여권지갑과 러기지택을 박스에 담은 여행 선물 세트 — 6가지 컬러.',
      points: [
        '여권지갑 + 러기지택(네임택) 세트',
        '선물용 박스포장으로 여행 선물에 그대로',
        '그레이·네이비·브라운·블랙·연핑크·옐로우 6컬러',
        '출국·허니문·답례 선물 추천',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['여권지갑', '여권케이스', '러기지택', '네임택', '여행', '캐리어', '박스포장', '여행선물', '가죽케이스', '선물세트'],
      optionGroups: [
        { label: '컬러', values: ['그레이', '네이비', '브라운', '블랙', '연핑크', '옐로우'] }
      ]
    },
    {
      num: 242,
      id: 'pu-passport-cover',
      name: 'PU 여권 커버 파우치 (여행용 케이스)',
      category: '여행·캐리어',
      tag: '답례품',
      price: 5900,
      original: 7400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-242-pu-passport-cover.jpg',
      short: 'PU 소재의 심플한 여권 커버 파우치 — 부담 없는 여행 선물.',
      points: [
        'PU 소재 여권 커버 파우치',
        '여권과 소지품을 함께 넣는 케이스',
        '저렴한 가격의 여행 답례품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['여권케이스', '여권커버', '파우치', '여행', 'PU', '케이스', '여행선물', '답례품', '선물', '출국'],
      optionGroups: [
        { label: '구성', values: ['여권 커버 파우치 1개'] }
      ]
    },
    {
      num: 243,
      id: 'pen-gift-set-mint',
      name: '올인원 필기구 선물세트 민트 (사무용 볼펜 세트)',
      category: '개업·방문선물',
      price: 8900,
      original: 11200,
      discount: 21,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-243-pen-gift-set-mint.jpg',
      short: '볼펜 등 필기구를 한 팩에 담은 올인원 필기구 선물세트(민트).',
      points: [
        '올인원 필기구 선물세트 민트(국내 제조)',
        '사무용·신입·거래처 선물로 좋은 문구 세트',
        '케이스형 포장(80×162×20mm)으로 전달하기 좋음',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['문구세트', '필기구', '볼펜', '선물세트', '사무용', '사무선물', '개업선물', '답례품', '판촉물', '문구'],
      optionGroups: [
        { label: '구성', values: ['올인원 필기구 선물세트 민트'] }
      ]
    },
    {
      num: 244,
      id: 'pen-gift-set-vintage',
      name: '올인원 필기구 선물세트 빈티지 (감성 문구세트)',
      category: '개업·방문선물',
      price: 10900,
      original: 13700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-244-pen-gift-set-vintage.jpg',
      short: '빈티지 감성의 올인원 필기구 선물세트 — 사무용·감성 문구 선물.',
      points: [
        '올인원 필기구 선물세트 빈티지(국내 제조)',
        '감성적인 디자인의 사무용 선물',
        '케이스형 포장으로 선물하기 좋음',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['문구세트', '필기구', '볼펜', '빈티지', '선물세트', '사무용', '사무선물', '개업선물', '답례품', '문구'],
      optionGroups: [
        { label: '구성', values: ['올인원 필기구 선물세트 빈티지'] }
      ]
    },
    {
      num: 245,
      id: 'pen-gift-set-purple',
      name: '올인원 필기구 선물세트 퍼플 (필통형 문구세트)',
      category: '개업·방문선물',
      price: 19900,
      original: 24900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-245-pen-gift-set-purple.jpg',
      short: '샤프·형광펜 등을 담은 퍼플 올인원 필통형 문구 선물세트.',
      points: [
        '올인원 필기구 선물세트 퍼플(국내 제조)',
        '샤프·샤프심·형광펜 등 KC 인증 부품 사용',
        '사무용·졸업·입학 선물로 좋은 필통형 세트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['문구세트', '필통', '필기구', '올인원', '선물세트', '사무용', '사무선물', '졸업선물', '입학선물', '개업선물'],
      optionGroups: [
        { label: '구성', values: ['퍼플 올인원 필통세트'] }
      ]
    },
    {
      num: 246,
      id: 'pen-set-lavender',
      name: '필기세트 라벤더 (볼펜 선물세트)',
      category: '개업·방문선물',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-246-pen-set-lavender.jpg',
      short: '라벤더 컬러의 필기세트 — 부담 없는 볼펜 선물세트.',
      points: [
        '라벤더 컬러 필기세트 1p',
        '볼펜 중심의 실속 문구 선물',
        '개업·사무실·판촉 선물로 좋은 가격',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['필기세트', '볼펜', '문구세트', '라벤더', '선물세트', '사무용', '개업선물', '판촉물', '답례품', '문구'],
      optionGroups: [
        { label: '구성', values: ['라벤더 필기세트 1p'] }
      ]
    },
    {
      num: 247,
      id: 'multi-pen-set-5',
      name: '멀티 올인원팩 5종 필기구 선물세트',
      category: '개업·방문선물',
      tag: '답례품',
      price: 6900,
      original: 8700,
      discount: 21,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-247-multi-pen-set-5.jpg',
      short: '5종 필기구를 한 팩에 담은 6,900원대 멀티 올인원 문구 선물세트.',
      points: [
        '5종 필기구 올인원팩(국내 제조)',
        '6,900원대 실속 문구 선물세트',
        '개업·판촉·답례 선물로 나눠 주기 좋음',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['문구세트', '필기구', '올인원', '5종', '선물세트', '판촉물', '답례품', '개업선물', '실속', '문구'],
      optionGroups: [
        { label: '구성', values: ['5종 필기구 올인원팩'] }
      ]
    },
    {
      num: 248,
      id: 'long-socks-3p-gift',
      name: '이중바닥 장목 양말 3켤레 선물세트 (선생님·감사 선물)',
      category: '의류·패션',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-248-long-socks-3p-gift.jpg',
      short: '이중바닥으로 도톰한 장목 양말 3켤레 세트 — 선생님·감사 선물.',
      points: [
        '이중바닥 장목 양말 3켤레 세트',
        '보온성이 좋은 겨울용 긴 양말',
        '스승의 날·감사·연말 선물로 좋은 양말세트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['양말', '양말세트', '장목양말', '3켤레', '선물세트', '선생님선물', '감사선물', '겨울양말', '의류·패션', '선물'],
      optionGroups: [
        { label: '구성', values: ['3켤레 세트'] }
      ]
    },
    {
      num: 249,
      id: 'mens-long-socks-3p-gray',
      name: '남성 장목 양말 3켤레 세트 (회색 · 무지)',
      category: '의류·패션',
      price: 12900,
      original: 16200,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-249-mens-long-socks-3p.jpg',
      short: '무지 회색 남성 장목 양말 3켤레 세트 — 겨울·정장에 두루 어울리는 기본 양말.',
      points: [
        '남성 장목 양말 3켤레 세트(회색)',
        '무지 디자인으로 정장·캐주얼 모두 어울림',
        '아버지·남편·직장인 선물로 좋은 양말세트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['양말', '남성양말', '장목양말', '양말세트', '3켤레', '회색', '겨울양말', '선물세트', '아버지선물', '직장인'],
      optionGroups: [
        { label: '구성', values: ['남성 장목 3켤레 (회색)'] }
      ]
    },
    {
      num: 250,
      id: 'mens-navy-socks-3p',
      name: '남성 투라인 패션양말 3켤레 (네이비)',
      category: '의류·패션',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-250-mens-navy-socks-3p.jpg',
      short: '네이비 컬러의 남성 투라인 패션양말 3켤레 — 7,900원대 실속 양말세트.',
      points: [
        '남성 투라인 패션양말 3켤레(네이비)',
        '7,900원대 실속 양말 선물세트',
        '국내산 남성 장목 양말',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['양말', '남성양말', '투라인', '패션양말', '양말세트', '3켤레', '네이비', '선물세트', '실속', '국내산'],
      optionGroups: [
        { label: '구성', values: ['남성 3켤레 (네이비)'] }
      ]
    },
    {
      num: 251,
      id: 'womens-socks-10p',
      name: '여성 데일리 면 양말 10켤레 세트',
      category: '의류·패션',
      price: 17900,
      original: 22400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-251-womens-socks-10p.jpg',
      short: '데일리로 신기 좋은 여성 면 양말 10켤레 세트.',
      points: [
        '여성 면 양말 10켤레 세트',
        '매일 갈아 신기 좋은 실용적인 구성',
        '선물·단체·답례용으로 넉넉한 10켤레',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['양말', '여성양말', '양말세트', '10켤레', '면양말', '데일리', '선물세트', '답례품', '선물', '의류·패션'],
      optionGroups: [
        { label: '구성', values: ['10켤레 세트'] }
      ]
    },
    {
      num: 252,
      id: 'womens-rib-socks-5p',
      name: '여성 골지 중목 양말 5종세트 (핑크)',
      category: '의류·패션',
      price: 14900,
      original: 18700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-252-womens-rib-socks-5p.jpg',
      short: '핑크 컬러의 골지 중목 양말 5종세트.',
      points: [
        '여성 골지 중목 양말 5종세트(핑크)',
        '골지 조직의 부드러운 중목 양말',
        '선물·교복·데일리 양말로 좋은 세트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['양말', '여성양말', '골지양말', '중목양말', '양말세트', '5종세트', '핑크', '선물세트', '교복양말', '선물'],
      optionGroups: [
        { label: '구성', values: ['5종세트 (핑크)'] }
      ]
    },
    {
      num: 253,
      id: 'steel-tumbler-cup',
      name: '스테인리스 텀블러 보온컵 (휴대용 물통 선물세트)',
      category: '개업·방문선물',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-253-steel-tumbler-cup.jpg',
      short: '휴대용 스테인리스 보온 텀블러 — 캠핑·야외·사무실용 선물세트.',
      points: [
        '스테인리스 보온 텀블러',
        '휴대용 보온컵으로 캠핑·야외에서 편리',
        '사무실·개업·집들이 선물로 좋은 텀블러',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['텀블러', '보온컵', '스테인리스', '물통', '보온병', '선물세트', '개업선물', '집들이', '캠핑', '사무실'],
      optionGroups: [
        { label: '구성', values: ['스테인리스 텀블러 1개'] }
      ]
    },
    {
      num: 254,
      id: 'glass-tumbler-400-3p',
      name: '바젤 유리 텀블러 400ml 3P 세트 (빨대 텀블러)',
      category: '개업·방문선물',
      price: 22900,
      original: 28700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-254-glass-tumbler-400-3p.jpg',
      short: '400ml 유리 텀블러 3개와 빨대를 함께 담은 세트 — 국내산.',
      points: [
        '400ml 유리 텀블러 3P 세트 + 빨대',
        '국내산 다회용 유리 텀블러',
        '테이크아웃·사무실·홈카페 선물로 좋은 세트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['유리텀블러', '빨대텀블러', '텀블러', '400ml', '3P', '다회용', '홈카페', '개업선물', '집들이', '선물세트'],
      optionGroups: [
        { label: '구성', values: ['400ml 3P + 빨대 세트'] }
      ]
    },
    {
      num: 255,
      id: 'clear-jewelry-case-set',
      name: '투명 잡화 보관함 케이스 세트 (주얼리·액세서리 정리)',
      category: '수납·리빙박스',
      price: 10900,
      original: 13700,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-255-clear-jewelry-case-set.jpg',
      short: '투명 케이스에 반지·귀걸이·소품을 나눠 담는 잡화 보관함 세트.',
      points: [
        '투명 잡화 보관함 케이스 세트',
        '반지·귀걸이·액세사리를 한눈에 보고 정리',
        '다용도 정리함·선물 케이스로 활용',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['보관함', '정리함', '케이스', '투명케이스', '주얼리', '악세사리', '소품', '다용도', '선물케이스', '수납'],
      optionGroups: [
        { label: '구성', values: ['투명 케이스 세트'] }
      ]
    },
    {
      num: 256,
      id: 'waterproof-desk-clock',
      name: '방수 아날로그 탁상시계 (욕실·주방 겸용)',
      category: '개업·방문선물',
      price: 16900,
      original: 21200,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-256-waterproof-desk-clock.jpg',
      short: '욕실·주방에서도 쓰는 방수 아날로그 탁상시계 — 집들이·개업 선물.',
      points: [
        '방수 아날로그 탁상시계',
        '욕실·주방 등 물기 있는 곳에서도 사용',
        '집들이·개업·방문 선물로 실용적인 소품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['탁상시계', '시계', '아날로그', '방수', '욕실시계', '주방시계', '집들이', '개업선물', '선물', '인테리어'],
      optionGroups: [
        { label: '구성', values: ['탁상시계 1개'] }
      ]
    },
    {
      num: 257,
      id: 'canned-gim-gift-set-3can',
      name: '국내산 캔김 선물세트 36g×3캔 (명품 광천김)',
      category: '식품·명절선물',
      tag: '명절선물',
      price: 28900,
      original: 36100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-257-canned-gim-gift-set-3can.jpg',
      short: '국내산 광천김을 36g 캔 3개에 담은 명절·답례용 김 선물세트.',
      points: [
        '국내산 캔김 36g × 3캔 선물세트 (명품 광천김)',
        '식품 유형: 가공식품 / 원산지: 국내산(충남 홍성)',
        '제조연월일: 2026년 / 유통기한: 제조일로부터 1년',
        '과세 상품 · 선물세트 케이스 포장',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['캔김', '김선물세트', '광천김', '조미김', '명절선물', '설날선물', '답례품', '선물세트', '가공식품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['36g×3캔 선물세트'] }
      ]
    },
    {
      num: 258,
      id: 'suhyup-gim-gift-set-large',
      name: '수협김 선물세트 大 (4호+12봉 구성)',
      category: '식품·명절선물',
      tag: '답례품',
      price: 17900,
      original: 22400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-258-suhyup-gim-gift-set-large.jpg',
      short: '수협김 선물세트 大 구성 — 재래김·도시락김을 함께 담은 명절·답례용 김 세트.',
      points: [
        '수협김 선물세트 大 (4+12개 구성)',
        '식품 유형: 가공식품 / 원산지: 국내산(충남 홍성)',
        '제조연월일: 2026년 / 유통기한: 제조일로부터 1년',
        '과세 상품 · 선물 포장',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수협김', '김선물세트', '김세트', '조미김', '명절선물', '추석선물', '설날선물', '답례품', '선물세트', '가공식품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['大 4+12개 세트'] }
      ]
    },
    {
      num: 259,
      id: 'flour-gift-set-3',
      name: '3종 밀가루 선물세트 (밀가루·튀김가루·부침가루)',
      category: '식품·명절선물',
      tag: '답례품',
      price: 9900,
      original: 12400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-259-flour-gift-set-3.jpg',
      short: '밀가루·튀김가루·부침가루 3종을 한 상자에 담은 실속 식품 선물세트.',
      points: [
        '밀가루·튀김가루·부침가루 3종 선물세트',
        '식품 유형: 가공식품 / 원산지: 국내산',
        '제조연월일: 2026년 / 유통기한: 제조일로부터 1년',
        '과세 상품 · 9,900원 실속 답례 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['밀가루', '밀가루선물세트', '튀김가루', '부침가루', '식품선물세트', '집들이', '답례품', '명절선물', '선물세트', '가공식품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['밀가루·튀김가루·부침가루 3종'] }
      ]
    },
    {
      num: 260,
      id: 'chapssal-yugwa-hangwa',
      name: '찹쌀 혼합유과 한과 선물세트 (찹쌀·백년초·쑥)',
      category: '식품·명절선물',
      tag: '명절선물',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-260-chapssal-yugwa-hangwa.jpg',
      short: '찹쌀·백년초·쑥 3가지 유과를 담은 전통 한과 — 300g·500g·900g 중 선택.',
      points: [
        '찹쌀 혼합유과 한과 (찹쌀 + 백년초 + 쑥)',
        '용량 선택: 300g / 500g / 900g',
        '식품 유형: 가공식품 / 원산지: 국내산(서울 강서)',
        '제조연월일: 2026년 / 유통기한: 제조일로부터 1년',
        '과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['한과', '유과', '찹쌀유과', '전통한과', '혼합유과', '명절선물', '설날선물', '답례품', '선물세트', '가공식품', '식품·명절선물'],
      optionGroups: [
        { label: '용량', values: ['300g', '500g', '900g'] }
      ]
    },
    {
      num: 261,
      id: 'pink-salt-gift-set',
      name: '히말라야 핑크소금 선물세트 (250g 파우치 2봉 + 180g 그라인더)',
      category: '식품·명절선물',
      tag: '답례품',
      price: 9900,
      original: 12400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-261-pink-salt-gift-set.jpg',
      short: '핑크소금 250g 파우치 2봉과 180g 유리 그라인더를 함께 담은 소금 선물세트.',
      points: [
        '히말라야 핑크소금 250g 파우치 2봉 + 180g 유리 그라인더 1개',
        '식품 유형: 가공식품 / 원산지: 파키스탄',
        '제조연월일: 2026년 / 유통기한: 없음(소금)',
        '과세 상품 · 9,900원 실속 답례 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['핑크소금', '히말라야핑크소금', '소금선물세트', '그라인더', '답례품', '집들이', '선물세트', '가공식품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['핑크소금 250g 2봉 + 180g 그라인더'] }
      ]
    },
    {
      num: 262,
      id: 'pink-salt-gift-set-8',
      name: '핑크소금 선물세트 8호 (통후추·핑크소금 그라인더 + 함초소금 + 파우치)',
      category: '식품·명절선물',
      tag: '답례품',
      price: 21900,
      original: 27400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-262-pink-salt-gift-set-8.jpg',
      short: '통후추·핑크소금 그라인더와 함초소금, 핑크소금 파우치를 담은 4종 소금 선물세트.',
      points: [
        '구성: 통후추 그라인더 100g + 핑크소금 그라인더 180g + 함초소금 150g + 핑크소금 파우치 250g',
        '식품 유형: 가공식품 / 원산지: 파키스탄',
        '제조연월일: 2025년 / 유통기한: 없음(소금)',
        '과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['핑크소금', '소금선물세트', '함초소금', '통후추', '그라인더', '답례품', '집들이', '명절선물', '선물세트', '가공식품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['핑크소금 선물세트 8호 4종'] }
      ]
    },
    {
      num: 263,
      id: 'walnut-1kg',
      name: '미국산 햇 호두 알호두 1kg (선물용)',
      category: '식품·명절선물',
      tag: '답례품',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-263-walnut-1kg.jpg',
      short: '미국산 햇 호두 1kg — 간식·답례용으로 부담 없는 실속 견과 선물.',
      points: [
        '미국산 햇 호두 1kg (알호두·피호두)',
        '식품 유형: 식품(농수산물) / 원산지: 미국',
        '제조연월일: 2026년 / 유통기한: 제조일로부터 1년',
        '과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['호두', '알호두', '견과류', '햇호두', '미국산호두', '견과선물', '답례품', '명절선물', '선물세트', '식품·명절선물'],
      optionGroups: [
        { label: '용량', values: ['1kg'] }
      ]
    },
    {
      num: 264,
      id: 'gwangcheon-table-gim-16',
      name: '광천우리맛김 조미 식탁김 16봉 선물세트 (12g×16봉)',
      category: '식품·명절선물',
      tag: '답례품',
      price: 24900,
      original: 31100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-264-gwangcheon-table-gim-16.jpg',
      short: '광천우리맛김 식탁김 12g 16봉을 선물세트로 담은 국산 조미김.',
      points: [
        '광천우리맛김 조미 식탁김 12g × 16봉 선물세트',
        '식품 유형: 가공식품 / 원산지: 국내산(충남 광천)',
        '원재료: 김 70%(국산), 카놀라유 16%, 참기름 6%, 들기름 6%, 가공소금 2%',
        '제조연월일: 수시생산 / 유통기한: 12개월',
        '과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['광천김', '식탁김', '조미김', '김선물세트', '광천우리맛김', '명절선물', '답례품', '선물세트', '가공식품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['12g×16봉 선물세트'] }
      ]
    },
    {
      num: 265,
      id: 'brown-rice-barley-nurungji-480g',
      name: '현미와 보리 누룽지 선물세트 480g (현미 250g + 보리 230g)',
      category: '식품·명절선물',
      tag: '답례품',
      price: 20900,
      original: 26100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-265-brown-rice-barley-nurungji-480g.jpg',
      short: '현미누룽지 250g과 보리누룽지 230g을 담은 480g 누룽지 선물세트 — 끓는 물만 부으면 간편.',
      points: [
        '현미누룽지 250g + 보리누룽지 230g (총 480g)',
        '식품 유형: 곡류가공식품류 / 원산지: 국내산',
        '원재료: 현미누룽지(백미 50%, 현미 50%), 보리누룽지(백미 70%, 보리 30%)',
        '유통기한: 제조일로부터 1년 (3개월 이내 제조품 발송)',
        '과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['누룽지', '현미누룽지', '보리누룽지', '누룽지선물세트', '간식', '명절선물', '설날선물', '답례품', '부모님선물', '선물세트', '가공식품', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['현미 250g + 보리 230g (480g)'] }
      ]
    },
    {
      num: 266,
      id: 'nuts-cranberry-30p',
      name: '넛츠앤 크랜베리 30봉 선물세트 (견과류)',
      category: '식품·명절선물',
      tag: '답례품',
      price: 21900,
      original: 27400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-266-nuts-cranberry-30p.jpg',
      short: '크랜베리와 견과를 30봉 소포장에 담은 실속 견과 선물세트.',
      points: [
        '넛츠앤 크랜베리 30봉 선물세트',
        '식품 유형: 식품(농수산물) / 원산지: 국내산',
        '제조연월일: 수시 생산 / 유통기한: 제조일로부터 12개월',
        '면세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['견과류', '크랜베리', '넛츠앤크랜베리', '30봉', '견과선물세트', '답례품', '명절선물', '간식', '선물세트', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['크랜베리 30봉 세트'] }
      ]
    },
    {
      num: 267,
      id: 'ecour-mixed-7-grain-1kg',
      name: 'ECOUR 건강혼합 잡곡쌀 7곡 1kg (바른 잡곡)',
      category: '식품·명절선물',
      tag: '명절선물',
      price: 26900,
      original: 33600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-267-ecour-mixed-7-grain-1kg.jpg',
      short: '7가지 곡물을 섞은 1kg 잡곡쌀 — 잡곡밥·죽·선물용으로 좋은 혼합곡.',
      points: [
        '건강혼합 잡곡쌀 혼합7곡 1kg',
        '식품 유형: 식품(농수산물) / 원산지: 국내산(전남 여수)',
        '제조연월일: 판매일 기준 2개월 이내 생산',
        '유통기한: 생산자(JGN) 기준에 따름',
        '면세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['잡곡', '잡곡쌀', '혼합7곡', '7곡', '건강잡곡', '잡곡선물세트', '명절선물', '답례품', '선물세트', '식품·명절선물'],
      optionGroups: [
        { label: '구성', values: ['혼합7곡 1kg'] }
      ]
    },
    {
      num: 268,
      id: 'dessert-tray-2tier-gold',
      name: '2단 디저트 트레이 골드 (디저트 플레이트)',
      category: '주방·식기류',
      price: 24900,
      original: 31100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-268-dessert-tray-2tier-gold.jpg',
      short: '2단으로 세워 담는 골드 디저트 트레이 — 홈카페·손님상 디저트 플레이팅.',
      points: [
        '2단 디저트 트레이 골드 (2단 플레이트)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '디저트·과일·간식을 2단으로 담아 홈카페·파티에',
        '집들이·개업·신혼 선물로 좋은 트레이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['디저트트레이', '2단트레이', '골드트레이', '디저트플레이트', '홈카페', '트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['2단 트레이 골드'] }
      ]
    },
    {
      num: 269,
      id: 'dessert-tray-2tier-black',
      name: '2단 디저트 트레이 블랙 (디저트 플레이트)',
      category: '주방·식기류',
      price: 24900,
      original: 31100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-269-dessert-tray-2tier-black.jpg',
      short: '블랙 2단 디저트 트레이 — 과일·디저트를 세련되게 담는 홈카페 플레이트.',
      points: [
        '2단 디저트 트레이 블랙 (2단 플레이트)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '과일·마카롱·케이크를 2단으로 담는 홈카페 소품',
        '집들이·개업·신혼 선물로 좋은 트레이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['디저트트레이', '2단트레이', '블랙트레이', '디저트플레이트', '홈카페', '트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['2단 트레이 블랙'] }
      ]
    },
    {
      num: 270,
      id: 'homecafe-3tier-cake-tray',
      name: '홈카페 3단 화이트 케이크 트레이 (TBZ 3단케이크트레이)',
      category: '주방·식기류',
      price: 29900,
      original: 37400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-270-homecafe-3tier-cake-tray.jpg',
      short: '3단 화이트 케이크 트레이 — 홈파티·디저트 코너에 어울리는 3단 트레이.',
      points: [
        '3단 화이트 케이크 트레이',
        '홈파티·돌잔치·집들이 디저트 코너에 어울리는 3단 구성',
        '화이트 컬러 원목 느낌 마감',
        '집들이·개업·신혼 선물로 좋은 3단 트레이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['디저트트레이', '3단트레이', '케이크트레이', '화이트트레이', '홈카페', '트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['3단 화이트 케이크 트레이'] }
      ]
    },
    {
      num: 271,
      id: 'heart-square-2tier-tray',
      name: '2단 계단식 하트스퀘어 디저트 트레이 (TBZ)',
      category: '주방·식기류',
      price: 27900,
      original: 34900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-271-heart-square-2tier-tray.jpg',
      short: '하트 모양 2단 계단식 디저트 트레이 — 디저트·과일을 예쁘게 담는 홈카페 소품.',
      points: [
        '2단 계단식 하트스퀘어 디저트 트레이',
        '하트 모양 2단 계단식 구성',
        '디저트볼·과일·간식을 층층이 담는 홈파티용',
        '집들이·개업·신혼 선물로 좋은 트레이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['디저트트레이', '2단트레이', '하트트레이', '홈카페', '디저트볼', '트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['2단 계단식 하트스퀘어 트레이'] }
      ]
    },
    {
      num: 272,
      id: 'mini-tray-green-stand-set',
      name: '미니 트레이 그린 + 받침대 세트 (디저트 선반)',
      category: '주방·식기류',
      price: 26900,
      original: 33600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-272-mini-tray-green-stand-set.jpg',
      short: '그린 미니 트레이와 받침대를 함께 담은 디저트 선반 세트 — 홈카페·주방 정리의 포인트.',
      points: [
        '그린 트레이 + 받침대 SET (디저트 선반)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '디저트·과일·커피 소품을 높이 세워 보관',
        '집들이·개업·신혼 선물로 좋은 미니 트레이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['디저트트레이', '미니트레이', '그린트레이', '디저트선반', '홈카페', '트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['그린 트레이 + 받침대 SET'] }
      ]
    },
    {
      num: 273,
      id: 'revenhof-harf-tray',
      name: '레벤호프 하프 트레이 (디저트 트레이)',
      category: '주방·식기류',
      price: 20900,
      original: 26100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-273-revenhof-harf-tray.jpg',
      short: '곡선이 예쁜 하프 문양 트레이 — 빵·과일·디저트를 담는 홈카페 트레이.',
      points: [
        '레벤호프 하프 트레이 (베트남산)',
        '주방용품 · 수입 기구/용기 해당없음',
        '빵·과일·디저트를 담기 좋은 하프 모양 트레이',
        '집들이·개업·홈카페 선물로 좋은 트레이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['디저트트레이', '하프트레이', '레벤호프', '홈카페', '트레이', '빵트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['하프 트레이 1개'] }
      ]
    },
    {
      num: 274,
      id: 'stand-dessert-bowl-brown',
      name: '스탠드 디저트 볼 브라운 (도자기 + 아카시아 원목)',
      category: '주방·식기류',
      price: 17900,
      original: 22400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-274-stand-dessert-bowl-brown.jpg',
      short: '도자기 볼과 아카시아 원목 스탠드로 이뤄진 미니 디저트 스탠드 — 전용 케이스 포장.',
      points: [
        '스탠드 디저트 볼 브라운 (도자기 + 원목(아카시아))',
        '사이즈: 9.5cm × 12cm / 전용 케이스(9.5×9.5×13cm) 포장',
        '디저트·과일·스낵을 담는 애프터눈티 스탠드',
        '집들이·개업·홈카페 선물로 좋은 소품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['디저트스탠드', '디저트볼', '스탠드볼', '홈카페', '애프터눈티', '트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['스탠드 디저트 볼 브라운'] }
      ]
    },
    {
      num: 275,
      id: 'plala-star-nonslip-tray',
      name: '플라라 스타 논슬립 트레이 (카페 트레이)',
      category: '주방·식기류',
      price: 19900,
      original: 24900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-275-plala-star-nonslip-tray.jpg',
      short: '미끄럼 방지 논슬립 카페 트레이 — 디저트·과일·커피를 안정적으로 서빙.',
      points: [
        '플라라 스타 논슬립 트레이',
        '주방용품 · 생활용품 공급자 적합성확인',
        '논슬립 처리로 컵·접시가 미끄러지지 않는 카페 트레이',
        '사이즈·컬러 선택 (1호/2호, 레드·블루·그린·블랙·그레이)',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['카페트레이', '논슬립트레이', '디저트트레이', '플라라', '홈카페', '트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '사이즈', values: ['1호', '2호'] },
        { label: '컬러', values: ['그레이', '레드', '블루', '그린', '블랙'] }
      ]
    },
    {
      num: 276,
      id: 'matte-black-lip-tray',
      name: '무광 블랙 입술 트레이 (디저트 접시)',
      category: '주방·식기류',
      price: 21900,
      original: 27400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-276-matte-black-lip-tray.jpg',
      short: '무광 블랙 입술 라인의 모던한 트레이 — 디저트·케이크·간식을 감각적으로.',
      points: [
        '무광 블랙 입술 트레이 (간식·디저트 접시)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '무광 블랙 컬러로 카페 감성 연출',
        '집들이·개업·홈카페 선물로 좋은 트레이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['블랙트레이', '디저트트레이', '입술트레이', '홈카페', '트레이', '케이크트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['무광 블랙 입술 트레이'] }
      ]
    },
    {
      num: 277,
      id: 'heart-metal-tray-gold',
      name: '하트 메탈 트레이 골드 (미니 디저트쟁반)',
      category: '주방·식기류',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-277-heart-metal-tray-gold.jpg',
      short: '하트 모양 골드 메탈 미니 트레이 — 디저트·커피·악세사리를 담는 포인트 소품.',
      points: [
        '하트 메탈 트레이 골드 (미니 디저트쟁반)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '하트 모양 골드 메탈로 디저트·커피 소품을 담기 좋은 크기',
        '7,900원 실속 집들이·개업 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['하트트레이', '메탈트레이', '골드트레이', '미니트레이', '디저트트레이', '홈카페', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['하트 메탈 트레이 골드'] }
      ]
    },
    {
      num: 278,
      id: 'oval-wood-tray',
      name: '타원형 우드 트레이 (나무 카페 트레이)',
      category: '주방·식기류',
      price: 8900,
      original: 11100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-278-oval-wood-tray.jpg',
      short: '타원형 우드 트레이 — 커피·디저트·소품을 올려 두기 좋은 미니 나무 쟁반.',
      points: [
        '타원형 우드 트레이 (18×10cm)',
        '우드·플라스틱 소재 · 원산지 중국',
        '커피·디저트·소품을 올려 두기 좋은 미니 사이즈',
        '8,900원 실속 집들이·개업 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['우드트레이', '나무트레이', '카페트레이', '디저트트레이', '미니트레이', '홈카페', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['타원형 우드 트레이 1개'] }
      ]
    },
    {
      num: 279,
      id: 'black-mini-lip-tray',
      name: '블랙 미니 입술 트레이 (디저트 접시)',
      category: '주방·식기류',
      price: 18900,
      original: 23600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-279-black-mini-lip-tray.jpg',
      short: '블랙 입술 라인의 미니 트레이 — 디저트·간식을 담는 모던한 홈카페 접시.',
      points: [
        '블랙 미니 입술 트레이 (디저트 접시)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '입술 라인의 모던한 블랙 디자인',
        '집들이·개업·홈카페 선물로 좋은 미니 트레이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['블랙트레이', '미니트레이', '입술트레이', '디저트트레이', '홈카페', '트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['블랙 미니 입술 트레이'] }
      ]
    },
    {
      num: 280,
      id: 'check-mini-tray-green-set',
      name: '체크 미니 트레이 그린 + 받침대 세트 (티 트레이)',
      category: '주방·식기류',
      price: 23900,
      original: 29900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-280-check-mini-tray-green-set.jpg',
      short: '체크무늬 그린 미니 트레이와 받침대 세트 — 티타임·디저트 서빙에 좋은 홈카페 소품.',
      points: [
        '그린 트레이 + 받침대 SET (체크 미니 트레이)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '체크무늬 그린 컬러로 티타임·디저트 서빙에 포인트',
        '집들이·개업·신혼 선물로 좋은 세트',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['디저트트레이', '미니트레이', '그린트레이', '체크트레이', '티트레이', '홈카페', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['그린 트레이 + 받침대 SET'] }
      ]
    },
    {
      num: 281,
      id: 'pink-marble-tray-large',
      name: '핑크 대리석 트레이 대 (디저트 플레이트)',
      category: '주방·식기류',
      price: 29900,
      original: 37400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-281-pink-marble-tray-large.jpg',
      short: '핑크 대리석 무늬 대형 트레이 — 디저트·화장품·악세사리를 담는 고급 소품.',
      points: [
        '핑크 대리석 트레이 대 (디저트 플레이트)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '핑크 대리석 패턴으로 주방·화장대 포인트',
        '집들이·개업·신혼 선물로 좋은 대형 트레이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['대리석트레이', '핑크트레이', '디저트트레이', '디저트플레이트', '홈카페', '트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['핑크 대리석 트레이 대'] }
      ]
    },
    {
      num: 282,
      id: 'gray-marble-tray-large',
      name: '회색 대리석 트레이 대 (디저트·데코 트레이)',
      category: '주방·식기류',
      price: 27900,
      original: 34900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-282-gray-marble-tray-large.jpg',
      short: '회색 대리석 무늬 대형 트레이 — 디저트·소품·인테리어 데코로 두루 쓰는 트레이.',
      points: [
        '회색 대리석 트레이 대 (디저트·데코 트레이)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '회색 대리석 패턴으로 어떤 공간에도 어울리는 디자인',
        '집들이·개업·신혼 선물로 좋은 대형 트레이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['대리석트레이', '회색트레이', '디저트트레이', '데코트레이', '인테리어트레이', '홈카페', '트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['회색 대리석 트레이 대'] }
      ]
    },
    {
      num: 283,
      id: 'gold-tray-xl',
      name: '골드 트레이 특대 (메탈 접시)',
      category: '주방·식기류',
      price: 18900,
      original: 23600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-283-gold-tray-xl.jpg',
      short: '골드 메탈 특대 트레이 — 과일·디저트·음료를 한 번에 담는 큼직한 쟁반.',
      points: [
        '골드 트레이 특대 (메탈 접시)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '과일·디저트·음료를 한 번에 담는 특대 사이즈',
        '집들이·개업·파티용으로 좋은 골드 트레이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['골드트레이', '메탈접시', '특대트레이', '디저트트레이', '쟁반', '홈카페', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['골드 트레이 특대 1개'] }
      ]
    },
    {
      num: 284,
      id: 'nonslip-stripe-tray-m',
      name: '무늬 논슬립 스트라이프 쟁반 중 (디저트쟁반)',
      category: '주방·식기류',
      price: 29900,
      original: 37400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-284-nonslip-stripe-tray-m.jpg',
      short: '스트라이프 무늬 논슬립 쟁반 — 디저트·과일·커피 서빙에 미끄러지지 않는 주방 트레이.',
      points: [
        '무늬 논슬립 스트라이프 쟁반 중 (디저트쟁반)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '논슬립 스트라이프 무늬로 컵·접시가 밀리지 않음',
        '집들이·개업·홈카페 선물로 좋은 쟁반',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['쟁반', '디저트쟁반', '논슬립트레이', '스트라이프', '주방트레이', '키친트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['스트라이프 쟁반 중'] }
      ]
    },
    {
      num: 285,
      id: 'homecafe-lettering-tray',
      name: '홈카페 레터링 트레이 (디저트 서빙 쟁반)',
      category: '주방·식기류',
      price: 8900,
      original: 11100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-285-homecafe-lettering-tray.jpg',
      short: '빈티지 영문 레터링 멜라민 트레이 — 가볍고 예쁜 홈카페 디저트 서빙 쟁반.',
      points: [
        '홈카페 레터링 트레이 (멜라민, 가벼운 서빙 쟁반)',
        '빈티지 영문 레터링 디자인',
        '디저트·커피를 서빙할 때 편한 가벼운 소재',
        '8,900원 실속 집들이·개업 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['레터링트레이', '디저트트레이', '서빙쟁반', '홈카페', '멜라민트레이', '트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['레터링 트레이 1개'] }
      ]
    },
    {
      num: 286,
      id: 'stainless-square-tray',
      name: '스텐 사각 트레이 (카페 쟁반·접시)',
      category: '주방·식기류',
      price: 8900,
      original: 11100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-286-stainless-square-tray.jpg',
      short: '스테인리스 사각 트레이 — 씻어 오래 쓰는 카페·주방용 디저트 쟁반.',
      points: [
        '스텐 사각 트레이 (21×12.5cm / 23×23cm)',
        '재질: 스테인리스 / 주방용품',
        '씻어 오래 쓰는 카페·주방용 사각 쟁반',
        '8,900원 실속 집들이·개업 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['스텐트레이', '사각트레이', '카페트레이', '디저트쟁반', '스테인리스', '트레이', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['스텐 사각 트레이 1개'] }
      ]
    },
    {
      num: 287,
      id: 'glass-dome-dessert-tray',
      name: '유리 디저트 돔 트레이 (유리돔 케이크 접시)',
      category: '주방·식기류',
      price: 24900,
      original: 31100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-287-glass-dome-dessert-tray.jpg',
      short: '유리 돔 커버가 달린 디저트 트레이 — 케이크·푸딩·치즈를 먼지 없이 보관·진열.',
      points: [
        '유리 디저트 돔 트레이 (유리돔 커버 포함)',
        '주방용품 · 유리 소재',
        '케이크·푸딩·치즈·간식을 돔 커버로 덮어 보관·진열',
        '집들이·개업·홈카페 선물로 좋은 유리 트레이',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['유리돔', '디저트돔', '디저트트레이', '케이크접시', '유리트레이', '홈카페', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['유리 돔 트레이 세트'] }
      ]
    },
    {
      num: 288,
      id: 'laurel-goldline-plate',
      name: '로렐 골드라인 접시 (골드 테두리 도자기 접시)',
      category: '주방·식기류',
      price: 25900,
      original: 32400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-288-laurel-goldline-plate.jpg',
      short: '골드 테두리를 두른 로렐 골드라인 접시 — 홈카페·손님상 플레이팅 접시.',
      points: [
        '로렐 골드라인 접시 (골드 테두리)',
        '주방용품 · 수입 기구/용기 검증완료 (중국)',
        '컬러(그린·핑크·블루·아이보리) × 패턴(무지·도트) 선택',
        '집들이·개업·신혼 선물로 좋은 플레이팅 접시',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['골드라인접시', '골드접시', '도자기접시', '플레이팅접시', '홈카페', '접시', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '컬러', values: ['그린', '핑크', '블루', '아이보리'] },
        { label: '패턴', values: ['무지', '도트'] }
      ]
    },
    {
      num: 289,
      id: 'purewhite-goldring-plate-small',
      name: '퓨어화이트 골드링 접시 소 (국내산 도자기)',
      category: '주방·식기류',
      price: 26900,
      original: 33600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-289-purewhite-goldring-plate-small.jpg',
      short: '금테를 두른 퓨어화이트 골드링 접시 소 — 국내산 도자기 디저트 접시.',
      points: [
        '퓨어화이트 골드링 접시 소 (1P)',
        '주방용품 · 국내산 도자기',
        '금테 라인으로 고급스러운 디저트·앞접시',
        '집들이·개업·신혼 선물로 좋은 접시',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['골드링접시', '금테접시', '퓨어화이트', '도자기접시', '디저트접시', '홈카페', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['소 1P'] }
      ]
    },
    {
      num: 290,
      id: 'eileen-goldring-round-plate',
      name: '에일린 골드링 원형 접시 (앞접시·디저트그릇)',
      category: '주방·식기류',
      price: 29900,
      original: 37400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-290-eileen-goldring-round-plate.jpg',
      short: '에일린 골드링 원형 접시 — 그레이·블랙 2컬러의 모던한 디저트 앞접시.',
      points: [
        '에일린 골드링 원형 접시 (앞접시·디저트그릇)',
        '주방용품 · 국내산',
        '컬러 선택: 그레이 / 블랙',
        '집들이·개업·신혼 선물로 좋은 접시',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['골드링접시', '에일린', '앞접시', '디저트접시', '원형접시', '홈카페', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '컬러', values: ['그레이', '블랙'] }
      ]
    },
    {
      num: 291,
      id: 'eileen-goldring-edge-plate',
      name: '에일린 골드링 엣지 접시 (화이트 앞접시)',
      category: '주방·식기류',
      price: 20900,
      original: 26100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-291-eileen-goldring-edge-plate.jpg',
      short: '에일린 골드링 엣지 접시 — 화이트 바탕에 골드 테두리를 두른 앞접시.',
      points: [
        '에일린 골드링 엣지 접시 (화이트 앞접시)',
        '주방용품 · 국내산',
        '화이트 바탕 + 골드 엣지 라인',
        '집들이·개업·신혼 선물로 좋은 접시',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['골드링접시', '에일린', '엣지접시', '앞접시', '디저트접시', '홈카페', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '컬러', values: ['화이트'] }
      ]
    },
    {
      num: 292,
      id: 'eileen-goldring-wave-plate',
      name: '에일린 골드링 웨이브 접시 (블랙 앞접시)',
      category: '주방·식기류',
      price: 23900,
      original: 29900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-292-eileen-goldring-wave-plate.jpg',
      short: '에일린 골드링 웨이브 접시 — 물결 라인 골드 테두리의 블랙 앞접시.',
      points: [
        '에일린 골드링 웨이브 접시 (블랙 앞접시)',
        '주방용품 · 국내산',
        '물결 모양 골드 라인 + 블랙 컬러',
        '집들이·개업·신혼 선물로 좋은 접시',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['골드링접시', '에일린', '웨이브접시', '앞접시', '디저트접시', '홈카페', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '컬러', values: ['블랙'] }
      ]
    },
    {
      num: 293,
      id: 'goldring-ceramic-plate-small',
      name: '골드링 도자기 접시 퓨어화이트 소 1P (카페 플레이트)',
      category: '주방·식기류',
      price: 29900,
      original: 37400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-293-goldring-ceramic-plate-small.jpg',
      short: '골드링 도자기 접시 소 1P — 카페 감성의 퓨어화이트 디저트 플레이트.',
      points: [
        '골드링 도자기 접시 퓨어화이트 소 1P',
        '주방용품 · 국내산 도자기',
        '카페 플레이트로 쓰기 좋은 퓨어화이트 + 골드링',
        '집들이·개업·신혼 선물로 좋은 접시',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['골드링접시', '도자기접시', '퓨어화이트', '카페플레이트', '디저트접시', '홈카페', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['소 1P'] }
      ]
    },
    {
      num: 294,
      id: 'modern-round-goldring-plate',
      name: '모던 원형 골드링 접시 1P (도자기 디저트 플레이트)',
      category: '주방·식기류',
      price: 24900,
      original: 31100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-294-modern-round-goldring-plate.jpg',
      short: '모던 원형 골드링 접시 1P — 그레이·블랙 2컬러의 도자기 디저트 플레이트.',
      points: [
        '모던 원형 골드링 접시 1P (도자기 디저트 플레이트)',
        '주방용품 · 국내산 도자기',
        '컬러 선택: 그레이 / 블랙',
        '집들이·개업·신혼 선물로 좋은 접시',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['골드링접시', '모던접시', '원형접시', '도자기접시', '디저트플레이트', '홈카페', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '컬러', values: ['그레이', '블랙'] }
      ]
    },
    {
      num: 295,
      id: 'goldflora-glass-plate',
      name: '골드플로라 유리 접시 (디너·디저트 플레이트)',
      category: '주방·식기류',
      price: 16900,
      original: 21100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-295-goldflora-glass-plate.jpg',
      short: '골드 플라워 패턴 유리 접시 — 디너·디저트·플레이팅에 쓰는 유리 플레이트.',
      points: [
        '골드플로라 유리 접시 (디너·디저트 접시)',
        '주방용품 · 수입 기구/용기 검증완료',
        '골드 플라워 패턴의 유리 플레이팅 접시',
        '집들이·개업·신혼 선물로 좋은 유리 접시',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['유리접시', '골드플로라', '골드접시', '디저트접시', '플레이팅접시', '홈카페', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['골드플로라 유리 접시'] }
      ]
    },
    {
      num: 296,
      id: 'gold-titanium-steel-round-plate',
      name: '골드 티타늄 스텐 원형접시 5호·6호 (디저트접시)',
      category: '주방·식기류',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-296-gold-titanium-steel-round-plate.jpg',
      short: '골드 티타늄 코팅 스테인리스 원형접시 — 식당·카페에서 쓰는 반짝이는 디저트 접시.',
      points: [
        '골드 티타늄 스텐 원형접시 (5호·6호 선택)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '티타늄 골드 코팅 스테인리스로 깨질 걱정 없는 접시',
        '집들이·개업·홈카페 선물로 좋은 접시',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['스텐접시', '티타늄접시', '골드접시', '원형접시', '디저트접시', '식당접시', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '크기', values: ['5호', '6호'] }
      ]
    },
    {
      num: 297,
      id: 'purewhite-goldring-plate-medium',
      name: '퓨어화이트 골드링 접시 중 (프리미엄 국내산 도자기)',
      category: '주방·식기류',
      price: 32900,
      original: 41100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-297-purewhite-goldring-plate-medium.jpg',
      short: '금테를 두른 퓨어화이트 골드링 접시 중 사이즈 — 국내산 프리미엄 도자기 접시.',
      points: [
        '퓨어화이트 골드링 접시 중 (1P · 국내산)',
        '주방용품 · 국내산 도자기',
        '메인 요리·과일·플레이팅에 좋은 중 사이즈',
        '집들이·개업·신혼 프리미엄 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['골드링접시', '금테접시', '퓨어화이트', '도자기접시', '프리미엄접시', '플레이팅', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['중 1P'] }
      ]
    },
    {
      num: 298,
      id: 'goldring-ceramic-plate-medium',
      name: '골드링 도자기 접시 퓨어화이트 중 1P (카페 플레이트)',
      category: '주방·식기류',
      price: 36900,
      original: 46100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-298-goldring-ceramic-plate-medium.jpg',
      short: '골드링 도자기 접시 중 1P — 카페 감성의 퓨어화이트 프리미엄 플레이트.',
      points: [
        '골드링 도자기 접시 퓨어화이트 중 1P',
        '주방용품 · 국내산 도자기',
        '카페 플레이트로 쓰기 좋은 중 사이즈',
        '집들이·개업·신혼 프리미엄 선물',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['골드링접시', '도자기접시', '퓨어화이트', '카페플레이트', '중접시', '플레이팅', '주방용품', '집들이', '집들이선물', '개업선물', '선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['중 1P'] }
      ]
    },
    {
      num: 299,
      id: 'induction-stainless-jeongol-20',
      name: '인덕션 스텐 전골냄비 20cm (양수냄비)',
      category: '주방·식기류',
      price: 42900,
      original: 53600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-299-induction-stainless-jeongol-20.jpg',
      short: '인덕션 겸용 스테인리스 전골냄비 20cm — 신혼·집들이에 좋은 프리미엄 냄비.',
      points: [
        '인덕션 겸용 스텐 전골냄비 20cm (양수냄비)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '인덕션·가스 겸용, 전골·찌개·라면에 두루 쓰는 양수냄비',
        '집들이·개업·신혼 선물로 좋은 프리미엄 냄비',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['전골냄비', '인덕션냄비', '스텐냄비', '양수냄비', '프리미엄냄비', '주방용품', '집들이', '집들이선물', '개업선물', '신혼', '선물', '주방·식기류'],
      optionGroups: [
        { label: '크기', values: ['20cm'] }
      ]
    },
    {
      num: 300,
      id: 'induction-stainless-jeongol-22',
      name: '인덕션 스텐 전골냄비 22cm (양수냄비)',
      category: '주방·식기류',
      price: 47900,
      original: 59900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-300-induction-stainless-jeongol-22.jpg',
      short: '인덕션 겸용 스테인리스 전골냄비 22cm — 3~4인 가족 전골·찌개용.',
      points: [
        '인덕션 겸용 스텐 전골냄비 22cm (양수냄비)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '인덕션·가스 겸용, 3~4인 전골·찌개에 알맞은 크기',
        '집들이·개업·신혼 선물로 좋은 프리미엄 냄비',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['전골냄비', '인덕션냄비', '스텐냄비', '양수냄비', '프리미엄냄비', '주방용품', '집들이', '집들이선물', '개업선물', '신혼', '선물', '주방·식기류'],
      optionGroups: [
        { label: '크기', values: ['22cm'] }
      ]
    },
    {
      num: 301,
      id: 'induction-stainless-jeongol-24',
      name: '인덕션 스텐 전골냄비 24cm (양수냄비)',
      category: '주방·식기류',
      price: 51900,
      original: 64900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-301-induction-stainless-jeongol-24.jpg',
      short: '인덕션 겸용 스테인리스 전골냄비 24cm — 샤브샤브·부대찌개에 좋은 프리미엄 냄비.',
      points: [
        '인덕션 겸용 스텐 전골냄비 24cm (양수냄비)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '인덕션·가스 겸용, 샤브샤브·부대찌개에 좋은 크기',
        '집들이·개업·신혼 선물로 좋은 프리미엄 냄비',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['전골냄비', '인덕션냄비', '스텐냄비', '양수냄비', '샤브샤브', '프리미엄냄비', '주방용품', '집들이', '집들이선물', '개업선물', '신혼', '선물', '주방·식기류'],
      optionGroups: [
        { label: '크기', values: ['24cm'] }
      ]
    },
    {
      num: 302,
      id: 'induction-stainless-jeongol-26',
      name: '인덕션 스텐 전골냄비 26cm (양수냄비)',
      category: '주방·식기류',
      price: 55900,
      original: 69900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-302-induction-stainless-jeongol-26.jpg',
      short: '인덕션 겸용 스테인리스 전골냄비 26cm — 가족 전골·찌개·조림용 프리미엄 냄비.',
      points: [
        '인덕션 겸용 스텐 전골냄비 26cm (양수냄비)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '인덕션·가스 겸용, 5인 이상 가족 전골에 좋은 크기',
        '집들이·개업·신혼 선물로 좋은 프리미엄 냄비',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['전골냄비', '인덕션냄비', '스텐냄비', '양수냄비', '프리미엄냄비', '주방용품', '집들이', '집들이선물', '개업선물', '신혼', '선물', '주방·식기류'],
      optionGroups: [
        { label: '크기', values: ['26cm'] }
      ]
    },
    {
      num: 303,
      id: 'induction-stainless-jeongol-28',
      name: '인덕션 스텐 전골냄비 28cm (양수냄비)',
      category: '주방·식기류',
      price: 60900,
      original: 76100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-303-induction-stainless-jeongol-28.jpg',
      short: '인덕션 겸용 스테인리스 전골냄비 28cm — 대가족·모임 전골에 좋은 큰 냄비.',
      points: [
        '인덕션 겸용 스텐 전골냄비 28cm (양수냄비)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '인덕션·가스 겸용, 모임·대가족 전골에 좋은 크기',
        '집들이·개업·신혼 선물로 좋은 프리미엄 냄비',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['전골냄비', '인덕션냄비', '스텐냄비', '양수냄비', '대형냄비', '프리미엄냄비', '주방용품', '집들이', '집들이선물', '개업선물', '신혼', '선물', '주방·식기류'],
      optionGroups: [
        { label: '크기', values: ['28cm'] }
      ]
    },
    {
      num: 304,
      id: 'induction-stainless-jeongol-30',
      name: '인덕션 스텐 전골냄비 30cm (양수냄비)',
      category: '주방·식기류',
      price: 66900,
      original: 83600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-304-induction-stainless-jeongol-30.jpg',
      short: '인덕션 겸용 스테인리스 전골냄비 30cm — 단체·모임용 대형 스텐 냄비.',
      points: [
        '인덕션 겸용 스텐 전골냄비 30cm (양수냄비)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '인덕션·가스 겸용, 단체·모임 요리에 좋은 대형 크기',
        '집들이·개업·신혼 선물로 좋은 프리미엄 냄비',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['전골냄비', '인덕션냄비', '스텐냄비', '양수냄비', '대형냄비', '프리미엄냄비', '주방용품', '집들이', '집들이선물', '개업선물', '신혼', '선물', '주방·식기류'],
      optionGroups: [
        { label: '크기', values: ['30cm'] }
      ]
    },
    {
      num: 305,
      id: 'induction-stainless-jeongol-24-3ply',
      name: '인덕션 스텐 전골냄비 24cm 3중바닥 (퀸센스 에리카)',
      category: '주방·식기류',
      price: 52900,
      original: 66100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-305-induction-stainless-jeongol-24-3ply.jpg',
      short: '3중바닥 스테인리스 인덕션 전골냄비 24cm — 열전도가 좋은 프리미엄 부대찌개 냄비.',
      points: [
        '인덕션 스텐 전골냄비 24cm · 3중바닥 (퀸센스 에리카)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '3중바닥 구조로 인덕션·가스에서 고른 열전도',
        '부대찌개·샤브샤브·전골에 좋은 24cm',
        '집들이·개업·신혼 선물로 좋은 프리미엄 냄비',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['전골냄비', '인덕션냄비', '스텐냄비', '3중바닥', '부대찌개냄비', '퀸센스', '프리미엄냄비', '주방용품', '집들이', '집들이선물', '개업선물', '신혼', '선물', '주방·식기류'],
      optionGroups: [
        { label: '크기', values: ['24cm'] }
      ]
    },
    {
      num: 306,
      id: 'steam-jeongol-multi-pot',
      name: '찜겸용 수육 전골냄비 (스텐 양손냄비·찜냄비)',
      category: '주방·식기류',
      price: 67900,
      original: 84900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-306-steam-jeongol-multi-pot.jpg',
      short: '찜기와 전골냄비를 겸하는 스테인리스 양손냄비 — 수육·찜·전골을 한 냄비로.',
      points: [
        '찜겸용 수육 전골냄비 (스텐 양손냄비)',
        '주방용품 · 생활용품 공급자 적합성확인',
        '찜판으로 수육·찜 요리, 냄비로 전골·찌개까지 겸용',
        '옵션: 1호 / 2호 / 3호 중 선택',
        '집들이·개업·신혼 선물로 좋은 프리미엄 냄비',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['찜냄비', '전골냄비', '수육냄비', '찜솥', '스텐냄비', '양손냄비', '프리미엄냄비', '주방용품', '집들이', '집들이선물', '개업선물', '신혼', '선물', '주방·식기류'],
      optionGroups: [
        { label: '크기', values: ['1호', '2호', '3호'] }
      ]
    },
    {
      num: 307,
      id: 'travel-waterproof-pouch-black',
      name: '트래블 방수 파우치 블랙 (워시백)',
      category: '여행·캐리어',
      tag: '답례품',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-307-travel-waterproof-pouch-black.jpg',
      short: '물이 배지 않는 방수 원단의 블랙 트래블 파우치 — 세면용품·수영복을 분리 보관하는 워시백.',
      points: [
        '방수 원단으로 젖은 세면도구·수영복을 다른 짐과 분리 보관',
        '트래블 파우치 단품 (블랙) · 240×310mm급 휴대용 크기',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['트래블파우치', '방수파우치', '파우치', '여행파우치', '세면파우치', '워시백', '여행', '여행용품', '답례품', '여행·캐리어'],
      optionGroups: [
        { label: '구성', values: ['단일 상품 (블랙)'] }
      ]
    },
    {
      num: 308,
      id: 'travel-waterproof-pouch-white',
      name: '트래블 방수 파우치 화이트 (워시백)',
      category: '여행·캐리어',
      tag: '답례품',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-308-travel-waterproof-pouch-white.jpg',
      short: '방수 원단의 화이트 트래블 파우치 — 수영장·헬스장 세면도구 분리 보관용.',
      points: [
        '방수 원단으로 젖은 세면도구·수영복을 다른 짐과 분리 보관',
        '트래블 파우치 단품 (화이트) · 수영장·헬스장 워시백',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['트래블파우치', '방수파우치', '파우치', '여행파우치', '세면파우치', '워시백', '수영장파우치', '여행', '답례품', '여행·캐리어'],
      optionGroups: [
        { label: '구성', values: ['단일 상품 (화이트)'] }
      ]
    },
    {
      num: 309,
      id: 'beauty-star-large-makeup-pouch-ivory',
      name: '뷰티스타 대용량 메이크업 파우치 아이보리',
      category: '여행·캐리어',
      price: 24900,
      original: 31100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-309-beauty-star-large-makeup-pouch-ivory.jpg',
      short: '세면도구·화장품을 넉넉히 담는 아이보리 대용량 트래블백.',
      points: [
        '대용량 트래블백 — 세면도구·화장품·보조용품을 한 번에 수납',
        '아이보리 컬러 · 지퍼 여닫이 · 손목 스트랩형',
        '중국 생산 · 과세 상품 · 예상 배송 3영업일',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['트래블백', '메이크업파우치', '대용량파우치', '여행파우치', '세면파우치', '화장품파우치', '여행', '여행용품', '여행·캐리어'],
      optionGroups: [
        { label: '구성', values: ['단일 상품 (아이보리)'] }
      ]
    },
    {
      num: 310,
      id: 'big-open-large-makeup-pouch-ivory',
      name: '빅오픈 대용량 메이크업 파우치 아이보리',
      category: '여행·캐리어',
      price: 22900,
      original: 28600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-310-big-open-large-makeup-pouch-ivory.jpg',
      short: '지퍼를 크게 열면 입구가 활짝 — 안쪽 물건을 한눈에 꺼내는 빅오픈 파우치.',
      points: [
        '입구가 크게 열리는 빅오픈 구조로 세면도구를 한눈에 수납',
        '아이보리 컬러 · 대용량 트래블백 사이즈',
        '중국 생산 · 과세 상품 · 예상 배송 3영업일',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['트래블백', '메이크업파우치', '빅오픈파우치', '대용량파우치', '여행파우치', '세면파우치', '여행', '여행용품', '여행·캐리어'],
      optionGroups: [
        { label: '구성', values: ['단일 상품 (아이보리)'] }
      ]
    },
    {
      num: 311,
      id: 'tbz-number-carry-on-pouch-2',
      name: 'TBZ 넘버스 캐리어 정리백 2호 (트래블 파우치)',
      category: '여행·캐리어',
      tag: '답례품',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-311-tbz-number-carry-on-pouch-2.jpg',
      short: '캐리어 안 의류·소지품을 칸칸이 나눠 담는 넘버스 트래블 정리백 2호.',
      points: [
        '캐리어 안에서 의류·속옷·소지품을 분리 수납하는 이너백',
        '넘버스 시리즈 2호 사이즈 · 지퍼 여닫이 파우치',
        '중국 생산 · 과세 상품 · 공급사 무료배송 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['캐리어정리백', '트래블파우치', '이너백', '정리백', '여행파우치', '수납파우치', '여행', '답례품', '여행·캐리어'],
      optionGroups: [
        { label: '구성', values: ['넘버스 2호 (단일 사이즈)'] }
      ]
    },
    {
      num: 312,
      id: 'padded-quilted-makeup-pouch',
      name: '패딩 누빔 메이크업 파우치 (3컬러)',
      category: '여행·캐리어',
      tag: '답례품',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-312-padded-quilted-makeup-pouch.jpg',
      short: '도톰한 누빔 패딩 소재의 트래블 파우치 — 실버·블랙·화이트 3컬러.',
      points: [
        '도톰한 누빔 패딩 소재로 내용물을 부드럽게 보호',
        '실버 · 블랙 · 화이트 3컬러 중 선택',
        '중국 생산 · 과세 상품 · 생활용품 공급자적합성확인',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['메이크업파우치', '누빔파우치', '패딩파우치', '트래블파우치', '여행파우치', '파우치', '여행', '답례품', '여행·캐리어'],
      optionGroups: [
        { label: '색상', values: ['실버', '블랙', '화이트'] }
      ]
    },
    {
      num: 313,
      id: 'mesh-up-travel-pouch',
      name: '메쉬 업 여행 파우치 (네온코랄·네온옐로우·화이트)',
      category: '여행·캐리어',
      price: 22900,
      original: 28600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-313-mesh-up-travel-pouch.jpg',
      short: '반투명 메쉬 패널로 안이 훤히 보이는 여행 파우치 — 3컬러.',
      points: [
        '반투명 메쉬 소재로 내용물이 한눈에 보이는 트래블 파우치',
        '네온코랄 · 네온옐로우 · 화이트 3컬러 중 선택',
        '중국 생산 · 과세 상품 · 생활용품 공급자적합성확인',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['메쉬파우치', '여행파우치', '트래블파우치', '파우치', '세면파우치', '여행', '여행용품', '여행·캐리어'],
      optionGroups: [
        { label: '색상', values: ['네온코랄', '네온옐로우', '화이트'] }
      ]
    },
    {
      num: 314,
      id: 'travel-mini-pouch-black',
      name: '여행용 미니 파우치 블랙',
      category: '여행·캐리어',
      tag: '답례품',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-314-travel-mini-pouch-black.jpg',
      short: '케이블·생필품·생리대 등 작은 물건을 따로 담는 블랙 미니 파우치.',
      points: [
        '가방 속 소지품을 분리 정리하는 미니 파우치 (블랙)',
        '케이블·화장품·소형 소지품 수납에 적합한 크기',
        '중국 생산 · 과세 상품 · 생활용품 공급자적합성확인',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['미니파우치', '여행파우치', '트래블파우치', '파우치', '소품파우치', '케이블파우치', '여행', '답례품', '여행·캐리어'],
      optionGroups: [
        { label: '구성', values: ['단일 상품 (블랙)'] }
      ]
    },
    {
      num: 315,
      id: 'travelers-coated-mesh-pouch-m',
      name: '트래블러스 코팅메쉬 파우치 미디움 (국산)',
      category: '여행·캐리어',
      price: 22900,
      original: 28600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-315-travelers-coated-mesh-pouch-m.jpg',
      short: '국내 제작 코팅메쉬 파우치 — 목욕용품·세면도구가 젖어도 고민 없는 미디움.',
      points: [
        '친환경 PVC 코팅메쉬 + 폴리에스터 · 국산(KOREA)',
        '235×180×20mm · 75g 미디움 사이즈 · 지퍼 여닫이',
        '생활용품 공급자적합성확인 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['메쉬파우치', '코팅메쉬', '트래블파우치', '여행파우치', '목욕파우치', '파우치', '국산', '여행', '여행·캐리어'],
      optionGroups: [
        { label: '구성', values: ['미디움 235×180mm'] }
      ]
    },
    {
      num: 316,
      id: 'mini-hard-carry-pouch-rosegold',
      name: '미니 하드 캐리어 파우치 로즈골드',
      category: '여행·캐리어',
      tag: '답례품',
      price: 12900,
      original: 16100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-316-mini-hard-carry-pouch-rosegold.jpg',
      short: '하드 케이스처럼 단단한 로즈골드 미니 파우치 — 작은 소지품 보관용.',
      points: [
        '단단한 하드형 케이스 파우치 (미니 사이즈)',
        '로즈골드 컬러 · 작은 소지품·액세서리·화장품 보관',
        '중국 생산 · 과세 상품 · 생활용품 공급자적합성확인',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['하드케이스', '미니파우치', '트래블파우치', '여행파우치', '파우치', '소품보관', '여행', '답례품', '여행·캐리어'],
      optionGroups: [
        { label: '구성', values: ['단일 상품 (로즈골드)'] }
      ]
    },
    {
      num: 317,
      id: 'travel-essentials-pouch-3color',
      name: '트래블 소품 정리 파우치 (핑크·민트·스카이)',
      category: '여행·캐리어',
      price: 26900,
      original: 33600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-317-travel-essentials-pouch-3color.jpg',
      short: '메이크업·소품을 나눠 담는 사각 트래블 파우치 — 핑크·민트·스카이 3컬러.',
      points: [
        '여성 소지품·메이크업 수납용 사각 트래블 파우치',
        '핑크 · 민트 · 스카이 3컬러 중 선택',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['트래블파우치', '여행파우치', '소품파우치', '메이크업파우치', '파우치', '여행', '여행용품', '여행·캐리어'],
      optionGroups: [
        { label: '색상', values: ['핑크', '민트', '스카이'] }
      ]
    },
    {
      num: 318,
      id: 'kiming-clear-book-basket-storage',
      name: '키밍 투명 아크릴 정리함 책바구니',
      category: '수납·리빙박스',
      price: 24900,
      original: 31100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-318-kiming-clear-book-basket-storage.jpg',
      short: '책과 소품을 정면이 보이게 수납하는 투명 아크릴 정리함 (직각형).',
      points: [
        '투명 아크릴 소재로 안이 보이는 책바구니형 수납함',
        '직각 타입 단일 구성 · 책·교재·소품 수납',
        '중국 생산 · 과세 상품 · 인증대상아님',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['정리함', '아크릴정리함', '책바구니', '수납함', '투명정리함', '아크릴수납함', '수납', '수납·리빙박스'],
      optionGroups: [
        { label: '타입', values: ['직각'] }
      ]
    },
    {
      num: 319,
      id: 'stripe-mirror-organizer',
      name: '스트라이프 미러 정리함 (소·중)',
      category: '수납·리빙박스',
      tag: '답례품',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-319-stripe-mirror-organizer.jpg',
      short: '유리 같은 미러 마감의 스트라이프 트레이 — 화장대·현관 소품 정리용.',
      points: [
        '스트라이프 패턴 미러 포인트의 화장대·현관 소품 정리함',
        '소 · 중 두 가지 사이즈 중 선택',
        '중국 OEM 생산 · 과세 상품 · 인증 해당없음',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['정리함', '미러정리함', '스트라이프정리함', '소품정리', '화장대정리', '수납함', '수납', '집들이', '수납·리빙박스', '답례품'],
      optionGroups: [
        { label: '사이즈', values: ['소', '중'] }
      ]
    },
    {
      num: 320,
      id: 'desk-drawer-organizer-stack',
      name: '데스크 서랍형 수납 정리함 (모듈형)',
      category: '수납·리빙박스',
      price: 26900,
      original: 33600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-320-desk-drawer-organizer-stack.jpg',
      short: '책상 위 문구·소품을 칸칸이 모아 주는 서랍형 데스크 정리함.',
      points: [
        '서랍형 멀티 데스크 정리함 — 사무실·공부방 책상용',
        '모듈형 스택 구조로 칸막이 수납',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['정리함', '데스크정리함', '서랍형정리함', '수납함', '책상정리', '사무실정리', '수납', '수납·리빙박스'],
      optionGroups: [
        { label: '구성', values: ['모듈형 단품'] }
      ]
    },
    {
      num: 321,
      id: 'wood-lid-cable-organizer-box',
      name: '원목 뚜껑 멀티탭 정리함',
      category: '수납·리빙박스',
      price: 22900,
      original: 28600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-321-wood-lid-cable-organizer-box.jpg',
      short: '멀티탭·케이블을 숨겨 정리하는 원목 뚜껑 수납함 — 거실·책상 정리용.',
      points: [
        '멀티탭·충전 케이블을 담아 깔끔하게 숨기는 정리함',
        '원목 뚜껑 마감 · 거실·서재 책상용',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['정리함', '멀티탭정리함', '케이블정리함', '원목정리함', '수납함', '선정리', '수납', '수납·리빙박스'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 322,
      id: 'diatomite-bath-tray',
      name: '욕실 규조토 트레이 (컵·비누 받침대)',
      category: '생활·휴지·세제',
      tag: '답례품',
      price: 12900,
      original: 16100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-322-diatomite-bath-tray.jpg',
      short: '물기를 빠르게 흡수하는 규조토 트레이 — 세면대 컵·비누 받침대로.',
      points: [
        '규조토 소재로 물기를 흡수하는 욕실 트레이',
        '세면대 컵·비누·칫솔 받침대로 사용 (D529)',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['규조토', '규조토트레이', '욕실트레이', '비누받침', '세면대', '욕실', '욕실용품', '답례품', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 323,
      id: 'leather-tissue-case',
      name: '디자인 가죽 각티슈 커버',
      category: '생활·휴지·세제',
      tag: '답례품',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-323-leather-tissue-case.jpg',
      short: '가죽 질감의 각티슈 커버 — 거실·책상 위에 그대로 두는 디자인 티슈케이스.',
      points: [
        '가죽 소재 각티슈 커버 (티슈 케이스)',
        '거실·차량·사무실 책상용 인테리어 소품',
        '중국 생산 · 과세 상품 · 인증대상아님',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['티슈케이스', '티슈커버', '각티슈', '가죽티슈케이스', '휴지케이스', '인테리어', '답례품', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 324,
      id: 'leather-tissue-case-square',
      name: '가죽 각티슈 커버 인테리어 소품',
      category: '생활·휴지·세제',
      price: 18900,
      original: 23600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-324-leather-tissue-case-square.jpg',
      short: '마블 패턴 가죽 질감의 각티슈 커버 — 거실 테이블·책상 인테리어용.',
      points: [
        '가죽 소재 각티슈 커버 (인테리어 소품)',
        '거실·테이블·사무실 책상에 어울리는 디자인',
        '중국 생산 · 과세 상품 · 인증대상아님',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['티슈케이스', '티슈커버', '각티슈', '가죽티슈케이스', '휴지케이스', '인테리어', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 325,
      id: 'kiming-roll-tissue-holder-shelf',
      name: '키밍 롤티슈 휴지건반 욕실 선반',
      category: '생활·휴지·세제',
      price: 23900,
      original: 29900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-325-kiming-roll-tissue-holder-shelf.jpg',
      short: '두루마리 휴지와 휴대폰까지 올려 두는 욕실 선반형 롤티슈 홀더.',
      points: [
        '롤티슈 + 선반이 함께 있는 욕실 휴지 홀더',
        '욕실 변기 옆·세면대 옆 설치용 (키밍 KM1036-27)',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['휴지건반', '롤티슈', '티슈케이스', '욕실선반', '욕실용품', '휴지홀더', '욕실', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 326,
      id: 'acrylic-square-tissue-box',
      name: '아크릴 사각 티슈케이스 (집들이 선물)',
      category: '생활·휴지·세제',
      tag: '답례품',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-326-acrylic-square-tissue-box.jpg',
      short: '투명 아크릴 사각 티슈케이스 — 집들이·인테리어 소품으로 좋은 실속 선물.',
      points: [
        '투명 아크릴 사각 각티슈 케이스',
        '거실·화장대·사무실 책상 인테리어 소품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['티슈케이스', '아크릴티슈케이스', '휴지케이스', '집들이', '집들이선물', '인테리어', '답례품', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 327,
      id: 'antique-wood-tissue-case',
      name: '엔티크 우드 각티슈케이스',
      category: '생활·휴지·세제',
      price: 21900,
      original: 27400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-327-antique-wood-tissue-case.jpg',
      short: '앤티크 우드 질감의 각티슈 케이스 — 거실·테이블 위 인테리어 소품.',
      points: [
        '앤티크 원목 느낌의 각티슈 케이스',
        '거실·테이블·사무실 책상용 인테리어 소품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['티슈케이스', '우드티슈케이스', '원목티슈케이스', '엔틱', '휴지케이스', '인테리어', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 328,
      id: 'moai-tissue-case',
      name: '모아이 티슈케이스 (욕실·테이블 소품)',
      category: '생활·휴지·세제',
      price: 17900,
      original: 22400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-328-moai-tissue-case.jpg',
      short: '모아이 석상 모양 티슈케이스 — 욕실·테이블 위 재미있는 소품.',
      points: [
        '모아이 조각상 모양 티슈케이스 (H3652)',
        '욕실·테이블·거실 소품으로 인테리어 포인트',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['티슈케이스', '모아이', '욕실소품', '휴지케이스', '인테리어', '욕실', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 329,
      id: 'wood-tissue-case-square',
      name: '원목 각티슈 케이스',
      category: '생활·휴지·세제',
      tag: '답례품',
      price: 12900,
      original: 16100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-329-wood-tissue-case-square.jpg',
      short: '따뜻한 원목 각티슈 케이스 — 거실·식탁·침실에 두기 좋은 실속 소품.',
      points: [
        '원목(나무) 각티슈 케이스',
        '거실·식탁·침실 테이블용 인테리어 소품',
        '과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['티슈케이스', '원목티슈케이스', '나무티슈케이스', '각티슈', '휴지케이스', '인테리어', '답례품', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 330,
      id: 'cat-fabric-roll-tissue-cover',
      name: '고양이 패브릭 휴지케이스 (롤·각티슈 겸용)',
      category: '생활·휴지·세제',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-330-cat-fabric-roll-tissue-cover.jpg',
      short: '고양이 모양 패브릭 커버 — 롤휴지·각티슈를 넣어 두는 귀여운 인테리어 소품.',
      points: [
        '고양이 디자인 패브릭 휴지 케이스',
        '롤휴지·각티슈 수납 · 거실·욕실 인테리어 포인트',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['휴지케이스', '티슈케이스', '고양이', '패브릭', '롤휴지', '인테리어', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 331,
      id: 'fluffy-dog-tissue-cover',
      name: '뽀글 강아지 티슈케이스 커버',
      category: '생활·휴지·세제',
      tag: '답례품',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-331-fluffy-dog-tissue-cover.jpg',
      short: '뽀글뽀글 강아지 인형 모양 티슈케이스 — 소파·침대 위 귀여운 소품.',
      points: [
        '뽀글 강아지(푸들) 디자인 티슈케이스 커버 (H3425)',
        '소파·침대·책상 위 인테리어 소품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['티슈케이스', '티슈커버', '강아지', '푸들', '소파', '인테리어', '답례품', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 332,
      id: 'foldable-fur-earmuffs',
      name: '접이식 길이조절 방한 귀마개 (6컬러)',
      category: '겨울의류·방한',
      tag: '답례품',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-332-foldable-fur-earmuffs.jpg',
      short: '접어서 주머니에 쏙 들어가는 폴딩 방한 귀마개 — 길이 조절 가능.',
      points: [
        '접이식(폴딩) 구조로 휴대가 간편한 방한 귀마개',
        '길이 조절 가능 · 블랙·그레이·핑크·인디핑크·화이트·아이보리 6컬러',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['귀마개', '방한귀마개', '귀도리', '이어머프', '접이식귀마개', '겨울', '방한', '답례품', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['블랙', '그레이', '핑크', '인디핑크', '화이트', '아이보리'] }
      ]
    },
    {
      num: 333,
      id: 'back-neck-earmuffs',
      name: '뒷목형 헤어밴드 방한 귀마개 (3컬러·M/L)',
      category: '겨울의류·방한',
      tag: '답례품',
      price: 17900,
      original: 22400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-333-back-neck-earmuffs.jpg',
      short: '머리 뒤로 걸어 쓰는 헤어밴드형 귀마개 — 모자와 함께 써도 편한 방한용.',
      points: [
        '뒷목형(헤어밴드형) 보온 귀마개',
        '블랙 · 그레이 · 아이보리 3컬러 / M · L 사이즈 선택',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['귀마개', '방한귀마개', '귀도리', '헤어밴드', '이어머프', '겨울', '방한', '답례품', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['블랙', '그레이', '아이보리'] },
        { label: '사이즈', values: ['M', 'L'] }
      ]
    },
    {
      num: 334,
      id: 'knit-headband-earwarmer',
      name: '기모 니트 헤어밴드 귀마개 (4컬러)',
      category: '겨울의류·방한',
      tag: '답례품',
      price: 19900,
      original: 24900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-334-knit-headband-earwarmer.jpg',
      short: '니트 헤어밴드에 기모 안감을 더한 귀도리 — 머리띠처럼 쓰는 방한 워머.',
      points: [
        '기모 안감 니트 헤어밴드형 귀마개 (이어 워머)',
        '핑크 · 베이지 · 그레이 · 블랙 4컬러 / FREE 사이즈',
        '과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['귀마개', '헤어밴드', '니트워머', '귀도리', '이어머프', '방한', '겨울', '답례품', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['핑크', '베이지', '그레이', '블랙'] },
        { label: '사이즈', values: ['FREE'] }
      ]
    },
    {
      num: 335,
      id: 'fleece-earmuffs-4color',
      name: '남녀공용 플리스 보온 귀마개 (4컬러)',
      category: '겨울의류·방한',
      price: 20900,
      original: 26100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-335-fleece-earmuffs-4color.jpg',
      short: '플리스 원단의 남녀공용 방한 귀마개 — 야외 활동·출퇴근용.',
      points: [
        '플리스 보온 귀마개 (남녀공용)',
        '블루 · 블랙 · 그레이 · 브라운 4컬러 중 선택',
        '중국 생산 · 과세 상품 · 예상 배송 2일',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['귀마개', '방한귀마개', '귀도리', '플리스', '이어머프', '겨울', '방한', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['블루', '블랙', '그레이', '브라운'] }
      ]
    },
    {
      num: 336,
      id: 'neckwarmer-beanie-set-2p',
      name: '1+1 남성 니트 넥워머·귀달이 털모자 세트',
      category: '겨울의류·방한',
      price: 17900,
      original: 22400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-336-neckwarmer-beanie-set-2p.jpg',
      short: '목·귀까지 감싸는 융털 안감 넥워머와 귀달이 털모자 2개 세트.',
      points: [
        '넥워머 + 귀달이 털모자 1+1 세트 (2개 구성)',
        '안쪽 부드러운 융털 안감 · 남성용 · 블랙 2개',
        '중국 생산 · 과세 상품 · 패션잡화(모자)',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['넥워머', '털모자', '비니', '귀달이모자', '목도리', '방한', '겨울', '남성', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['블랙 2개 (1+1)'] }
      ]
    },
    {
      num: 337,
      id: 'padded-scarf-plain',
      name: '베이직 패딩 목도리 (무지)',
      category: '겨울의류·방한',
      tag: '답례품',
      price: 12900,
      original: 16100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-337-padded-scarf-plain.jpg',
      short: '가볍고 푹신한 무지 패딩 목도리 — 겨울 외투와 두루 어울리는 데일리 머플러.',
      points: [
        '푹신한 패딩 소재 무지(베이직) 목도리',
        '겨울 방한·데일리 머플러 · 남녀 겸용',
        '중국 생산 · 과세 상품 · 패션잡화(모자/액세서리)',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['목도리', '머플러', '패딩목도리', '무지목도리', '방한', '겨울', '답례품', '겨울의류·방한'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 338,
      id: 'kiming-soft-knit-muffler',
      name: '키밍 부드러운 니트 머플러 (커플 목도리)',
      category: '겨울의류·방한',
      tag: '답례품',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-338-kiming-soft-knit-muffler.jpg',
      short: '부드러운 니트 원단의 커플 머플러 — 선물용으로 좋은 데일리 목도리.',
      points: [
        '부드러운 니트 머플러 (커플·선물용)',
        '겨울 방한·데일리 니트 목도리',
        '중국 생산 · 과세 상품 · 인증대상아님',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['목도리', '머플러', '니트머플러', '커플목도리', '방한', '겨울', '답례품', '겨울의류·방한'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 339,
      id: 'padded-check-scarf',
      name: '패딩 체크 목도리 (카키·블랙·그레이·네이비)',
      category: '겨울의류·방한',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-339-padded-check-scarf.jpg',
      short: '가볍고 따뜻한 패딩 체크 목도리 — 4컬러, 남녀공용 ONE 사이즈.',
      points: [
        '패딩 소재 체크 패턴 목도리 (도톰목도리)',
        '카키 · 블랙 · 그레이 · 네이비 4컬러 / ONE 사이즈',
        '중국 생산 · 과세 상품 · 의류',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['목도리', '머플러', '패딩목도리', '체크목도리', '방한', '겨울', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['카키', '블랙', '그레이', '네이비'] },
        { label: '사이즈', values: ['ONE'] }
      ]
    },
    {
      num: 340,
      id: 'soft-fur-mini-scarf',
      name: '보들보들 귀요미 퍼 목도리 (단품)',
      category: '겨울의류·방한',
      tag: '답례품',
      price: 8900,
      original: 11100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-340-soft-fur-mini-scarf.jpg',
      short: '보들보들한 퍼 소재의 미니 목도리 — 작은 얼굴·아이·선물용으로 좋은 겨울 소품.',
      points: [
        '보들보들 귀요미 목도리 단품 (퍼 소재)',
        '작은 크기의 미니 머플러 · 겨울 방한·선물용',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['목도리', '머플러', '퍼목도리', '미니목도리', '귀여운', '방한', '겨울', '답례품', '겨울의류·방한'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 341,
      id: 'womens-plain-knit-scarf',
      name: '여성 무지 니트 목도리 (4컬러)',
      category: '겨울의류·방한',
      tag: '답례품',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-341-womens-plain-knit-scarf.jpg',
      short: '한 끗 차이로 분위기를 주는 무지 니트 목도리 — 블랙·그레이·브라운·베이지.',
      points: [
        '여성용 무지 니트 기본 목도리 (니트 머플러)',
        '블랙 · 그레이 · 브라운 · 베이지 4컬러 중 선택',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['목도리', '머플러', '니트목도리', '여성목도리', '방한', '겨울', '답례품', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['블랙', '그레이', '브라운', '베이지'] }
      ]
    },
    {
      num: 342,
      id: 'bunny-plush-scarf',
      name: '따솜이 토끼 퍼 목도리 (2컬러)',
      category: '겨울의류·방한',
      tag: '답례품',
      price: 5900,
      original: 7400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-342-bunny-plush-scarf.jpg',
      short: '토끼 얼굴 장식이 달린 보들보들 퍼 목도리 — 아이·선물용 미니 머플러.',
      points: [
        '토끼 장식 퍼 목도리 (미니 사이즈)',
        '2가지 색상 중 선택 · 겨울 방한·선물용',
        '과세 상품 · 우수공급사',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['목도리', '머플러', '퍼목도리', '토끼', '미니목도리', '방한', '겨울', '답례품', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['핑크', '아이보리'] }
      ]
    },
    {
      num: 343,
      id: 'wood-tea-cup-set',
      name: '나무 찻잔 세트 (우드 다기·나무컵)',
      category: '주방·식기류',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-343-wood-tea-cup-set.jpg',
      short: '은은한 나무결 그대로의 우드 찻잔 세트 — 차·커피 홈카페·집들이 선물.',
      points: [
        '원목(우드) 찻잔 세트 · 나무컵 다기 구성',
        '차·커피·음료 홈카페용 · 집들이·개업 선물로 좋은 소품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['나무찻잔', '우드다기', '다기세트', '찻잔세트', '나무컵', '홈카페', '집들이', '개업선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['우드 찻잔 세트'] }
      ]
    },
    {
      num: 344,
      id: 'one-touch-vacuum-tumbler-680',
      name: '원터치 스텐 보온병 680ml (손잡이형)',
      category: '개업·방문선물',
      price: 22900,
      original: 28600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-344-one-touch-vacuum-tumbler-680.jpg',
      short: '원터치 뚜껑에 손잡이가 달린 680ml 스텐304 보온·보냉병.',
      points: [
        '스텐304 680ml 원터치 보온·보냉 텀블러 (손잡이 일체형)',
        '몸체 304 스테인리스 / 뚜껑·손잡이 PP·ABS',
        '수입식품안전관리특별법 수입신고 필한 수입 기구·용기 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['텀블러', '보온병', '보냉병', '스텐텀블러', '680ml', '손잡이텀블러', '원터치', '개업선물', '집들이', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['680ml 1P'] }
      ]
    },
    {
      num: 345,
      id: 'filter-tumbler-commuter',
      name: '필터 텀블러 (차 거름망 스테인리스)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 19900,
      original: 24900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-345-filter-tumbler-commuter.jpg',
      short: '차 거름망이 들어 있어 잎차·허브차를 그대로 우려 마시는 사무실용 텀블러.',
      points: [
        '거름망(필터) 내장 스테인리스 보온 텀블러',
        '사무실·차량·휴대용 · 보온·보냉 선물용',
        '중국 생산 · 과세 상품 · 주방용품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['텀블러', '필터텀블러', '티텀블러', '차거름망', '스텐텀블러', '보온', '개업선물', '답례품', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['필터 텀블러 1P'] }
      ]
    },
    {
      num: 346,
      id: 'led-temp-tumbler',
      name: 'LED 온도표시 원터치 텀블러 (블랙·아이보리)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-346-led-temp-tumbler.jpg',
      short: '뚜껑 윗면에 음료 온도를 표시해 주는 원터치 차망 텀블러.',
      points: [
        'LED 온도표시 뚜껑 + 원터치 여닫이 + 차 거름망',
        '블랙 · 아이보리 2컬러 중 선택',
        '과세 상품 · 예상 배송 1~3일',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['텀블러', '온도계텀블러', 'LED텀블러', '원터치텀블러', '차망', '보온', '개업선물', '답례품', '개업·방문선물'],
      optionGroups: [
        { label: '색상', values: ['블랙', '아이보리'] }
      ]
    },
    {
      num: 347,
      id: 'large-1l-steel-tumbler',
      name: '1L 대용량 스텐 304 손잡이 텀블러',
      category: '개업·방문선물',
      tag: '답례품',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-347-large-1l-steel-tumbler.jpg',
      short: '하루 물 마시기 좋은 1L 대용량, 손잡이 일체형 스텐304 텀블러.',
      points: [
        '1L 대용량 스텐 304 일체형 손잡이 텀블러',
        '사무실·차량·외출용 보온·보냉 물통',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['텀블러', '대용량텀블러', '1L텀블러', '스텐304', '손잡이텀블러', '보온병', '개업선물', '답례품', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['1L 1P'] }
      ]
    },
    {
      num: 348,
      id: 'steel-handle-tumbler-b',
      name: '스테인리스 손잡이 보온 텀블러 (B형)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-348-steel-handle-tumbler-b.jpg',
      short: '손에 쏙 잡히는 손잡이와 넉넉한 용량의 사무실용 스텐 보온 텀블러.',
      points: [
        '스테인리스 보온 텀블러 손잡이형 (B형)',
        '사무실·집에서 쓰기 좋은 대용량 보온·보냉 텀블러',
        '중국 OEM 생산 · 과세 상품 · 주방용품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['텀블러', '스텐텀블러', '손잡이텀블러', '보온텀블러', '사무실', '대용량', '개업선물', '답례품', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['손잡이 텀블러 1P'] }
      ]
    },
    {
      num: 349,
      id: 'large-handle-tumbler-camping',
      name: '대용량 손잡이 보온 텀블러 (캠핑·차량용)',
      category: '개업·방문선물',
      price: 24900,
      original: 31100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-349-large-handle-tumbler-camping.jpg',
      short: '캠핑·차량·사무실 어디서나 쓰는 대용량 손잡이 스텐 보온 텀블러.',
      points: [
        '대용량 스텐 보온 텀블러 손잡이형',
        '캠핑·차량·사무실 겸용 보온·보냉 물통',
        '중국 생산 · 과세 상품 · 주방용품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['텀블러', '대용량텀블러', '손잡이텀블러', '캠핑텀블러', '보온텀블러', '차량용', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['대용량 1P'] }
      ]
    },
    {
      num: 350,
      id: 'daily-steel-tumbler-handle',
      name: '데일리 스텐 대용량 손잡이 텀블러',
      category: '개업·방문선물',
      tag: '답례품',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-350-daily-steel-tumbler-handle.jpg',
      short: '미끄럼 방지 손잡이가 달린 데일리 스텐 텀블러 — 회사 기념품·선물로도 좋아요.',
      points: [
        '스테인리스 데일리 텀블러 (손잡이·대용량)',
        '사무실·회사 기념품·일상용 보온·보냉',
        '중국 OEM 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['텀블러', '스텐텀블러', '대용량텀블러', '손잡이텀블러', '사무실', '기념품', '개업선물', '답례품', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 351,
      id: 'large-vacuum-tumbler-c',
      name: '대용량 스텐 보온·보냉 텀블러 (사무실·캠핑)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-351-large-vacuum-tumbler-c.jpg',
      short: '가볍게 들고 다니는 대용량 스텐 보온·보냉 텀블러 — 사무실·캠핑용.',
      points: [
        '대용량 스텐 보온·보냉 텀블러 (C형)',
        '사무실·직장인·캠핑용 물통',
        '중국 OEM 생산 · 과세 상품 · 주방용품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['텀블러', '보온텀블러', '보냉텀블러', '대용량텀블러', '캠핑', '사무실', '개업선물', '답례품', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 352,
      id: 'handle-tumbler-daily',
      name: '핸들 텀블러 (사무실·등산 보온보냉)',
      category: '개업·방문선물',
      price: 20900,
      original: 26100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-352-handle-tumbler-daily.jpg',
      short: '손잡이를 잡고 편하게 옮기는 이중 구조 스텐 보온·보냉 텀블러.',
      points: [
        '핸들(손잡이) 일체형 스테인리스 이중 보온·보냉 텀블러',
        '사무실·등산·차량용 선물 포인트',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['텀블러', '핸들텀블러', '보온병', '보냉', '스테인리스', '등산', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 353,
      id: 'honeycomb-steel-tumbler-silver-510',
      name: '허니벌집 스텐 이중진공 텀블러 실버 510ml',
      category: '개업·방문선물',
      price: 22900,
      original: 28600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-353-honeycomb-steel-tumbler-silver-510.jpg',
      short: '벌집(허니콤) 패턴의 스텐 이중진공 보온·보냉 텀블러 실버 510ml.',
      points: [
        '허니벌집 패턴 스텐 이중진공 보온·보냉 텀블러',
        '실버 510ml · 선물용·사무실용',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['텀블러', '스텐텀블러', '허니콤', '벌집', '이중진공', '보온', '510ml', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '색상', values: ['실버'] },
        { label: '용량', values: ['510ml'] }
      ]
    },
    {
      num: 354,
      id: 'steel-tumbler-commute',
      name: '스텐 진공 보온·보냉 텀블러 (출퇴근·사무실)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 16900,
      original: 21100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-354-steel-tumbler-commute.jpg',
      short: '출퇴근·사무실 책상에 두기 좋은 손잡이형 진공 스텐 텀블러.',
      points: [
        '진공 스테인리스 보온·보냉 텀블러 (손잡이형)',
        '사무실·출퇴근·대용량 물통',
        '중국 OEM 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['텀블러', '스텐텀블러', '진공텀블러', '보온', '출퇴근', '사무실', '개업선물', '답례품', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 355,
      id: 'modern-tissue-storage-box',
      name: '티슈 보관함 모던 데스크 케이스 (원목 뚜껑)',
      category: '생활·휴지·세제',
      tag: '답례품',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-355-modern-tissue-storage-box.jpg',
      short: '원목 뚜껑을 얹은 모던 티슈 보관함 — 거실·침실·책상 위 화장지 케이스.',
      points: [
        '뚜껑이 있는 모던 티슈 보관함 (화장지 케이스)',
        '책상·테이블·침실·욕실 수납용 · 원목 뚜껑 마감',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['티슈케이스', '티슈보관함', '휴지케이스', '화장지케이스', '원목뚜껑', '데스크', '인테리어', '답례품', '생활·휴지·세제'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 356,
      id: 'graduation-stationery-set-8',
      name: '8종 중·고등학생 졸업·입학 문구 선물세트',
      category: '개업·방문선물',
      price: 20900,
      original: 26100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-356-graduation-stationery-set-8.jpg',
      short: '노트·필기구 등 8종을 한 세트로 묶은 졸업·입학·학원 단체 선물용 문구세트.',
      points: [
        '8종 구성 중·고등학생 졸업·입학 선물 문구세트 (국내산)',
        '학교·학원·단체 선물용 · 리뷰 190건 평점 5.0',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['문구세트', '졸업선물', '입학선물', '학용품세트', '단체선물', '선물세트', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['8종 세트'] }
      ]
    },
    {
      num: 357,
      id: 'vintage-all-in-one-stationery',
      name: '빈티지 올인원 문구세트 (사무·중학생)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-357-vintage-all-in-one-stationery.jpg',
      short: '노트와 필기구를 빈티지 감성으로 묶은 올인원 문구세트 — 사무실·학생 선물용.',
      points: [
        '빈티지 디자인 올인원 문구세트 (종합 문구·사무용)',
        '노트·필기구 등을 한 번에 담은 실속 문구 선물',
        '과세 상품 · 생활용품 공급자적합성확인',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['문구세트', '빈티지', '올인원', '사무용품', '학용품세트', '선물세트', '개업선물', '답례품', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['올인원 문구세트 1세트'] }
      ]
    },
    {
      num: 358,
      id: 'office-stationery-set',
      name: '오피스 문구세트 (국내산 종합 문구)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-358-office-stationery-set.jpg',
      short: '국내산 사무용품을 한 번에 담은 오피스 문구세트 — 사무실·단체 선물용.',
      points: [
        '국내산 문구용품 오피스세트',
        '사무실·학생 종합 문구 선물세트',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['문구세트', '오피스세트', '사무용품', '문구용품', '선물세트', '단체선물', '개업선물', '답례품', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['오피스 문구세트 1세트'] }
      ]
    },
    {
      num: 359,
      id: 'all-in-one-stationery-white',
      name: '올인원 문구세트 화이트 (사무·종합)',
      category: '개업·방문선물',
      price: 22900,
      original: 28600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-359-all-in-one-stationery-white.jpg',
      short: '화이트 톤으로 통일한 올인원 문구세트 — 노트·필기구를 한 번에 담은 종합 선물.',
      points: [
        '화이트 컬러 올인원 문구세트 (사무·종합 문구)',
        '노트·필기구·소품을 한 세트로 담은 선물용 구성',
        '과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['문구세트', '올인원', '화이트', '사무문구', '종합문구', '선물세트', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['올인원 문구세트 1세트'] }
      ]
    },
    {
      num: 360,
      id: 'all-in-one-writing-set',
      name: '올인원 필기구 문구세트 (단체·사무용)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-360-all-in-one-writing-set.jpg',
      short: '필기구 중심으로 구성한 올인원 문구세트 — 학원·회사 단체 선물용.',
      points: [
        '올인원 필기구 문구세트 (종합·사무·중학생)',
        '학원·학교·회사 단체 선물로 나눠 주기 좋은 구성',
        '과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['문구세트', '필기구세트', '올인원', '문구', '단체선물', '사무용품', '개업선물', '답례품', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['올인원 필기구세트 1세트'] }
      ]
    },
    {
      num: 361,
      id: '3-tier-cosmetic-organizer',
      name: '3단 화장품 정리함 (화장대 수납함)',
      category: '수납·리빙박스',
      price: 25900,
      original: 32400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-361-3-tier-cosmetic-organizer.jpg',
      short: '화장대 위 스킨케어·립스틱·팔레트를 층별로 정리하는 3단 화장품 정리함.',
      points: [
        '3단 구조로 스킨케어·립스틱·팔레트를 층별 수납',
        '화장대·책상 위 공간을 깔끔하게 정리',
        '평점 5.0 (리뷰 4건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화장품정리함', '화장대정리함', '3단정리함', '메이크업정리함', '수납함', '정리함', '집들이', '개업선물', '수납·리빙박스'],
      optionGroups: [
        { label: '색상', values: ['화이트·베이지'] }
      ]
    },
    {
      num: 362,
      id: 'cosmetic-mirror-drawer-organizer',
      name: '화장대 거울 서랍장 정리대 (미러 포함)',
      category: '수납·리빙박스',
      price: 25900,
      original: 32400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-362-cosmetic-mirror-drawer-organizer.jpg',
      short: '거울과 서랍을 한 몸에 담은 화장대 정리대 — 스킨케어·악세서리를 한곳에 수납.',
      points: [
        '거울 + 서랍형 수납이 결합된 화장대 정리대',
        '스킨케어·악세서리·화장품을 한 곳에 정리',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화장대정리대', '거울정리대', '서랍정리함', '화장품정리함', '화장대수납', '집들이', '개업선물', '수납·리빙박스'],
      optionGroups: [
        { label: '구성', values: ['화이트 (거울+서랍)'] }
      ]
    },
    {
      num: 363,
      id: 'lipstick-cosmetics-holder',
      name: '립스틱·화장품 정리대 (투명 아크릴)',
      category: '수납·리빙박스',
      price: 23900,
      original: 29900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-363-lipstick-cosmetics-holder.jpg',
      short: '립스틱·립글로스·스킨케어를 세워 꽂아 쓰는 투명 아크릴 정리대.',
      points: [
        '립스틱·립글로스·스킨케어를 세워 보관',
        '투명 아크릴 소재로 한눈에 보이는 수납',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['립스틱정리함', '화장품정리함', '화장대정리함', '아크릴정리대', '화장품보관함', '집들이', '수납·리빙박스'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 364,
      id: 'bright-acrylic-cosmetic-organizer',
      name: '브라이트 아크릴 화장품 정리함',
      category: '수납·리빙박스',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-364-bright-acrylic-cosmetic-organizer.jpg',
      short: '브러시·립스틱·매니큐어를 칸별로 나눠 담는 투명 화장품 정리함.',
      points: [
        '칸이 나뉘어 브러시·립스틱·매니큐어를 분리 수납',
        '투명 아크릴로 내용물이 한눈에 들어옴',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화장품정리함', '아크릴정리함', '화장대정리함', '메이크업정리함', '수납함', '집들이', '수납·리빙박스'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 365,
      id: '360-rotating-cosmetic-organizer',
      name: '360도 회전형 화장품 정리함 (소·중·대)',
      category: '수납·리빙박스',
      price: 17900,
      original: 22400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-365-360-rotating-cosmetic-organizer.jpg',
      short: '360도 회전하는 원형 수납함 — 스킨케어·화장품을 모아 두고 돌려 쓰기 편한 정리대.',
      points: [
        '360도 회전 구조로 뒤쪽 제품까지 꺼내기 편함',
        '소·중·대 사이즈로 선택해 화장대·세면대에 배치',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화장품정리함', '회전정리함', '화장대정리함', '수납함', '정리함', '화장품보관함', '집들이', '수납·리빙박스'],
      optionGroups: [
        { label: '사이즈', values: ['소', '중', '대'] }
      ]
    },
    {
      num: 366,
      id: 'cosmetics-pouch-stand-organizer',
      name: '화장품 파우치 정리대 (립스틱 보관함)',
      category: '수납·리빙박스',
      price: 29900,
      original: 37400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-366-cosmetics-pouch-stand-organizer.jpg',
      short: '화장품과 파우치를 함께 꽂아 두는 서랍형 화장대 정리대.',
      points: [
        '립스틱·파우치를 함께 정리하는 화장대 수납장',
        '서랍형 구조로 작은 소품까지 분리 보관',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화장품정리함', '립스틱정리함', '화장대정리대', '화장품보관함', '수납장', '집들이', '수납·리빙박스'],
      optionGroups: [
        { label: '구성', values: ['화이트 (단일)'] }
      ]
    },
    {
      num: 367,
      id: 'acrylic-cosmetic-organizer-sf2131',
      name: '아크릴 화장품 정리대 SF-2131',
      category: '수납·리빙박스',
      price: 18900,
      original: 23600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-367-acrylic-cosmetic-organizer-sf2131.jpg',
      short: '서랍 2단이 있는 투명 아크릴 화장품 정리대 — 화장대 위 수납용.',
      points: [
        '서랍형 2단으로 립스틱·스킨케어를 분리 보관',
        '투명 아크릴이라 내용물이 보여 찾기 쉬움',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화장품정리대', '화장품정리함', '아크릴정리함', '화장대수납', '메이크업정리함', '집들이', '수납·리빙박스'],
      optionGroups: [
        { label: '구성', values: ['SF-2131 (2단 서랍)'] }
      ]
    },
    {
      num: 368,
      id: 'acrylic-cosmetic-organizer-sf1303',
      name: '아크릴 화장품 정리대 SF-1303 (서랍형)',
      category: '수납·리빙박스',
      price: 23900,
      original: 29900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-368-acrylic-cosmetic-organizer-sf1303.jpg',
      short: '화장품·스킨케어를 넉넉히 담는 아크릴 서랍형 정리대 — 리뷰 18건 평점 5.0.',
      points: [
        '넉넉한 수납으로 스킨케어·화장품을 한곳에 정리',
        '서랍형 구조로 먼지 걱정 없이 보관',
        '평점 5.0 (리뷰 18건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화장품정리대', '화장품정리함', '아크릴정리함', '서랍정리함', '화장대수납', '메이크업정리함', '집들이', '수납·리빙박스'],
      optionGroups: [
        { label: '구성', values: ['SF-1303 (서랍형)'] }
      ]
    },
    {
      num: 369,
      id: 'acrylic-cosmetic-stand',
      name: '투명 아크릴 화장품 거치대 정리함',
      category: '수납·리빙박스',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-369-acrylic-cosmetic-stand.jpg',
      short: '립스틱·매니큐어를 세워 꽂는 투명 아크릴 거치대 — 화장대·책상 정리용.',
      points: [
        '립스틱·매니큐어·스킨케어를 세워 보관',
        '투명 아크릴로 어디에 놓아도 깔끔한 인테리어',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화장품거치대', '화장품정리함', '아크릴정리대', '화장대정리함', '수납함', '집들이', '수납·리빙박스'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 370,
      id: 'multi-storage-basket-handle',
      name: '다용도 손잡이 수납 정리함 (국내산)',
      category: '수납·리빙박스',
      price: 22900,
      original: 28600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-370-multi-storage-basket-handle.jpg',
      short: '손잡이가 달린 국내산 다용도 수납함 — 욕실·옷장·소지품 정리용.',
      points: [
        '손잡이가 있어 들고 옮기기 편한 이동식 수납함',
        '욕실·옷장·서랍 소지품을 한곳에 정리',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수납함', '정리함', '다용도수납함', '욕실정리', '옷장정리', '손잡이수납함', '집들이', '수납·리빙박스'],
      optionGroups: [
        { label: '색상', values: ['화이트'] }
      ]
    },
    {
      num: 371,
      id: 'fabric-wardrobe-storage-box',
      name: '패브릭 옷장 수납 정리함 (대형)',
      category: '수납·리빙박스',
      price: 19900,
      original: 24900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-371-fabric-wardrobe-storage-box.jpg',
      short: '옷장 선반에 넣어 이불·계절 의류를 보관하는 패브릭 대형 수납함.',
      points: [
        '대형 사이즈로 이불·계절 의류를 넉넉하게 보관',
        '패브릭 바구니형으로 옷장 선반에 쏙 들어감',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['옷장정리함', '리빙박스', '수납함', '정리함', '패브릭수납', '이불보관', '대형수납함', '수납·리빙박스'],
      optionGroups: [
        { label: '구성', values: ['대형 (단일)'] }
      ]
    },
    {
      num: 372,
      id: 'plastic-basket-set-storage',
      name: '다용도 플라스틱 바스켓 정리함 (소형~대형)',
      category: '수납·리빙박스',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-372-plastic-basket-set-storage.jpg',
      short: '국내산 다용도 플라스틱 바스켓 — 선반·테이블·식료품 보관에 두루 쓰는 정리함.',
      points: [
        '타공 바스켓으로 통풍이 잘 되는 다용도 수납',
        '선반·테이블·팬트리 정리에 두루 사용',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['플라스틱정리함', '바구니', '수납함', '다용도정리함', '식료품보관', '팬트리정리', '집들이', '수납·리빙박스'],
      optionGroups: [
        { label: '사이즈', values: ['소형', '중형', '대형'] }
      ]
    },
    {
      num: 373,
      id: 'tissue-box-phone-holder-case',
      name: '티슈 수납 케이스 (스마트폰 거치형)',
      category: '수납·리빙박스',
      price: 12900,
      original: 16100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-373-tissue-box-phone-holder-case.jpg',
      short: '티슈와 리모컨·스마트폰을 함께 수납하는 거실용 티슈 케이스.',
      points: [
        '티슈·리모컨·스마트폰을 함께 수납하는 멀티 케이스',
        '거실 테이블·서랍 위에 놓기 좋은 사이즈',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['티슈케이스', '티슈수납함', '리모컨정리함', '수납케이스', '스마트폰거치대', '거실정리', '집들이', '수납·리빙박스'],
      optionGroups: [
        { label: '색상', values: ['민트', '화이트'] }
      ]
    },
    {
      num: 374,
      id: 'acrylic-cosmetic-organizer-sf1118',
      name: '아크릴 화장품 정리대 SF-1118',
      category: '수납·리빙박스',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-374-acrylic-cosmetic-organizer-sf1118.jpg',
      short: '스킨케어·화장품을 층별로 담는 투명 아크릴 정리대 — 화장대·세면대용.',
      points: [
        '스킨케어·화장품을 층별로 정리하는 아크릴 정리대',
        '투명 소재로 화장대 위가 깔끔해 보임',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화장품정리대', '화장품정리함', '아크릴정리함', '화장대정리함', '수납함', '집들이', '수납·리빙박스'],
      optionGroups: [
        { label: '구성', values: ['SF-1118 (단일)'] }
      ]
    },
    {
      num: 375,
      id: 'all-steel-cutting-board',
      name: '올스텐 도마 (항균 양면)',
      category: '주방·식기류',
      price: 24900,
      original: 31100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-375-all-steel-cutting-board.jpg',
      short: '물기 걱정 없는 올스텐 도마 — 양면 사용에 손잡이 홀이 있어 걸어 보관.',
      points: [
        '통스텐 소재로 냄새·물기 배임 걱정이 적음',
        '양면으로 쓰고 손잡이 홀에 걸어 보관',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['도마', '스텐도마', '올스텐도마', '항균도마', '주방용품', '위생도마', '집들이', '신혼', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 376,
      id: 'stainless-cutting-board-large',
      name: '항균 스텐 도마 대형 (논슬립 양면)',
      category: '주방·식기류',
      price: 20900,
      original: 26100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-376-stainless-cutting-board-large.jpg',
      short: '미끄럼 방지 처리된 대형 스텐 도마 — 고기·생선·채소 커팅용.',
      points: [
        '대형 사이즈로 고기·생선·채소를 넉넉하게 커팅',
        '논슬립 처리로 도마가 밀리지 않음',
        '양면 사용 · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['도마', '스텐도마', '대형도마', '항균도마', '논슬립도마', '주방용품', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['대형 (단일)'] }
      ]
    },
    {
      num: 377,
      id: 'plastic-cutting-board-3p',
      name: '위생 도마 3p 세트 (실리콘 인덱스)',
      category: '주방·식기류',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-377-plastic-cutting-board-3p.jpg',
      short: '용도별로 나눠 쓰는 3장 세트 도마 — 실리콘 인덱스로 구분해 사용.',
      points: [
        '3장 세트로 채소·고기·과일을 구분해 사용',
        '실리콘 인덱스가 있어 용도별 구분이 쉬움',
        '가볍고 세척이 간편한 플라스틱 소재',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['도마', '도마세트', '플라스틱도마', '위생도마', '캠핑도마', '주방용품', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['3p 세트 (블루·레드·그린)'] }
      ]
    },
    {
      num: 378,
      id: 'stainless-cutting-board-double',
      name: '스테인리스 도마 양면 대형',
      category: '주방·식기류',
      price: 17900,
      original: 22400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-378-stainless-cutting-board-double.jpg',
      short: '양면으로 쓰는 스테인리스 대형 도마 — 손잡이 홀과 논슬립 패드 포함.',
      points: [
        '양면 스테인리스로 위생적으로 사용',
        '대형 사이즈에 손잡이 홀·논슬립 패드 포함',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['도마', '스텐도마', '스테인리스도마', '대형도마', '양면도마', '주방용품', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['대형 (단일)'] }
      ]
    },
    {
      num: 379,
      id: 'mini-round-teak-board',
      name: '미니 라운드 티크 원목 도마',
      category: '주방·식기류',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-379-mini-round-teak-board.jpg',
      short: '과일·치즈·빵을 올려 두기 좋은 미니 라운드 티크 원목 도마.',
      points: [
        '티크 원목으로 만든 미니 라운드 도마',
        '과일·치즈·빵 플레이팅에 좋은 크기',
        '인도네시아산 · 무료배송 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['도마', '원목도마', '티크도마', '플레이팅', '과일도마', '미니도마', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['미니 라운드 (단일)'] }
      ]
    },
    {
      num: 380,
      id: 'teardrop-teak-board',
      name: '물방울형 티크 원목 도마',
      category: '주방·식기류',
      price: 22900,
      original: 28600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-380-teardrop-teak-board.jpg',
      short: '손잡이가 있는 물방울형 티크 원목 도마 — 플레이팅·커팅 겸용.',
      points: [
        '물방울 모양 손잡이로 들기 편한 티크 원목 도마',
        '과일·빵·치즈 플레이팅과 커팅에 두루 사용',
        '인도네시아산 · 무료배송 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['도마', '원목도마', '티크도마', '플레이팅도마', '물방울도마', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['물방울형 (단일)'] }
      ]
    },
    {
      num: 381,
      id: 'round-teak-board-a',
      name: '라운드형 티크 원목 도마 A타입',
      category: '주방·식기류',
      price: 23900,
      original: 29900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-381-round-teak-board-a.jpg',
      short: '둥근 실루엣의 티크 원목 도마 A타입 — 상차림·플레이팅 겸용.',
      points: [
        '라운드 티크 원목 도마 A타입',
        '상차림·플레이팅과 커팅에 두루 쓰기 좋음',
        '인도네시아산 · 무료배송 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['도마', '원목도마', '티크도마', '라운드도마', '플레이팅도마', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['A타입 (단일)'] }
      ]
    },
    {
      num: 382,
      id: 'round-teak-board-b',
      name: '라운드형 티크 원목 도마 B타입',
      category: '주방·식기류',
      price: 27900,
      original: 34900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-382-round-teak-board-b.jpg',
      short: '넉넉한 크기의 라운드형 티크 원목 도마 B타입 — 고기·생선 커팅용.',
      points: [
        '라운드 티크 원목 도마 B타입 (대형)',
        '고기·생선 커팅과 플레이팅에 좋은 넉넉한 크기',
        '인도네시아산 · 무료배송 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['도마', '원목도마', '티크도마', '라운드도마', '대형도마', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['B타입 (단일)'] }
      ]
    },
    {
      num: 383,
      id: 'wave-handle-teak-board',
      name: '손잡이 물결형 티크 원목 도마',
      category: '주방·식기류',
      price: 28900,
      original: 36100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-383-wave-handle-teak-board.jpg',
      short: '물결 모양 손잡이가 달린 티크 원목 도마 — 플레이팅 보드로도 손색없음.',
      points: [
        '물결형 손잡이가 달린 티크 원목 도마',
        '치즈·과일·스테이크 플레이팅 보드로 알맞음',
        '인도네시아산 · 무료배송 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['도마', '원목도마', '티크도마', '플레이팅보드', '스테이크도마', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['물결형 손잡이 (단일)'] }
      ]
    },
    {
      num: 384,
      id: 'silicone-cutting-board-large',
      name: '실리콘 도마 대형 (국내산)',
      category: '주방·식기류',
      price: 29900,
      original: 37400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-384-silicone-cutting-board-large.jpg',
      short: '칼집·미끄러짐이 적은 국내산 실리콘 도마 대형 — 리뷰 10건 평점 5.0.',
      points: [
        '유연한 실리콘 소재로 미끄러지지 않고 잘리지 않음',
        '대형 사이즈로 채소·고기 손질에 편리',
        '국내산 · 평점 5.0 (리뷰 10건) · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['도마', '실리콘도마', '대형도마', '주방도마', '캠핑도마', '국내산', '주방·식기류'],
      optionGroups: [
        { label: '색상', values: ['레드', '오렌지', '그린'] }
      ]
    },
    {
      num: 385,
      id: 'bamboo-handle-board',
      name: '손잡이 나무 도마 (플레이팅·대나무)',
      category: '주방·식기류',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-385-bamboo-handle-board.jpg',
      short: '손잡이가 달린 대나무 도마 — 케이크·빵 플레이팅에 좋은 디자인.',
      points: [
        '손잡이가 있는 대나무 도마',
        '케이크·빵·과일 플레이팅에 좋은 디자인',
        '평점 5.0 (리뷰 1건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['도마', '나무도마', '대나무도마', '플레이팅도마', '손잡이도마', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 386,
      id: 'tree-silicone-trivet',
      name: '실리콘 트리 냄비받침 (나무형)',
      category: '주방·식기류',
      tag: '답례품',
      price: 20900,
      original: 26100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-386-tree-silicone-trivet.jpg',
      short: '나무 모양 실리콘 냄비받침 — 식탁 위 인테리어 소품으로도 쓰이는 디자인.',
      points: [
        '나무 모양 실리콘 냄비받침 (받침대 세트)',
        '뜨거운 냄비·프라이팬을 식탁 위에 안전하게',
        '평점 5.0 (리뷰 1건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['냄비받침', '실리콘냄비받침', '주방소품', '식탁소품', '냄비받침대', '집들이', '답례품', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['트리형 (단일)'] }
      ]
    },
    {
      num: 387,
      id: 'rainbow-silicone-trivet',
      name: '레인보우 분리형 실리콘 냄비받침',
      category: '주방·식기류',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-387-rainbow-silicone-trivet.jpg',
      short: '색깔이 알록달록한 분리형 실리콘 냄비받침 — 겹쳐 쓰고 말리기 편함.',
      points: [
        '분리형 레인보우 실리콘 냄비받침',
        '겹쳐 쓰거나 낱개로 분리해 사용',
        '평점 5.0 (리뷰 1건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['냄비받침', '실리콘냄비받침', '레인보우', '주방소품', '냄비받침대', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['레인보우 1세트'] }
      ]
    },
    {
      num: 388,
      id: 'flower-trivet-pastel',
      name: '플라워 냄비받침 (파스텔 2컬러)',
      category: '주방·식기류',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-388-flower-trivet-pastel.jpg',
      short: '꽃 모양 실리콘 냄비받침 — 식탁 분위기를 살려 주는 파스텔 컬러.',
      points: [
        '꽃 모양 실리콘 냄비받침 2컬러',
        '뜨거운 냄비·라면냄비를 식탁 위에 올려도 안전',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['냄비받침', '플라워냄비받침', '실리콘냄비받침', '식탁소품', '주방소품', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '색상', values: ['핑크', '퍼플'] }
      ]
    },
    {
      num: 389,
      id: 'flower-trivet-daisy-red',
      name: '데이지 플라워 냄비받침 (레드)',
      category: '주방·식기류',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-389-flower-trivet-daisy-red.jpg',
      short: '큼직한 데이지 꽃 모양 냄비받침 — 식탁 포인트 소품.',
      points: [
        '데이지 꽃 모양 실리콘 냄비받침 (레드)',
        '냄비·프라이팬을 식탁 위에 안전하게 받침',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['냄비받침', '플라워냄비받침', '데이지', '실리콘냄비받침', '식탁소품', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['레드 (단일)'] }
      ]
    },
    {
      num: 390,
      id: 'wood-trivet-10p-cat',
      name: '우드 원목 냄비받침 10개 세트 (캣·피시)',
      category: '주방·식기류',
      tag: '답례품',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-390-wood-trivet-10p-cat.jpg',
      short: '고양이·물고기 모양 원목 냄비받침 10개 세트 — 답례품·대량주문용.',
      points: [
        '고양이·물고기 모양 원목 냄비받침 10개 세트',
        '냄비·컵 받침으로 쓰고 답례품으로 나눠 주기 좋음',
        '평점 5.0 (리뷰 1건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['냄비받침', '원목냄비받침', '우드받침', '냄비받침세트', '컵받침', '답례품', '대량주문', '개업선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['10개 세트'] }
      ]
    },
    {
      num: 391,
      id: 'wood-trivet-10p-round',
      name: '심플 우드 냄비받침 10개 세트 (원형·사각)',
      category: '주방·식기류',
      tag: '답례품',
      price: 8900,
      original: 11100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-391-wood-trivet-10p-round.jpg',
      short: '원형·사각 원목 냄비받침 10개 세트 — 실속 답례품으로 좋은 구성.',
      points: [
        '원형·사각 원목 냄비받침 10개 세트',
        '냄비·컵 받침 겸용, 답례품으로 나눠 주기 좋음',
        '평점 5.0 (리뷰 5건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['냄비받침', '원목냄비받침', '우드받침', '냄비받침세트', '컵받침', '답례품', '대량주문', '개업선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['10개 세트'] }
      ]
    },
    {
      num: 392,
      id: 'bamboo-trivet-round',
      name: '대나무 냄비받침 원형 (동심원 무늬)',
      category: '주방·식기류',
      tag: '답례품',
      price: 6900,
      original: 8600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-392-bamboo-trivet-round.jpg',
      short: '동심원 무늬 대나무 원형 냄비받침 — 가볍고 실용적인 주방 소품.',
      points: [
        '동심원 무늬 대나무 원형 냄비받침',
        '가볍고 천연 소재라 부담 없는 식탁 소품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['냄비받침', '대나무냄비받침', '원형냄비받침', '주방소품', '식탁소품', '답례품', '대량주문', '개업선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['원형 (단일)'] }
      ]
    },
    {
      num: 393,
      id: 'bamboo-trivet-square',
      name: '대나무 냄비받침 사각 (꽃무늬)',
      category: '주방·식기류',
      tag: '답례품',
      price: 6900,
      original: 8600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-393-bamboo-trivet-square.jpg',
      short: '꽃무늬가 들어간 대나무 사각 냄비받침 — 식탁 위 포인트 소품.',
      points: [
        '꽃무늬 대나무 사각 냄비받침',
        '냄비·냄비뚜껑 받침으로 쓰기 좋은 크기',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['냄비받침', '대나무냄비받침', '사각냄비받침', '주방소품', '식탁소품', '답례품', '대량주문', '개업선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['사각 (단일)'] }
      ]
    },
    {
      num: 394,
      id: 'ceramic-trivet-vintage',
      name: '세라믹 빈티지 냄비받침 (손잡이끈)',
      category: '주방·식기류',
      tag: '답례품',
      price: 5900,
      original: 7400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-394-ceramic-trivet-vintage.jpg',
      short: '전통 문양 세라믹 냄비받침 — 손잡이끈이 달린 빈티지 디자인.',
      points: [
        '전통 문양 세라믹 냄비받침 (손잡이끈 포함)',
        '냄비·주전자 받침으로, 걸어 두기 좋음',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['냄비받침', '세라믹냄비받침', '빈티지소품', '주방소품', '식탁소품', '답례품', '대량주문', '개업선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['빈티지 원형 (단일)'] }
      ]
    },
    {
      num: 395,
      id: 'lotus-silicone-trivet',
      name: '국내산 연꽃무늬 실리콘 냄비받침',
      category: '주방·식기류',
      tag: '답례품',
      price: 6900,
      original: 8600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-395-lotus-silicone-trivet.jpg',
      short: '연꽃무늬 국내산 실리콘 냄비받침 — 내열성 좋은 데일리 주방 소품.',
      points: [
        '국내산 프리미엄 실리콘 냄비받침',
        '연꽃무늬 디자인으로 식탁 위 포인트',
        '평점 5.0 (리뷰 3건) · 국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['냄비받침', '실리콘냄비받침', '연꽃무늬', '국내산', '주방소품', '답례품', '대량주문', '개업선물', '주방·식기류'],
      optionGroups: [
        { label: '구성', values: ['연꽃무늬 (단일)'] }
      ]
    },
    {
      num: 396,
      id: 'sweater-fleece-knee-blanket',
      name: '스웨터 무릎담요 (양털 블랭킷)',
      category: '겨울의류·방한',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-396-sweater-fleece-knee-blanket.jpg',
      short: '스웨터 짜임 양털 무릎담요 — 사무실·차량·캠핑에서 무릎을 덮는 담요.',
      points: [
        '스웨터 짜임 양털 소재로 보온성 좋은 무릎담요',
        '사무실·차량·캠핑에서 간편하게 덮기 좋음',
        '평점 5.0 (리뷰 1건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['무릎담요', '양털담요', '블랭킷', '사무실담요', '차량담요', '캠핑담요', '겨울', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['민트그린'] }
      ]
    },
    {
      num: 397,
      id: 'knit-knee-blanket',
      name: '부드러운 니트 무릎담요 (사무실·캠핑)',
      category: '겨울의류·방한',
      price: 25900,
      original: 32400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-397-knit-knee-blanket.jpg',
      short: '부드러운 니트 감촉의 무릎담요 — 사무실·캠핑에서 쓰기 좋은 휴대용 담요.',
      points: [
        '니트 감촉 무릎담요로 부드럽고 따뜻함',
        '사무실·캠핑·차박에서 간편하게 사용',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['무릎담요', '니트담요', '블랭킷', '사무실담요', '캠핑담요', '휴대용담요', '겨울', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['그레이·핑크·블루 등 (선택)'] }
      ]
    },
    {
      num: 398,
      id: 'luxury-check-knee-blanket',
      name: '럭셔리 체크 무릎담요',
      category: '겨울의류·방한',
      price: 19900,
      original: 24900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-398-luxury-check-knee-blanket.jpg',
      short: '체크 패턴의 도톰한 무릎담요 — 겨울철 차량·사무실용.',
      points: [
        '럭셔리 체크 패턴의 도톰한 무릎담요',
        '겨울 차량·사무실·거실에서 보온용으로 사용',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['무릎담요', '체크담요', '극세사담요', '블랭킷', '차량담요', '사무실담요', '겨울', '겨울의류·방한'],
      optionGroups: [
        { label: '구성', values: ['체크 패턴 (단일)'] }
      ]
    },
    {
      num: 399,
      id: 'flannel-knee-blanket-gift',
      name: '포근한 플란넬 무릎담요 (선물용)',
      category: '겨울의류·방한',
      price: 21900,
      original: 27400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-399-flannel-knee-blanket-gift.jpg',
      short: '리본으로 묶어 선물하기 좋은 플란넬 무릎담요 — 포근한 극세사 감촉.',
      points: [
        '리본 포장으로 선물하기 좋은 플란넬 무릎담요',
        '도톰한 극세사 소재로 보온성 좋음',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['무릎담요', '플란넬담요', '극세사담요', '선물용담요', '블랭킷', '겨울', '집들이', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['그레이'] }
      ]
    },
    {
      num: 400,
      id: 'reversible-fleece-knee-blanket',
      name: '리버서블 극세사 무릎담요 (양면)',
      category: '겨울의류·방한',
      price: 20900,
      original: 26100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-400-reversible-fleece-knee-blanket.jpg',
      short: '양면 다른 패턴으로 쓰는 리버서블 극세사 무릎담요 — 보관 리본 포함.',
      points: [
        '양면으로 뒤집어 쓰는 리버서블 극세사 무릎담요',
        '리본 묶음으로 선물·보관이 깔끔',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['무릎담요', '극세사담요', '리버서블담요', '블랭킷', '양면담요', '겨울', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['베이지·핑크·그레이·네이비 등'] }
      ]
    },
    {
      num: 401,
      id: 'flannel-blanket-shopper-set',
      name: '플란넬 무릎담요 + 쇼퍼백 세트',
      category: '겨울의류·방한',
      tag: '답례품',
      price: 16900,
      original: 21100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-401-flannel-blanket-shopper-set.jpg',
      short: '플란넬 극세사 무릎담요와 쇼퍼백을 함께 보내는 세트 상품.',
      points: [
        '플란넬 극세사 무릎담요 + 쇼퍼백 SET',
        '담요를 쇼퍼백에 담아 함께 동봉 발송',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['무릎담요', '플란넬담요', '쇼퍼백', '세트', '블랭킷', '답례품', '겨울', '겨울의류·방한'],
      optionGroups: [
        { label: '구성', values: ['담요 + 쇼퍼백 세트'] }
      ]
    },
    {
      num: 402,
      id: 'pocket-knee-blanket',
      name: '주머니 무릎담요 (휴대용)',
      category: '겨울의류·방한',
      price: 17900,
      original: 22400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-402-pocket-knee-blanket.jpg',
      short: '접어서 주머니처럼 챙기는 휴대용 무릎담요 — 고급 체크 패턴.',
      points: [
        '접어서 보관·휴대하는 주머니형 무릎담요',
        '사무실·차량·여행에서 간편하게 꺼내 덮기',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['무릎담요', '휴대용담요', '주머니담요', '블랭킷', '사무실담요', '겨울', '겨울의류·방한'],
      optionGroups: [
        { label: '구성', values: ['주머니형 (단일)'] }
      ]
    },
    {
      num: 403,
      id: 'hotpack-pocket-knee-blanket',
      name: '핫팩주머니 무릎담요 (포켓형)',
      category: '겨울의류·방한',
      price: 18900,
      original: 23600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-403-hotpack-pocket-knee-blanket.jpg',
      short: '핫팩을 넣는 주머니가 달린 무릎담요 — 겨울철 야외·차량용.',
      points: [
        '핫팩을 넣어 쓰는 포켓형 무릎담요',
        '무릎·허리를 감싸 따뜻하게 보온',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['무릎담요', '핫팩', '포켓담요', '휴대용담요', '블랭킷', '캠핑', '겨울', '겨울의류·방한'],
      optionGroups: [
        { label: '구성', values: ['포켓형 (단일)'] }
      ]
    },
    {
      num: 404,
      id: 'plain-fleece-knee-blanket',
      name: '극세사 무릎 블랭킷 (무지 100×70)',
      category: '겨울의류·방한',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-404-plain-fleece-knee-blanket.jpg',
      short: '100×70cm 무지 극세사 무릎 블랭킷 — 사무실·카페에서 쓰는 실속 담요.',
      points: [
        '100×70cm 실용 사이즈 무지 극세사 블랭킷',
        '사무실·카페·침실에서 간편하게 덮기',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['무릎담요', '극세사담요', '블랭킷', '무지담요', '사무실담요', '겨울', '겨울의류·방한'],
      optionGroups: [
        { label: '색상', values: ['그레이'] }
      ]
    },
    {
      num: 405,
      id: 'cactus-fleece-knee-blanket',
      name: '선인장 극세사 무릎담요',
      category: '겨울의류·방한',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-405-cactus-fleece-knee-blanket.jpg',
      short: '선인장 디자인의 극세사 무릎담요 — 학생·사무실용 실속 담요.',
      points: [
        '선인장 디자인 극세사 무릎담요',
        '학생·사무실·차량에서 쓰기 좋은 사이즈',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['무릎담요', '극세사담요', '선인장', '블랭킷', '학생담요', '겨울', '겨울의류·방한'],
      optionGroups: [
        { label: '구성', values: ['선인장 (단일)'] }
      ]
    },
    {
      num: 406,
      id: 'mens-fold-wallet-st1966',
      name: '남성 반지갑 접이식 카드지갑 ST1966',
      category: '의류·패션',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-406-mens-fold-wallet-st1966.jpg',
      short: '접이식 남성 반지갑 — 슬림한 카드 수납이 특징인 데일리 지갑.',
      points: [
        '접이식 2단 남성 반지갑 (ST1966)',
        '슬림하게 접혀 주머니가 두툼해지지 않음',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['지갑', '남성지갑', '반지갑', '카드지갑', '접이식지갑', '선물', '생일선물', '의류·패션'],
      optionGroups: [
        { label: '색상', values: ['블랙·브라운'] }
      ]
    },
    {
      num: 407,
      id: 'mini-coin-wallet-st330',
      name: '미니미니 반지갑·동전지갑 ST330',
      category: '의류·패션',
      price: 12900,
      original: 16100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-407-mini-coin-wallet-st330.jpg',
      short: '카드와 동전을 함께 넣는 미니 반지갑 — 파스텔 컬러의 작은 지갑.',
      points: [
        '카드·동전을 함께 넣는 미니 반지갑 (ST330)',
        '가방에 쏙 들어가는 작은 사이즈',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['지갑', '동전지갑', '반지갑', '미니지갑', '카드지갑', '여성지갑', '의류·패션'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 408,
      id: 'zip-card-wallet-st1802',
      name: '반지갑·동전지갑 파우치 ST1802',
      category: '의류·패션',
      tag: '답례품',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-408-zip-card-wallet-st1802.jpg',
      short: '지퍼로 여닫는 동전지갑 파우치 — 7천원대 실속 지갑.',
      points: [
        '지퍼형 동전지갑·카드 파우치 (ST1802)',
        '카드·동전·영수증을 한곳에 정리',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['지갑', '동전지갑', '카드지갑', '파우치', '미니지갑', '답례품', '의류·패션'],
      optionGroups: [
        { label: '색상', values: ['(랜덤 또는 선택)'] }
      ]
    },
    {
      num: 409,
      id: 'trifold-card-wallet-st1820',
      name: '3단 접이식 반지갑 ST1820',
      category: '의류·패션',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-409-trifold-card-wallet-st1820.jpg',
      short: '3단으로 펼쳐지는 카드지갑 — 카드·현금을 분리 수납하는 반지갑.',
      points: [
        '3단 접이식 카드지갑 (ST1820)',
        '펼치면 카드와 지폐가 분리되어 찾기 쉬움',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['지갑', '반지갑', '3단지갑', '카드지갑', '접이식지갑', '의류·패션'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 410,
      id: 'slim-saffiano-wallet',
      name: '남성 슬림 사피아노 반지갑',
      category: '의류·패션',
      price: 21900,
      original: 27400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-410-slim-saffiano-wallet.jpg',
      short: '사피아노 패턴의 슬림 남성 반지갑 — 직장인 선물로 좋은 가죽 지갑.',
      points: [
        '사피아노 패턴 슬림 반지갑',
        '카드·신분증·지폐를 얇게 수납',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['지갑', '남성지갑', '반지갑', '사피아노', '슬림지갑', '직장인선물', '의류·패션'],
      optionGroups: [
        { label: '색상', values: ['블랙·브라운'] }
      ]
    },
    {
      num: 411,
      id: 'zip-long-wallet-st014',
      name: '지퍼포켓 장지갑 ST014',
      category: '의류·패션',
      price: 20900,
      original: 26100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-411-zip-long-wallet-st014.jpg',
      short: '지퍼 포켓이 여러 개 달린 장지갑 — 카드·현금·휴대폰까지 수납.',
      points: [
        '지퍼 포켓 카드·동전 장지갑 (ST014)',
        '칸이 많아 카드·현금·영수증을 분리 보관',
        '평점 5.0 (리뷰 1건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['지갑', '장지갑', '지퍼지갑', '카드지갑', '동전지갑', '의류·패션'],
      optionGroups: [
        { label: '색상', values: ['블랙·카멜·핑크 등'] }
      ]
    },
    {
      num: 412,
      id: 'slim-moneyclip-wallet-st0190',
      name: '슬림 머니클립 반지갑 ST0190',
      category: '의류·패션',
      price: 12900,
      original: 16100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-412-slim-moneyclip-wallet-st0190.jpg',
      short: '자석 머니클립이 달린 슬림 반지갑 — 카드와 지폐만 가볍게.',
      points: [
        '슬림 머니클립 반지갑 (ST0190)',
        '카드와 지폐를 얇게 수납하는 미니 지갑',
        '평점 5.0 (리뷰 2건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['지갑', '머니클립', '슬림지갑', '반지갑', '카드지갑', '의류·패션'],
      optionGroups: [
        { label: '색상', values: ['블랙·브라운'] }
      ]
    },
    {
      num: 413,
      id: 'magnetic-card-case-st0189',
      name: '자석 카드 명함케이스 ST0189',
      category: '의류·패션',
      price: 12900,
      original: 16100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-413-magnetic-card-case-st0189.jpg',
      short: '자석으로 여닫는 카드·명함 케이스 — 슬림한 명함 지갑.',
      points: [
        '자석 여닫이 카드·명함케이스 (ST0189)',
        '명함·카드를 얇게 휴대하는 케이스',
        '평점 5.0 (리뷰 1건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['명함케이스', '카드지갑', '명함지갑', '자석케이스', '의류·패션'],
      optionGroups: [
        { label: '색상', values: ['블랙·브라운·그레이'] }
      ]
    },
    {
      num: 414,
      id: 'large-capacity-card-wallet-st0151',
      name: '대용량 수납 카드지갑 ST0151',
      category: '의류·패션',
      price: 16900,
      original: 21100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-414-large-capacity-card-wallet-st0151.jpg',
      short: '카드를 여러 장 꽂아 쓰는 지퍼형 카드지갑 — 가족 단위 수납용.',
      points: [
        '대용량 수납 카드지갑 (ST0151)',
        '지퍼형으로 카드를 많이 보관',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['카드지갑', '지갑', '대용량지갑', '지퍼지갑', '동전지갑', '의류·패션'],
      optionGroups: [
        { label: '색상', values: ['블랙·베이지·핑크 등'] }
      ]
    },
    {
      num: 415,
      id: 'zip-clutch-wallet',
      name: '손지갑 지퍼 장지갑 (대용량)',
      category: '의류·패션',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-415-zip-clutch-wallet.jpg',
      short: '지폐·동전·카드를 한 번에 넣는 지퍼 손지갑 — 리뷰 18건 평점 5.0.',
      points: [
        '지퍼형 대용량 손지갑 (클러치 장지갑)',
        '지폐·동전·카드를 넉넉하게 수납',
        '평점 5.0 (리뷰 18건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['지갑', '장지갑', '손지갑', '지퍼지갑', '클러치', '동전지갑', '의류·패션'],
      optionGroups: [
        { label: '색상', values: ['브라운·블랙 등'] }
      ]
    },
    {
      num: 416,
      id: 'leather-moneyclip-wallet',
      name: '소가죽 슬림 머니클립 반지갑',
      category: '의류·패션',
      price: 19900,
      original: 24900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-416-leather-moneyclip-wallet.jpg',
      short: '소가죽 소재에 금속 머니클립을 더한 슬림 반지갑 — 남성 선물용.',
      points: [
        '소가죽 슬림 머니클립 반지갑',
        '금속 클립으로 지폐를 고정하는 얇은 지갑',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['지갑', '머니클립', '소가죽지갑', '슬림지갑', '남성지갑', '선물', '의류·패션'],
      optionGroups: [
        { label: '색상', values: ['블랙'] }
      ]
    },
    {
      num: 417,
      id: 'pu-zip-long-wallet',
      name: 'PU가죽 대용량 지퍼 장지갑',
      category: '의류·패션',
      price: 22900,
      original: 28600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-417-pu-zip-long-wallet.jpg',
      short: 'PU가죽 소재의 대용량 지퍼 장지갑 — 신분증·카드·여권까지 수납.',
      points: [
        'PU가죽 대용량 지퍼 장지갑',
        '카드·신분증·지폐·동전을 한곳에 정리',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['지갑', '장지갑', '지퍼지갑', '대용량지갑', '클러치', '의류·패션'],
      optionGroups: [
        { label: '색상', values: ['블랙'] }
      ]
    },
    {
      num: 418,
      id: 'holographic-card-wallet',
      name: '긴 섹션 카드 장지갑 (홀로그램)',
      category: '의류·패션',
      price: 26900,
      original: 33600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-418-holographic-card-wallet.jpg',
      short: '홀로그램 컬러가 빛에 따라 변하는 장지갑 — 카드 수납이 넉넉한 디자인.',
      points: [
        '홀로그램 컬러 장지갑 (긴 섹션 카드 수납)',
        '빛에 따라 색이 변하는 포인트 디자인',
        '평점 5.0 (리뷰 2건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['지갑', '장지갑', '홀로그램', '카드지갑', '선물', '의류·패션'],
      optionGroups: [
        { label: '색상', values: ['홀로그램 (실버·퍼플·골드)'] }
      ]
    },
    {
      num: 419,
      id: 'cat-card-wallet',
      name: '고양이 가죽 카드지갑 (동전 수납)',
      category: '의류·패션',
      tag: '답례품',
      price: 6900,
      original: 8600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-419-cat-card-wallet.jpg',
      short: '고양이 얼굴 디자인의 가죽 카드지갑 — 동전·카드를 넣는 미니 지갑.',
      points: [
        '고양이 얼굴 디자인 가죽 카드지갑',
        '카드·동전을 넣는 미니 반지갑',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['지갑', '카드지갑', '고양이지갑', '동전지갑', '미니지갑', '답례품', '의류·패션'],
      optionGroups: [
        { label: '색상', values: ['브라운'] }
      ]
    },
    {
      num: 420,
      id: 'wall-planter-set-3',
      name: '벽걸이 화분 세트 3개입 (저수분)',
      category: '개업·방문선물',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-420-wall-planter-set-3.jpg',
      short: '벽에 걸어 두는 실내 화분 3개입 세트 — 저수 기능으로 물 주기가 편한 플랜테리어.',
      points: [
        '벽걸이형 실내 화분 3개입 세트',
        '저수 기능이 있어 물 주기 부담이 적음',
        '평점 5.0 (리뷰 3건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화분', '벽걸이화분', '플랜테리어', '인테리어소품', '개업선물', '집들이', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['3개입 세트 (화이트·블루)'] }
      ]
    },
    {
      num: 421,
      id: 'iron-plant-stand-3-4',
      name: '철제 화분 정리대 3단·4단',
      category: '개업·방문선물',
      price: 27900,
      original: 34900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-421-iron-plant-stand-3-4.jpg',
      short: '화분을 층별로 올려 두는 철제 정리대 — 베란다·거실 플랜테리어 선반.',
      points: [
        '3단·4단 철제 화분 정리대',
        '화분·다육이를 층별로 진열하는 플랜테리어 선반',
        '평점 5.0 (리뷰 3건) · 중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화분정리대', '철제선반', '플랜테리어', '정리대', '베란다정원', '개업선물', '집들이', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['3단 또는 4단'] }
      ]
    },
    {
      num: 422,
      id: 'plastic-pot-saucer-set',
      name: '플라스틱 화분 + 받침 세트',
      category: '개업·방문선물',
      price: 16900,
      original: 21100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-422-plastic-pot-saucer-set.jpg',
      short: '받침이 함께 오는 플라스틱 화분 — 실내에서 물 빠짐 걱정이 적은 화분.',
      points: [
        '화분 + 받침 세트로 구성',
        '실내에서 물 빠짐 걱정이 적은 플라스틱 화분',
        '평점 5.0 (리뷰 1건) · 중국 생산 · 무료배송 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화분', '화분받침', '플라스틱화분', '실내화분', '개업선물', '집들이', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['화분+받침 세트'] }
      ]
    },
    {
      num: 423,
      id: 'cotton-hanging-planter',
      name: '코튼 행잉 화분 (마크라메)',
      category: '개업·방문선물',
      price: 20900,
      original: 26100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-423-cotton-hanging-planter.jpg',
      short: '코튼 끈으로 만든 마크라메 행잉 화분 — 창가·베란다에 걸어 두는 플랜테리어.',
      points: [
        '수제 코튼 마크라메 행잉 화분 걸이',
        '창가·베란다에 걸어 두는 감성 플랜테리어',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['행잉화분', '마크라메', '화분걸이', '플랜테리어', '인테리어소품', '개업선물', '집들이', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['행잉 화분 1개'] }
      ]
    },
    {
      num: 424,
      id: 'resin-basket-planter',
      name: '수지 바구니 모형 화분 (인테리어)',
      category: '개업·방문선물',
      price: 25900,
      original: 32400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-424-resin-basket-planter.jpg',
      short: '곰돌이 장식이 달린 수지 바구니 화분 — 선물하기 좋은 인테리어 화분.',
      points: [
        '수지 바구니 모형 화분 (인테리어 소품)',
        '받침대 위에 올려 두기 좋은 디자인',
        '중국 생산 · 무료배송 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화분', '모형화분', '인테리어화분', '수지화분', '개업선물', '집들이', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['단일 상품'] }
      ]
    },
    {
      num: 425,
      id: 'ceramic-round-planter',
      name: '인테리어 원형 화분',
      category: '개업·방문선물',
      price: 24900,
      original: 31100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-425-ceramic-round-planter.jpg',
      short: '표정이 들어간 원형 도자기 화분 — 다육·선인장과 잘 어울리는 인테리어 화분.',
      points: [
        '인테리어 원형 화분 (도자기)',
        '다육이·선인장 키우기 좋은 실내 화분',
        '중국 생산 · 무료배송 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화분', '원형화분', '도자기화분', '다육화분', '인테리어화분', '개업선물', '집들이', '개업·방문선물'],
      optionGroups: [
        { label: '색상', values: ['화이트·베이지·브라운'] }
      ]
    },
    {
      num: 426,
      id: 'rectangular-succulent-pot',
      name: '직사각 다육이 화분 (실내·현관)',
      category: '개업·방문선물',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-426-rectangular-succulent-pot.jpg',
      short: '직사각 도자기 화분 — 현관·책상 위 다육이 키우기에 알맞은 사이즈.',
      points: [
        '직사각 도자기 화분 (다육이·허브 키우기)',
        '현관·책상·거실에 놓기 좋은 사이즈',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화분', '다육화분', '직사각화분', '현관화분', '실내화분', '개업선물', '집들이', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['직사각 (단일)'] }
      ]
    },
    {
      num: 427,
      id: 'tall-round-pot-5',
      name: '플라스틱 원형 화분 5호 (국내산)',
      category: '개업·방문선물',
      price: 16900,
      original: 21100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-427-tall-round-pot-5.jpg',
      short: '국내산 원형 플라스틱 화분 5호 — 키 큰 식물에 어울리는 슬림 화분.',
      points: [
        '국내산 플라스틱 원형 화분 5호',
        '키 큰 관엽식물에 어울리는 슬림한 길쭉한 화분',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['화분', '원형화분', '국내산', '플라스틱화분', '실내화분', '개업선물', '집들이', '개업·방문선물'],
      optionGroups: [
        { label: '구성', values: ['5호 (단일)'] }
      ]
    },
    {
      num: 428,
      id: 'royal-oranda-premium-gift-set',
      name: '궁중 오란다 프리미엄 선물세트 (전통 과자)',
      category: '식품·명절선물',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-428-royal-oranda-premium-gift-set.jpg',
      short: '겉바속촉 오란다를 고급 상자에 담은 전통 과자 선물세트 — 명절·답례 선물.',
      points: [
        '가공식품/과자류 · 제조사 해담가 · 국내산(경기 구리) · 상시 생산(제조 후 6개월)',
        '대량 주문·단체 선물에도 좋은 실속 오란다 세트',
        '설날·명절 선물, 고객 답례품으로 인기',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['오란다', '궁중오란다', '한과', '전통과자', '명절선물', '설날선물', '답례품', '식품선물세트', '식품', '식품·명절선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 429,
      id: 'royal-yakgwa-gift-set',
      name: '궁중 약과 명절 선물세트 (전통 과자)',
      category: '식품·명절선물',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-429-royal-yakgwa-gift-set.jpg',
      short: '쫀득하고 달콤한 궁중 약과를 국내산으로 담은 명절 선물세트.',
      points: [
        '가공식품/과자류 · 제조사 해담가 · 국내산(충북 옥천) · 상시 생산(제조 후 6개월)',
        '부모님·어르신 선물, 집들이·명절 답례에 좋은 약과 세트',
        '설날·명절 선물, 고객 답례품으로 인기',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['약과', '궁중약과', '한과', '전통과자', '명절선물', '설날선물', '답례품', '식품선물세트', '식품', '식품·명절선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 430,
      id: 'pumpkin-yakgwa-gift-set',
      name: '궁중 호박 약과 명절 선물세트',
      category: '식품·명절선물',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-430-pumpkin-yakgwa-gift-set.jpg',
      short: '달콤한 호박 약과를 담은 궁중 한과 선물세트 — 명절·집들이 선물.',
      points: [
        '가공식품/과자류 · 제조사 해담가 · 국내산(충북 옥천) · 상시 생산(제조 후 6개월)',
        '호박 약과의 은은한 단맛과 바삭한 식감',
        '설날·명절 선물, 어르신 선물로 좋은 한과',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['호박약과', '약과', '궁중한과', '한과', '전통과자', '명절선물', '설날선물', '답례품', '식품', '식품·명절선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 431,
      id: 'wanggung-dalgom-yakgwa-315g',
      name: '왕궁병과 달곰약과 315g (국내산)',
      category: '식품·명절선물',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-431-wanggung-dalgom-yakgwa-315g.jpg',
      short: '전통 방식 그대로 구워낸 국내산 달곰약과 315g — 무료배송.',
      points: [
        '식품 유형 과자 · 제조사 왕궁병과(경기 포천) · 국내산 · 수시 제조(별도 기일까지)',
        '315g 넉넉한 용량의 전통 약과',
        '무료배송 상품',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['달곰약과', '왕궁병과', '약과', '한과', '전통과자', '명절선물', '설날선물', '답례품', '식품', '식품·명절선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 432,
      id: 'royal-bangul-yugwa-mini-set',
      name: '궁중한과 방울유과 한입 선물세트',
      category: '식품·명절선물',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-432-royal-bangul-yugwa-mini-set.jpg',
      short: '한입 크기 방울유과를 담은 실속 한과 선물세트 — 7천원대 답례품.',
      points: [
        '가공식품 · 국내산(경기 구리) · 제조사 해담가',
        '7,900원 실속 가격의 전통 유과 선물',
        '명절·집들이 답례품으로 부담 없는 한과',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['방울유과', '유과', '한과', '궁중한과', '전통과자', '명절선물', '설날선물', '답례품', '7천원대', '식품', '식품·명절선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 433,
      id: 'royal-bangul-yugwa-gift-set',
      name: '궁중한과 방울유과 명절 선물세트',
      category: '식품·명절선물',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-433-royal-bangul-yugwa-gift-set.jpg',
      short: '국내산 방울유과를 정성껏 담은 명절 선물세트.',
      points: [
        '가공식품 · 국내산(대전 대덕구)',
        '쌀과 찹쌀로 만든 바삭한 방울유과',
        '명절·어버이날 선물로 좋은 한과 세트',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['방울유과', '유과', '한과', '궁중한과', '명절선물', '설날선물', '답례품', '식품', '식품·명절선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 434,
      id: 'royal-chapsal-yugwa-300g-set',
      name: '국내산 궁중한과 300g 찹쌀 유과 선물세트',
      category: '식품·명절선물',
      price: 16500,
      original: 20600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-434-royal-chapsal-yugwa-300g-set.jpg',
      short: '국내산 찹쌀 유과 300g을 선물 상자에 담은 궁중한과 세트.',
      points: [
        '가공식품 · 국내산(경기 평택) · 제조사 미담푸드 · 용량 찹쌀유과 300g',
        '넉넉한 300g 용량의 찹쌀 유과 선물세트',
        '명절·설 선물, 단체 선물로 좋은 한과',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['찹쌀유과', '궁중한과', '유과', '한과', '300g', '명절선물', '설날선물', '답례품', '식품', '식품·명절선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 435,
      id: 'royal-mini-sonyakgwa-set',
      name: '궁중한과 미니 손약과 선물세트',
      category: '식품·명절선물',
      price: 16500,
      original: 20600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-435-royal-mini-sonyakgwa-set.jpg',
      short: '한입에 쏙 들어가는 미니 손약과를 담은 궁중한과 선물세트.',
      points: [
        '가공식품/과자류 · 제조사 해담가 · 국내산(경기 구리) · 상시 생산(제조 후 6개월)',
        '아이부터 어르신까지 먹기 좋은 미니 약과',
        '명절·집들이 선물로 좋은 한과 세트',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['손약과', '미니약과', '궁중한과', '한과', '전통과자', '명절선물', '설날선물', '답례품', '식품', '식품·명절선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 436,
      id: 'royal-yugwa-300g-gift-set',
      name: '궁중한과 300g 유과 선물세트',
      category: '식품·명절선물',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-436-royal-yugwa-300g-gift-set.jpg',
      short: '국내산 찹쌀 유과 300g을 명절 선물세트로 담았습니다.',
      points: [
        '가공식품 · 국내산(경기 평택) · 용량 찹쌀유과 300g',
        '넉넉한 300g 유과로 온 가족 명절 간식',
        '명절·단체 선물용 한과 세트',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['유과', '궁중한과', '한과', '300g', '명절선물', '설날선물', '답례품', '단체선물', '식품', '식품·명절선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 437,
      id: 'traditional-hangwa-280g-set',
      name: '전통 한과 선물세트 280g',
      category: '식품·명절선물',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-437-traditional-hangwa-280g-set.jpg',
      short: '다양한 전통 한과를 280g 선물 상자에 담은 실속 한과 세트.',
      points: [
        '가공식품 · 제조사 민호에프앤비 · 상시 제조 품목',
        '유과·약과 등 모둠 한과 280g 구성',
        '명절·집들이 답례품으로 좋은 한과',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['한과', '전통한과', '한과선물세트', '280g', '명절선물', '설날선물', '답례품', '식품', '식품·명절선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 438,
      id: 'hojeongga-mini-yakgwa-180g',
      name: '호정가 미니약과 180g (명절 선물)',
      category: '식품·명절선물',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-438-hojeongga-mini-yakgwa-180g.jpg',
      short: '한입 미니약과 180g을 낱개 포장한 호정가 명절·단체 선물.',
      points: [
        '가공식품 · 제조사 호정가 · 180g',
        '한입 크기라 부담 없이 나눠 먹는 미니약과',
        '명절·단체 답례품으로 좋은 실속 과자',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['미니약과', '호정가', '약과', '한과', '전통과자', '명절선물', '설날선물', '답례품', '7천원대', '식품', '식품·명절선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 439,
      id: 'hojeongga-chapsal-yakgwa-5pack',
      name: '호정가 찹쌀약과 도시락 5입 180g',
      category: '식품·명절선물',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-439-hojeongga-chapsal-yakgwa-5pack.jpg',
      short: '찹쌀약과를 5입 도시락 포장에 담은 간편한 전통 간식.',
      points: [
        '가공식품 · 제조사 호정가 · 5입 180g',
        '개별 포장이라 이동·간식·답례로 간편',
        '명절·현장·단체 간식으로 좋은 약과',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['찹쌀약과', '약과도시락', '호정가', '약과', '한과', '명절선물', '답례품', '7천원대', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 440,
      id: 'hojeongga-chapsal-yakgwa-10pack',
      name: '호정가 찹쌀약과 도시락 10입 350g',
      category: '식품·명절선물',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-440-hojeongga-chapsal-yakgwa-10pack.jpg',
      short: '찹쌀약과 10입 350g을 도시락 포장에 담은 넉넉한 실속 구성.',
      points: [
        '가공식품 · 제조사 호정가 · 10입 350g',
        '10입 대용량으로 나눠 먹기 좋은 약과',
        '명절·단체·답례용 전통 간식',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['찹쌀약과', '약과도시락', '호정가', '약과', '한과', '350g', '명절선물', '답례품', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 441,
      id: 'hojeongga-jeokokchun-160g',
      name: '호정가 적옥춘 매화사탕 160g',
      category: '식품·명절선물',
      price: 9900,
      original: 12400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-441-hojeongga-jeokokchun-160g.jpg',
      short: '매화 모양 적옥춘 전통 사탕 160g — 명절·집들이 선물용.',
      points: [
        '가공식품 · 제조사 호정가 · 160g',
        '알록달록한 매화 모양 전통 사탕',
        '아이·어르신 모두 좋아하는 옛날 사탕',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['적옥춘', '매화사탕', '호정가', '전통사탕', '옛날사탕', '한과', '명절선물', '답례품', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 442,
      id: 'hojeongga-chapsal-bangul-yugwa-100g',
      name: '호정가 찹쌀방울유과 100g',
      category: '식품·명절선물',
      price: 8900,
      original: 11100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-442-hojeongga-chapsal-bangul-yugwa-100g.jpg',
      short: '찹쌀로 만든 방울유과 100g — 한입에 먹는 전통 유과.',
      points: [
        '가공식품 · 제조사 호정가 · 100g',
        '한입 크기 찹쌀 방울유과',
        '명절·답례용 실속 한과',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['찹쌀방울유과', '방울유과', '유과', '호정가', '한과', '명절선물', '답례품', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 443,
      id: 'hojeongga-hapgyeog-mat-60g',
      name: '호정가 합격의맛 60g (수험생 간식)',
      category: '식품·명절선물',
      price: 8900,
      original: 11100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-443-hojeongga-hapgyeog-mat-60g.jpg',
      short: '수험생·합격 기원 선물로 좋은 호정가 전통 간식 60g.',
      points: [
        '가공식품 · 제조사 호정가 · 60g',
        '합격 기원·응원 선물로 좋은 전통 한과',
        '시험·입학·취업 응원 답례품',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['합격의맛', '호정가', '한과', '전통과자', '수험생선물', '응원선물', '명절선물', '답례품', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 444,
      id: 'hojeongga-kong-yugwa-60g',
      name: '호정가 알콩달콩 콩유과 60g',
      category: '식품·명절선물',
      price: 6900,
      original: 8600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-444-hojeongga-kong-yugwa-60g.jpg',
      short: '고소한 콩유과 60g — 6,900원 실속 전통 간식.',
      points: [
        '가공식품 · 제조사 호정가 · 60g',
        '고소한 콩과 찹쌀의 전통 유과',
        '6,900원 실속 답례·간식용 한과',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['콩유과', '알콩달콩', '호정가', '유과', '한과', '명절선물', '답례품', '7천원대', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 445,
      id: 'dongwha-rice-mini-yakgwa-10pack',
      name: '동화 쌀미니약과 70g×10개',
      category: '식품·명절선물',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-445-dongwha-rice-mini-yakgwa-10pack.jpg',
      short: '국내산 쌀로 만든 동화 미니약과 70g 10개 — 한입 약과.',
      points: [
        '가공식품 · 제조사 동화씨앤에프 · 수시 생산(유통기한 내 출고)',
        '70g 낱개 10개 구성의 쌀 미니약과',
        '명절·단체·답례 간식으로 좋은 약과',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['쌀미니약과', '동화약과', '미니약과', '약과', '한과', '전통과자', '명절선물', '답례품', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['10개입'] }
      ]
    },
    {
      num: 446,
      id: 'arirang-yakgwa-100g-5pack',
      name: '아리랑 약과 100g×5봉 (국내산)',
      category: '식품·명절선물',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-446-arirang-yakgwa-100g-5pack.jpg',
      short: '국내산 아리랑 약과 100g 5봉 — 무료배송 전통 한과.',
      points: [
        '가공식품 · 제조사 아리랑 · 국내산 · 100g×5봉 · 수시 생산(유통기한 내 출고)',
        '100g 5봉 넉넉한 구성의 국산 약과',
        '무료배송 상품',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['아리랑약과', '약과', '한과', '전통과자', '명절선물', '설날선물', '답례품', '식품', '식품·명절선물'],
      optionGroups: [
        { label: '옵션', values: ['5봉'] }
      ]
    },
    {
      num: 447,
      id: 'jeju-hallabong-gwajeul-10',
      name: '제주 한라봉 과즐 한과 10개',
      category: '식품·명절선물',
      price: 9900,
      original: 12400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-447-jeju-hallabong-gwajeul-10.jpg',
      short: '제주에서 만든 한라봉 과즐 — 향긋한 감귤 한과 10개.',
      points: [
        '가공식품 · 제조사 순참쑥영농조합 · 국내산(제주 제주시) · 10개입',
        '제주 한라봉으로 만든 향긋한 과즐',
        '제주 특산품 답례·명절 선물',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['한라봉', '과즐', '제주과즐', '한과', '감귤', '제주특산품', '명절선물', '답례품', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['10개입'] }
      ]
    },
    {
      num: 448,
      id: 'jeju-chamgwajeul-tangerine-10',
      name: '제주 참과즐 감귤 한과 10개',
      category: '식품·명절선물',
      price: 8900,
      original: 11100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-448-jeju-chamgwajeul-tangerine-10.jpg',
      short: '제주 감귤로 만든 참과즐 10개 — 향긋하고 바삭한 한과.',
      points: [
        '가공식품 · 제조사 순참쑥영농조합 · 국내산(제주 제주시) · 10개입',
        '제주 감귤의 향을 살린 전통 과즐',
        '명절·집들이 답례품으로 좋은 제주 한과',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['참과즐', '감귤과즐', '제주과즐', '한과', '제주특산품', '명절선물', '답례품', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['10개입'] }
      ]
    },
    {
      num: 449,
      id: 'acacia-honey-stick-15',
      name: '아카시아 꿀차 허니스틱 10g×15입',
      category: '식품·명절선물',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-449-acacia-honey-stick-15.jpg',
      short: '국내산 아카시아꿀 100%를 스틱에 담은 꿀차 15입 — 선물용.',
      points: [
        '식품 유형 꿀 · 제조사 HSL · 국내산 아카시아꿀 100% · 10g×15입',
        '제조일로부터 2년 · 수시 생산',
        '뜨거운 물에 타 먹는 간편 꿀차, 선물용 스틱',
        '국내산 · 면세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['아카시아꿀', '꿀차', '허니스틱', '꿀스틱', '벌꿀', '선물세트', '명절선물', '답례품', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['15입'] }
      ]
    },
    {
      num: 450,
      id: 'sinsun-yakcho-wild-honey-500g',
      name: '신선약초 국산 잡화벌꿀 500g',
      category: '식품·명절선물',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-450-sinsun-yakcho-wild-honey-500g.jpg',
      short: '국내산 잡화벌꿀 500g — 요리·차·선물에 두루 좋은 꿀.',
      points: [
        '식품(농수산물) · 제조사 신선약초 · 국내산 · 500g',
        '국내산 꿀을 그대로 담은 500g 벌꿀',
        '명절·부모님 선물, 집들이 답례품',
        '국내산 · 면세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['잡화벌꿀', '벌꿀', '꿀', '국산꿀', '사양벌꿀', '500g', '명절선물', '답례품', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['500g'] }
      ]
    },
    {
      num: 451,
      id: 'kkotsaem-honey-500g',
      name: '꽃샘 사양벌꿀 500g (국내산)',
      category: '식품·명절선물',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-451-kkotsaem-honey-500g.jpg',
      short: '국내산 꽃샘 사양벌꿀 500g — 부드럽고 깔끔한 맛의 꿀.',
      points: [
        '가공식품 · 제조사 꽃샘식품 · 국내산 · 500g · 유통기한 내 출고',
        '평점 5.0 (리뷰 5건)',
        '차·요리·선물에 좋은 500g 사양벌꿀',
        '국내산 · 면세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['사양벌꿀', '꽃샘', '벌꿀', '꿀', '국산꿀', '500g', '명절선물', '답례품', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['500g'] }
      ]
    },
    {
      num: 452,
      id: 'kkotsaem-honey-1kg',
      name: '꽃샘 사양벌꿀 1kg (국내산)',
      category: '식품·명절선물',
      price: 12900,
      original: 16100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-452-kkotsaem-honey-1kg.jpg',
      short: '국내산 꽃샘 사양벌꿀 1kg 대용량 — 온 가족용 실속 꿀.',
      points: [
        '가공식품 · 제조사 꽃샘 · 1kg · 면세 상품',
        '평점 5.0 (리뷰 2건)',
        '1kg 넉넉한 용량의 사양벌꿀',
        '국내산 · 면세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['사양벌꿀', '꽃샘', '벌꿀', '꿀', '국산꿀', '1kg', '대용량', '명절선물', '답례품', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['1kg'] }
      ]
    },
    {
      num: 453,
      id: 'haegawon-nurungji-600g',
      name: '해가원 누룽지 600g (한도식품)',
      category: '식품·명절선물',
      price: 6900,
      original: 8600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-453-haegawon-nurungji-600g.jpg',
      short: '한도식품 해가원 누룽지 600g — 끓는 물만 부으면 구수한 누룽지.',
      points: [
        '가공식품 · 제조사 한도식품 · 600g · 수시 생산(유통기한 내 출고)',
        '평점 5.0 (리뷰 6건)',
        '6,900원 실속 누룽지',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['누룽지', '해가원', '한도식품', '600g', '간편식', '명절선물', '답례품', '7천원대', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['600g'] }
      ]
    },
    {
      num: 454,
      id: 'chakhan-nurungji-mix-600g',
      name: '착한누룽지 혼합 600g (국내산)',
      category: '식품·명절선물',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-454-chakhan-nurungji-mix-600g.jpg',
      short: '국내산 햅쌀로 수제로 구운 착한누룽지 600g — 현미·백미·찹쌀·흑미·보리.',
      points: [
        '가공식품 · 원재료 100% 국내산 · 600g',
        '평점 5.0 (리뷰 253건)',
        '수제로 구워 바삭한 혼합 누룽지',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['착한누룽지', '누룽지', '수제누룽지', '현미누룽지', '600g', '국내산', '명절선물', '답례품', '식품', '식품·명절선물', '설날선물'],
      optionGroups: [
        { label: '옵션', values: ['600g'] }
      ]
    },
    {
      num: 455,
      id: 'sun-nurungji-110g-4pack-set',
      name: '순누룽지 선물세트 110g×4봉 (가마솥)',
      category: '식품·명절선물',
      price: 9900,
      original: 12400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-455-sun-nurungji-110g-4pack-set.jpg',
      short: '가마솥에 구운 순누룽지 110g 4봉 선물세트 — 명절 간편 선물.',
      points: [
        '국내산 · 110g×4봉 세트 구성',
        '평점 5.0 (리뷰 2건)',
        '끓는 물만 부으면 되는 간편 누룽지 선물세트',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['순누룽지', '누룽지선물세트', '가마솥누룽지', '110g', '4봉', '명절선물', '설날선물', '답례품', '식품', '식품·명절선물'],
      optionGroups: [
        { label: '옵션', values: ['4봉'] }
      ]
    },
    {
      num: 456,
      id: 'embroidered-towel-green-white',
      name: '자수 수건 답례품 (그린·화이트·그레이)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 4900,
      original: 6100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-456-embroidered-towel-green-white.jpg',
      short: '부드러운 순면 자수 수건 — 4,900원 개별 답례품.',
      points: [
        '순면 자수 수건 · 그린·화이트·그레이 3컬러',
        '개별 포장으로 결혼·행사·개업 답례에 좋은 수건',
        '중국 OEM 생산 · 과세 상품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['자수수건', '수건답례품', '핸드타월', '답례품수건', '개별포장', '결혼답례품', '행사답례품', '집들이', '개업선물', '7천원대미만', '개업·방문선물', '답례품'],
      optionGroups: [
        { label: '옵션', values: ['그린·화이트·그레이'] }
      ]
    },
    {
      num: 457,
      id: 'embroidered-hand-towel-4color',
      name: '자수 핸드타월 답례품 (4컬러)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 4900,
      original: 6100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-457-embroidered-hand-towel-4color.jpg',
      short: '욕실에 걸어두기 좋은 자수 핸드타월 4컬러 — 4,900원 답례품.',
      points: [
        '자수 핸드타월 · 블루·베이지·화이트·그레이',
        '흡수력 좋은 순면 타월, 단체·행사 답례에 좋아요',
        '중국 OEM 생산 · 과세 상품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['자수수건', '핸드타월', '수건답례품', '답례품수건', '개별포장', '결혼답례품', '집들이', '개업선물', '개업·방문선물', '답례품'],
      optionGroups: [
        { label: '옵션', values: ['블루·베이지·화이트·그레이'] }
      ]
    },
    {
      num: 458,
      id: 'cotton-embroidered-towel-yellow',
      name: '순면 자수 수건 답례품 (옐로우·화이트)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 4900,
      original: 6100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-458-cotton-embroidered-towel-yellow.jpg',
      short: '도톰한 순면 자수 수건 — 선물하기 좋은 4,900원 답례품.',
      points: [
        '순면 자수 수건 · 옐로우·화이트·그레이 컬러',
        '도톰하고 부드러운 면 타월',
        '중국 OEM 생산 · 과세 상품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['자수수건', '수건답례품', '핸드타월', '답례품수건', '개별포장', '집들이', '개업선물', '신혼', '개업·방문선물', '답례품'],
      optionGroups: [
        { label: '옵션', values: ['옐로우·화이트·그레이'] }
      ]
    },
    {
      num: 459,
      id: 'embroidered-face-towel-blue',
      name: '자수 페이스타월 단체 답례품 (블루·화이트)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 4900,
      original: 6100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-459-embroidered-face-towel-blue.jpg',
      short: '단체 주문에 좋은 자수 페이스타월 — 4,900원 실속 답례품.',
      points: [
        '자수 페이스타월 · 블루·화이트·그레이',
        '단체·행사·교회·학교 답례용으로 좋은 수건',
        '중국 OEM 생산 · 과세 상품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['자수수건', '페이스타월', '수건답례품', '단체수건', '답례품수건', '행사답례품', '개업선물', '개업·방문선물', '답례품'],
      optionGroups: [
        { label: '옵션', values: ['블루·화이트·그레이'] }
      ]
    },
    {
      num: 460,
      id: 'embroidered-towel-3p-roll-set',
      name: '순면 자수 수건 선물세트 (3P 롤포장)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-460-embroidered-towel-3p-roll-set.jpg',
      short: '자수 수건 3장을 롤로 말아 담은 선물용 세트 — 7,900원 답례품.',
      points: [
        '순면 자수 수건 3P 롤 구성 · 그린·화이트·그레이',
        '한 세트로 선물하기 좋은 포장형 수건',
        '중국 OEM 생산 · 과세 상품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['자수수건', '수건세트', '수건답례품', '답례품수건', '3P', '집들이', '개업선물', '7천원대', '개업·방문선물', '답례품'],
      optionGroups: [
        { label: '옵션', values: ['3P 세트'] }
      ]
    },
    {
      num: 461,
      id: 'embroidered-cotton-towel-green',
      name: '자수 면 수건 답례품 (그린·화이트)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-461-embroidered-cotton-towel-green.jpg',
      short: '도톰한 자수 면 수건 — 7,900원 선물용 답례품.',
      points: [
        '두꺼운 순면 자수 수건 · 그린·화이트·그레이',
        '피부가 부드러운 고밀도 면 타월',
        '중국 OEM 생산 · 과세 상품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['자수수건', '수건답례품', '면수건', '답례품수건', '집들이', '개업선물', '7천원대', '개업·방문선물', '답례품'],
      optionGroups: [
        { label: '옵션', values: ['그린·화이트·그레이'] }
      ]
    },
    {
      num: 462,
      id: 'embroidered-cotton-towel-yellow',
      name: '자수 면 수건 선물용 (옐로우·화이트)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-462-embroidered-cotton-towel-yellow.jpg',
      short: '세안용으로 좋은 순면 자수 수건 — 7,900원 선물용.',
      points: [
        '부드러운 면 드라이 세안용 수건 · 옐로우·화이트',
        '얇고 도톰한 순면 타월',
        '중국 OEM 생산 · 과세 상품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['자수수건', '세안수건', '수건답례품', '답례품수건', '집들이', '개업선물', '7천원대', '개업·방문선물', '답례품'],
      optionGroups: [
        { label: '옵션', values: ['옐로우·화이트'] }
      ]
    },
    {
      num: 463,
      id: 'hotel-thick-cotton-towel-grey',
      name: '도톰 호텔식 면 수건 (그레이)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-463-hotel-thick-cotton-towel-grey.jpg',
      short: '호텔처럼 도톰한 순면 수건 — 7,900원 실속 답례품.',
      points: [
        '두꺼운 면 수건 · 그레이·화이트·그린',
        '호텔식 도톰한 타월로 흡수력이 좋아요',
        '중국 생산 · 과세 상품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['호텔수건', '면수건', '수건답례품', '답례품수건', '집들이', '개업선물', '7천원대', '개업·방문선물', '답례품'],
      optionGroups: [
        { label: '옵션', values: ['그레이·화이트·그린'] }
      ]
    },
    {
      num: 464,
      id: 'cheer-embroidered-towel-150g',
      name: '응원 자수 수건 150g (메시지 자수)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-464-cheer-embroidered-towel-150g.jpg',
      short: '응원 메시지를 자수로 새긴 150g 순면 수건 — 퇴사·생일·합격 선물.',
      points: [
        '응원 자수 수건 150g · 순면 · 국내 생산(서울 광진)',
        '퇴사·생일·입학·합격 응원 메시지 자수',
        '개별 포장으로 바로 건네기 좋은 답례품',
        '국내산(서울 광진) · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['응원수건', '자수수건', '퇴사선물', '생일선물', '합격선물', '수건답례품', '답례품수건', '집들이', '개업선물', '개업·방문선물', '답례품'],
      optionGroups: [
        { label: '옵션', values: ['메시지 자수'] }
      ]
    },
    {
      num: 465,
      id: 'hook-kitchen-towel-2p',
      name: '고리형 주방 수건 2P (ST12205)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 6900,
      original: 8600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-465-hook-kitchen-towel-2p.jpg',
      short: '주방에서 걸어 쓰는 고리형 수건 2장 — 6,900원 답례품.',
      points: [
        '고리형 주방 수건 2P · 국내산(협력업체)',
        '싱크대·수도꼭지에 걸어 쓰는 위생 행주',
        '집들이·개업 답례에 좋은 주방 실속 선물',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['고리수건', '주방수건', '행주', '수건답례품', '집들이', '개업선물', '주방소품', '7천원대', '개업·방문선물', '답례품'],
      optionGroups: [
        { label: '옵션', values: ['2P'] }
      ]
    },
    {
      num: 466,
      id: 'hook-hand-towel-character',
      name: '고리형 주방 핸드타월 (캐릭터 자수)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 6900,
      original: 8600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-466-hook-hand-towel-character.jpg',
      short: '귀여운 캐릭터 고리형 핸드타월 — 6,900원 주방 답례품.',
      points: [
        '휴대·고리형 주방 욕실 수건 · 국내산',
        '수도꼭지·후크에 걸어 쓰는 핸드타월',
        '집들이·주방 답례에 좋은 실속 선물',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['고리수건', '핸드타월', '주방수건', '수건답례품', '집들이', '개업선물', '주방소품', '7천원대', '개업·방문선물', '답례품'],
      optionGroups: [
        { label: '옵션', values: ['캐릭터 고리형'] }
      ]
    },
    {
      num: 467,
      id: 'daycare-hook-towel-star',
      name: '어린이집 고리 수건 (별 캐릭터)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 5900,
      original: 7400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-467-daycare-hook-towel-star.jpg',
      short: '어린이집·유치원에서 쓰기 좋은 고리형 극세사 수건 — 5,900원.',
      points: [
        '극세사 고리형 수건 · 어린이집·유치원 답례용',
        '부드럽고 흡수력 좋은 극세사 타월',
        '중국 생산 · 과세 상품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['어린이집수건', '고리수건', '유치원수건', '답례품수건', '수건답례품', '집들이', '개업선물', '개업·방문선물', '답례품'],
      optionGroups: [
        { label: '옵션', values: ['별 캐릭터'] }
      ]
    },
    {
      num: 468,
      id: 'daycare-natural-character-towel',
      name: '내추럴 캐릭터 어린이집 고리 수건',
      category: '개업·방문선물',
      tag: '답례품',
      price: 12900,
      original: 16100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-468-daycare-natural-character-towel.jpg',
      short: '과일·별 캐릭터 자수 고리 수건 — 어린이집·단체 답례품.',
      points: [
        '내추럴 캐릭터 고리형 핸드타올 · 어린이집·유치원 단체용',
        '수박·별·공룡 등 귀여운 캐릭터 자수',
        '중국 생산 · 과세 상품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['어린이집수건', '고리수건', '유치원수건', '캐릭터수건', '답례품수건', '단체수건', '집들이', '개업선물', '개업·방문선물', '답례품'],
      optionGroups: [
        { label: '옵션', values: ['캐릭터 선택'] }
      ]
    },
    {
      num: 469,
      id: 'sports-towel-hook-microfiber',
      name: '스포츠 타월 고리형 극세사 (휴대용)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-469-sports-towel-hook-microfiber.jpg',
      short: '운동·등산·야외에서 쓰는 고리형 스포츠 타월 — 7,900원.',
      points: [
        '고리형 극세사 스포츠 타월 · 휴대용',
        '빠른 흡수·건조로 헬스·등산·야외 활동에 좋아요',
        '중국 생산 · 과세 상품',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['스포츠타월', '극세사타월', '고리타월', '운동수건', '헬스수건', '답례품', '집들이', '개업선물', '7천원대', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 470,
      id: 'portable-cutlery-set-cup',
      name: '등산·휴대용 수저세트 (수저+젓가락+포크+물컵)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-470-portable-cutlery-set-cup.jpg',
      short: '수저·젓가락·포크·물컵까지 챙기는 휴대용 수저세트 — 평점 5.0 (리뷰 100).',
      points: [
        '수저 + 젓가락 + 포크 + 물컵 케이스 구성 · 국내산(서울 강서)',
        '평점 5.0 (리뷰 100건)',
        '캠핑·등산·도시락·사무실 휴대용 선물',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['휴대용수저', '수저세트', '등산수저', '도시락수저', '캠핑수저', '답례품', '집들이', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['수저+젓가락+포크+물컵'] }
      ]
    },
    {
      num: 471,
      id: 'silver-lunchbox-cutlery-case',
      name: '실버 도시락 수저통 세트 (케이스 포함)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-471-silver-lunchbox-cutlery-case.jpg',
      short: '실버 케이스에 담은 휴대용 수저 세트 — 평점 5.0 (리뷰 47).',
      points: [
        '숟가락 + 젓가락 + 포크 + 수저통 케이스 · 제조사 잔솔',
        '평점 5.0 (리뷰 47건)',
        '도시락·직장인·학생 선물에 좋은 휴대용 수저',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['휴대용수저', '수저통', '수저세트', '도시락수저', '실버수저', '답례품', '집들이', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['실버'] }
      ]
    },
    {
      num: 472,
      id: 'heart-stainless-cutlery-2p',
      name: '하트 디자인 스테인리스 수저세트 2인',
      category: '개업·방문선물',
      tag: '답례품',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-472-heart-stainless-cutlery-2p.jpg',
      short: '하트 포인트 스테인리스 수저세트 — 2인용 선물 포장.',
      points: [
        '스테인리스 숟가락·젓가락 2인 세트 · 원산지 한국',
        '평점 5.0 (리뷰 2건)',
        '집들이·신혼·부모님 선물로 좋은 수저세트',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['하트수저', '수저세트', '스테인리스수저', '2인수저', '집들이', '신혼', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['2인 세트'] }
      ]
    },
    {
      num: 473,
      id: 'homeart-steel-cutlery-silver-2p',
      name: '홈아트 스텐 수저세트 실버 2인',
      category: '개업·방문선물',
      tag: '답례품',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-473-homeart-steel-cutlery-silver-2p.jpg',
      short: '홈아트 스테인리스 수저세트 실버 2인 — 선물 상자 포장.',
      points: [
        '스테인리스 숟가락·젓가락 2인 세트 · 실버',
        '고급 선물 상자에 담아 건네기 좋은 수저세트',
        '집들이·부모님·신혼 선물',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수저세트', '스텐수저', '2인수저', '실버수저', '홈아트', '집들이', '신혼', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['실버 2인'] }
      ]
    },
    {
      num: 474,
      id: 'jansol-portable-cutlery-3color',
      name: '잔솔 휴대용 수저세트 (3컬러)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-474-jansol-portable-cutlery-3color.jpg',
      short: '파스텔 3컬러 케이스의 잔솔 휴대용 수저세트.',
      points: [
        '숟가락·젓가락 + 케이스 · 핑크·그린·그레이 3컬러 · 제조사 잔솔',
        '가방에 넣기 좋은 슬림 케이스',
        '직장인·학생·도시락 선물',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['휴대용수저', '수저세트', '잔솔', '도시락수저', '파스텔', '답례품', '집들이', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['핑크·그린·그레이'] }
      ]
    },
    {
      num: 475,
      id: 'wooden-cutlery-set',
      name: '원목 수저세트 (숟가락·젓가락)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 8900,
      original: 11100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-475-wooden-cutlery-set.jpg',
      short: '자연스러운 원목 숟가락·젓가락 세트 — 8,900원 실속 선물.',
      points: [
        '원목 숟가락 + 젓가락 세트 · 제조사 보고나라',
        '따뜻한 우드 감성의 친환경 수저',
        '집들이·카페·캠핑 선물',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['원목수저', '나무수저', '수저세트', '우드수저', '집들이', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['원목 1인'] }
      ]
    },
    {
      num: 476,
      id: 'pastel-pink-cutlery-set',
      name: '파스텔 핑크 스테인리스 수저세트',
      category: '개업·방문선물',
      tag: '답례품',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-476-pastel-pink-cutlery-set.jpg',
      short: '파스텔 핑크 스테인리스 수저세트 — 선물용 고급 구성.',
      points: [
        '스테인리스 숟가락·젓가락 세트 · 파스텔 핑크 · 국내산',
        '부드러운 파스텔 컬러의 선물용 수저세트',
        '집들이·신혼·답례 선물',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['파스텔수저', '수저세트', '스테인리스수저', '핑크수저', '집들이', '신혼', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['파스텔 핑크'] }
      ]
    },
    {
      num: 477,
      id: 'homeart-steel-cutlery-gold-2p',
      name: '홈아트 스텐 수저세트 골드 2인',
      category: '개업·방문선물',
      tag: '답례품',
      price: 16900,
      original: 21100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-477-homeart-steel-cutlery-gold-2p.jpg',
      short: '홈아트 스테인리스 수저세트 골드 2인 — 고급 선물 포장.',
      points: [
        '스테인리스 숟가락·젓가락 2인 세트 · 골드',
        '고급 선물 상자에 담긴 홈아트 수저세트',
        '집들이·부모님·신혼 선물',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수저세트', '스텐수저', '2인수저', '골드수저', '홈아트', '집들이', '신혼', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['골드 2인'] }
      ]
    },
    {
      num: 478,
      id: 'black-titanium-cutlery-set',
      name: '블랙 티타늄 수저세트 (선물용)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 16500,
      original: 20600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-478-black-titanium-cutlery-set.jpg',
      short: '블랙 티타늄 수저세트 — 주방 선물용 고급 구성.',
      points: [
        '블랙 티타늄 숟가락·젓가락 세트 · 제조사 리빙하임',
        '고급스러운 블랙 티타늄 마감',
        '집들이·신혼·부모님 선물',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['블랙수저', '티타늄수저', '수저세트', '선물용수저', '집들이', '신혼', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['블랙 세트'] }
      ]
    },
    {
      num: 479,
      id: 'jar-heatproof-glass-mug-grey',
      name: '항아리 내열 유리 머그컵 400ml 그레이',
      category: '개업·방문선물',
      tag: '답례품',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-479-jar-heatproof-glass-mug-grey.jpg',
      short: '항아리 모양 내열 유리 머그컵 400ml — 그레이 핸들.',
      points: [
        '내열 유리 머그컵 400ml · 그레이',
        '전자레인지·냉온 겸용 내열 글라스',
        '홈카페·집들이·답례 선물',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['유리머그', '내열머그컵', '머그컵', '유리컵', '400ml', '홈카페', '집들이', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['그레이'] }
      ]
    },
    {
      num: 480,
      id: 'jar-heatproof-glass-mug-blue',
      name: '항아리 내열 유리 머그컵 400ml 블루',
      category: '개업·방문선물',
      tag: '답례품',
      price: 10900,
      original: 13600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-480-jar-heatproof-glass-mug-blue.jpg',
      short: '항아리 모양 내열 유리 머그컵 400ml — 블루 핸들.',
      points: [
        '내열 유리 머그컵 400ml · 블루',
        '전자레인지·냉온 겸용 내열 글라스',
        '홈카페·집들이·답례 선물',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['유리머그', '내열머그컵', '머그컵', '유리컵', '400ml', '홈카페', '집들이', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['블루'] }
      ]
    },
    {
      num: 481,
      id: 'jar-heatproof-glass-mug-green',
      name: '항아리 내열 유리 머그컵 400ml 그린',
      category: '개업·방문선물',
      tag: '답례품',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-481-jar-heatproof-glass-mug-green.jpg',
      short: '항아리 모양 내열 유리 머그컵 400ml — 그린 핸들.',
      points: [
        '내열 유리 머그컵 400ml · 그린',
        '전자레인지·냉온 겸용 내열 글라스',
        '홈카페·집들이·답례 선물',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['유리머그', '내열머그컵', '머그컵', '유리컵', '400ml', '홈카페', '집들이', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['그린'] }
      ]
    },
    {
      num: 482,
      id: 'labelle-ceramic-mug-4design',
      name: '라벨르 세라믹 머그컵 (4종 디자인)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 5900,
      original: 7400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-482-labelle-ceramic-mug-4design.jpg',
      short: '도트·체크 4종 디자인의 라벨르 세라믹 머그컵 — 5,900원 답례품.',
      points: [
        '세라믹 머그컵 · 도트·체크 4종 디자인 · 제조사 앳홈',
        '평점 5.0 (리뷰 1건)',
        '집들이·사무실·답례용 실속 머그컵',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['세라믹머그', '머그컵', '도트머그', '체크머그', '라벨르', '집들이', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['4종 디자인'] }
      ]
    },
    {
      num: 483,
      id: 'my-buddy-glass-mug',
      name: '마이 버디 글라스 머그컵 (투명 유리)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 15900,
      original: 19900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-483-my-buddy-glass-mug.jpg',
      short: '귀여운 친구 캐릭터가 그려진 투명 유리 머그컵 — 선물용.',
      points: [
        '투명 유리 머그컵 · 캐릭터 일러스트 · 제조사 앳홈',
        '맑은 유리와 귀여운 버디 일러스트',
        '홈카페·집들이·선물용 글라스 머그',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['유리머그', '글라스머그', '머그컵', '캐릭터머그', '홈카페', '집들이', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['랜덤 디자인'] }
      ]
    },
    {
      num: 484,
      id: 'kkalkkeumi-microfiber-dishcloth-10p',
      name: '깔끄미 극세사 행주 10장 세트',
      category: '개업·방문선물',
      tag: '답례품',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-484-kkalkkeumi-microfiber-dishcloth-10p.jpg',
      short: '국내산 깔끄미 요술행주 10장 — 주방 살림 답례품.',
      points: [
        '극세사 요술행주 10장(랜덤) · 국내산 · 제조사 마이크로버',
        '평점 5.0 (리뷰 4건)',
        '집들이·주방 답례에 좋은 실속 행주 세트',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['행주', '극세사행주', '요술행주', '주방행주', '10장', '깔끄미', '집들이', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['10장 랜덤'] }
      ]
    },
    {
      num: 485,
      id: 'wool-pearl-microfiber-dishcloth-10p',
      name: '양모 펄 극세사 행주 10장 세트',
      category: '개업·방문선물',
      tag: '답례품',
      price: 14900,
      original: 18600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-485-wool-pearl-microfiber-dishcloth-10p.jpg',
      short: '국내산 양모 펄행주 10장 — 도톰한 극세사 주방 행주.',
      points: [
        '양모 펄행주 10장(랜덤) · 국내산 · 제조사 마이크로버',
        '평점 5.0 (리뷰 8건)',
        '도톰하고 흡수력 좋은 주방 행주 세트',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['행주', '극세사행주', '양모행주', '주방행주', '10장', '집들이', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['10장 랜덤'] }
      ]
    },
    {
      num: 486,
      id: 'bubble-microfiber-dishcloth-10p',
      name: '버블 요술 극세사 행주 10장 세트',
      category: '개업·방문선물',
      tag: '답례품',
      price: 12900,
      original: 16100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-486-bubble-microfiber-dishcloth-10p.jpg',
      short: '국내산 버블 요술행주 10장 — 뽀송하게 닦이는 극세사 행주.',
      points: [
        '버블 요술행주 10장(랜덤) · 국내산 · 제조사 마이크로버',
        '평점 5.0 (리뷰 6건)',
        '설거지·청소·식탁 닦이에 좋은 행주 세트',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['행주', '극세사행주', '요술행주', '주방행주', '10장', '집들이', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['10장 랜덤'] }
      ]
    },
    {
      num: 487,
      id: 'gyeongpyeon-premium-dishcloth-10p',
      name: '경편 고급 극세사 행주 10장 세트',
      category: '개업·방문선물',
      tag: '답례품',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-487-gyeongpyeon-premium-dishcloth-10p.jpg',
      short: '국내산 경편 고급행주 10장 — 오래 쓰는 도톰한 극세사 행주.',
      points: [
        '경편 고급행주 10장(랜덤) · 국내산 · 제조사 마이크로버',
        '평점 5.0 (리뷰 3건)',
        '두툼한 원단으로 오래 쓰는 주방 행주',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['행주', '극세사행주', '고급행주', '주방행주', '10장', '집들이', '답례품', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['10장 랜덤'] }
      ]
    },
    {
      num: 488,
      id: 'peace-korea-scissors-100-pink',
      name: '피스코리아 생활가위 100 핑크 (국내산)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 6900,
      original: 8600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-488-peace-korea-scissors-100-pink.jpg',
      short: '국내산 피스코리아 생활가위 100 핑크 그립 — 사무·문구용.',
      points: [
        '생활가위 100 · 핑크 그립 · 국내산 · 제조사 피스코리아',
        '손에 편한 핑크 그립의 사무용 가위',
        '사무실·학생·답례용 실속 문구',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['가위', '생활가위', '피스코리아', '사무용가위', '문구', '답례품', '집들이', '개업선물', '7천원대미만', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['핑크'] }
      ]
    },
    {
      num: 489,
      id: 'acrylic-stapler-rosegold',
      name: '투명 아크릴 스테이플러 로즈골드',
      category: '개업·방문선물',
      tag: '답례품',
      price: 12900,
      original: 16100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-489-acrylic-stapler-rosegold.jpg',
      short: '투명 아크릴과 로즈골드 조합의 감성 스테이플러 — 사무실 선물.',
      points: [
        '투명 아크릴 스테이플러 · 로즈골드 · 제조사 위너스',
        '책상 위 포인트가 되는 투명 아크릴 디자인',
        '사무실·개업·답례 선물',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['스테이플러', '아크릴스테이플러', '사무용품', '문구', '로즈골드', '답례품', '집들이', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['로즈골드'] }
      ]
    },
    {
      num: 490,
      id: 'pastel-stationery-set-4color',
      name: '파스텔 문구세트 (4컬러)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-490-pastel-stationery-set-4color.jpg',
      short: '파스텔 4컬러 패키지의 문구세트 — 입학·사무·답례 선물.',
      points: [
        '파스텔 문구세트 · 핑크·퍼플·그린·블루 4컬러',
        '필통·노트 등이 담긴 올인원 문구세트',
        '입학·졸업·사무실·답례 선물',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['문구세트', '파스텔문구', '필기구세트', '입학선물', '졸업선물', '답례품', '집들이', '개업선물', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['핑크·퍼플·그린·블루'] }
      ]
    },
    {
      num: 491,
      id: 'merci-notebook-pen-set',
      name: 'MERCI 수첩·필기구 문구세트',
      category: '개업·방문선물',
      tag: '답례품',
      price: 6900,
      original: 8600,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-491-merci-notebook-pen-set.jpg',
      short: 'MERCI 문구가 새겨진 수첩·필기구 세트 — 6,900원 답례품.',
      points: [
        '수첩 + 필기구 문구세트 · 4가지 디자인',
        '감사의 마음을 전하기 좋은 "MERCI" 문구',
        '졸업·입학·사무실·답례 선물',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['문구세트', '수첩', '필기구세트', 'MERCI', '단체선물', '답례품', '집들이', '개업선물', '7천원대미만', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['4디자인'] }
      ]
    },
    {
      num: 492,
      id: 'dot-canvas-pencil-case-3color',
      name: '도트 무늬 캔버스 필통 (3컬러)',
      category: '개업·방문선물',
      tag: '답례품',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-492-dot-canvas-pencil-case-3color.jpg',
      short: '도트 무늬 캔버스 필통 3컬러 — 7,900원 문구 답례품.',
      points: [
        '캔버스 필통 · 블랙·화이트·레드 3컬러 · 제조사 브리스크스타일',
        '가볍고 넉넉한 캔버스 원단 필통',
        '입학·신학기·사무실 선물',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['필통', '캔버스필통', '도트필통', '문구', '신학기', '답례품', '집들이', '개업선물', '7천원대', '개업·방문선물'],
      optionGroups: [
        { label: '옵션', values: ['블랙·화이트·레드'] }
      ]
    },
    {
      num: 493,
      id: 'mug-storage-tray-hook-set',
      name: '머그컵 수납 트레이·컵걸이 세트',
      category: '주방·식기류',
      price: 11900,
      original: 14900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-493-mug-storage-tray-hook-set.jpg',
      short: '머그컵을 걸어 두는 논슬립 컵걸이·수납 트레이 세트.',
      points: [
        '머그컵 수납 트레이 + 컵걸이 세트 · 논슬립 · 제조사 와주라몰',
        '평점 5.0 (리뷰 3건)',
        '싱크대·식탁·커피바 정리에 좋은 컵거치대',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['머그컵거치대', '컵걸이', '컵건조대', '주방정리', '수납트레이', '집들이', '홈카페', '주방·식기류'],
      optionGroups: [
        { label: '옵션', values: ['트레이+컵걸이 세트'] }
      ]
    },
    {
      num: 494,
      id: 'mug-nonslip-drying-rack',
      name: '머그컵 논슬립 컵건조대 거치대',
      category: '주방·식기류',
      price: 13900,
      original: 17400,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-494-mug-nonslip-drying-rack.jpg',
      short: '논슬립으로 머그컵을 세워 말리는 컵건조대 거치대.',
      points: [
        '머그컵 논슬립 컵건조대 거치대 · 제조사 와주라몰',
        '물기 빠짐이 좋은 컵 건조 거치대',
        '홈카페·싱크대 정리 수납',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['컵건조대', '머그컵거치대', '컵걸이', '주방정리', '홈카페', '집들이', '주방·식기류'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 495,
      id: 'sponge-dishcloth-drying-rack-pink',
      name: '수세미·행주 건조랙 (핑크)',
      category: '주방·식기류',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-495-sponge-dishcloth-drying-rack-pink.jpg',
      short: '싱크대에 거는 수세미·행주 건조랙 — 7,900원 주방 정리.',
      points: [
        '수세미·행주 건조랙 겸 비누 받침대 · 제조사 키밍',
        '평점 5.0 (리뷰 1건)',
        '싱크대 옆 수세미·행주를 깔끔하게 건조',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수세미건조대', '행주걸이', '주방정리', '싱크대정리', '비누받침', '집들이', '주방·식기류', '7천원대'],
      optionGroups: [
        { label: '옵션', values: ['핑크'] }
      ]
    },
    {
      num: 496,
      id: 'sink-sponge-holder-cloth-hook',
      name: '주방 수세미 받침대·행주 걸이',
      category: '주방·식기류',
      price: 8900,
      original: 11100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-496-sink-sponge-holder-cloth-hook.jpg',
      short: '수세미·행주를 함께 거는 주방 수납 정리대 — 8,900원.',
      points: [
        '수세미 받침대 + 행주 걸이 수납 정리대 · 제조사 키밍',
        '평점 5.0 (리뷰 1건)',
        '싱크대 주변을 깔끔하게 정리하는 수납',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['수세미받침', '행주걸이', '주방정리', '주방수납', '싱크대정리', '집들이', '주방·식기류', '7천원대'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 497,
      id: 'steel-towel-holder-kitchen',
      name: '스텐 주방 행주 걸이·키친타올 홀더',
      category: '주방·식기류',
      price: 7900,
      original: 9900,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-497-steel-towel-holder-kitchen.jpg',
      short: '스테인리스 스틸 주방 행주 걸이 겸 키친타올 홀더.',
      points: [
        '스텐 다용도 주방 행주 걸이 · 키친타올 홀더 · 제조사 키밍',
        '물기 없는 스테인리스 스틸 소재',
        '주방 벽면·싱크대 걸이 수납',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['행주걸이', '키친타올홀더', '주방정리', '스텐걸이', '싱크대정리', '집들이', '주방·식기류', '7천원대'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 498,
      id: 'mens-sports-crew-socks',
      name: '남성 스포츠 중목 양말 (키밍)',
      category: '의류·패션',
      price: 4900,
      original: 6100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-498-mens-sports-crew-socks.jpg',
      short: '운동·등산·골프에 좋은 남성 스포츠 중목 양말 — 평점 5.0 (리뷰 56).',
      points: [
        '남성 스포츠 중목 양말 · 제조사 중국 · 평점 5.0 (리뷰 56건)',
        '도톰한 중목으로 발목을 편안하게 잡아주는 양말',
        '운동·등산·일상용 데일리 양말',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['양말', '남성양말', '스포츠양말', '중목양말', '등산양말', '골프양말', '의류·패션'],
      optionGroups: [
        { label: '옵션', values: ['단품'] }
      ]
    },
    {
      num: 499,
      id: 'womens-basic-socks-5color',
      name: '여성 기본 양말 5컬러 (무압박)',
      category: '의류·패션',
      price: 4900,
      original: 6100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-499-womens-basic-socks-5color.jpg',
      short: '무압박 밴드로 편안한 여성 기본 양말 5컬러 — 4,900원.',
      points: [
        '여성 기본 양말 5컬러 · 무압박 밴드 · 제조사 그래',
        '발목을 조이지 않아 오래 신어도 편안한 양말',
        '학생·일상용 실속 양말',
        '중국 생산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['양말', '여성양말', '무압박양말', '기본양말', '5컬러', '의류·패션', '7천원대미만'],
      optionGroups: [
        { label: '옵션', values: ['5컬러'] }
      ]
    },
    {
      num: 500,
      id: 'gyobokmall-cotton-socks-7p',
      name: '교복몰 면 양말 7켤레 세트',
      category: '의류·패션',
      price: 12900,
      original: 16100,
      discount: 20,
      badge: 'NEW',
      badgeClass: 'new',
      image: 'assets/product-500-gyobokmall-cotton-socks-7p.jpg',
      short: '국내산 면 양말 7켤레 세트 — 사계절 데일리 양말.',
      points: [
        '면 양말 7켤레 세트 · 국내산 · 제조사 교복몰',
        '패션잡화(양말) · 제조국 대한민국',
        '학교·일상용 사계절 면 양말',
        '국내산 · 과세 상품',
        '낱개 구매 상품 / 5만원 이상 무료배송',
        '단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다.'
      ],
      keywords: ['양말', '면양말', '7켤레', '양말세트', '교복몰', '학생양말', '의류·패션'],
      optionGroups: [
        { label: '옵션', values: ['7켤레 랜덤'] }
      ]
    },
    {
      num: 501,
      id: 'matte-line-ceramic-vase',
      name: '피블케어 무광 라인 세라믹 대형 화병 38cm 화이트 46cm 블랙 도자기 꽃병',
      category: '홈 인테리어·오브제',
      price: 34900,
      original: 34900,
      discount: 0,
      badge: '해외구매대행',
      badgeClass: 'overseas',
      image: 'assets/product-501-matte-line-ceramic-vase.jpg',
      short: '조용히 방을 채우는 무광 라인 백자 도자기 화병 — 화이트 38cm 대형 · 블랙 46cm 특대형.',
      points: [
        '무광 라인 세라믹 대형 화병 — 화이트 대형(높이 38cm × 밑지름 8cm) / 블랙 특대형(높이 46cm × 밑지름 9cm)',
        '소재: 백자(도자기) · 반수공·반기계 · 무광 라인 질감',
        '화병 1개 · 종이박스 포장 (배송 박스 기준 16×15.5×45.5cm / 18×18×54cm)',
        '해외구매대행 상품 · 원산지 중국 · 배송 영업일 10~15일 (결제일 기준)',
        '개인통관고유부호(P로 시작하는 13자리) 필수 입력',
        '불량·파손은 수령 후 7일 이내 무료 교환·환불 / 단순변심 반품은 왕복 국제배송비 고객 부담',
        'KC 인증·식약처 신고 대상 아님(장식용 화병) · 도자기 특성상 ±1~2cm 오차 가능',
        '과세 상품 · 50,000원 이상 무료배송(미만 3,000원)'
      ],
      keywords: ['대형화병', '도자기화병', '세라믹화병', '무광화병', '인테리어화병', '거실화병', '드라이플라워화병', '화이트화병', '블랙화병', '북유럽인테리어소품', '해외구매대행', '화병', '홈 인테리어·오브제'],
      optionGroups: [
        { label: '옵션', values: ['화이트 대형 (높이 38cm × 밑지름 8cm)', '블랙 특대형 (높이 46cm × 밑지름 9cm)'] }
      ],
      optionExtra: { '블랙 특대형 (높이 46cm × 밑지름 9cm)': 10000 },
      gallery: [
        { src: 'assets/product-501-main-02.jpg', alt: '화이트 대형 화병 — 콘솔 위 연출' },
        { src: 'assets/product-501-main-03.jpg', alt: '화이트 무광 화병 그룹 연출' },
        { src: 'assets/product-501-main-04.jpg', alt: '블랙 특대형 화병 — 꽃가지 연출' },
        { src: 'assets/product-501-main-05.jpg', alt: '화이트 대형 화병 — 거실장 위 생화 연출' },
        { src: 'assets/product-501-main-06.jpg', alt: '무광 라인 질감 클로즈업' },
        { src: 'assets/product-501-main-07.jpg', alt: '컬러 옵션 — 화이트 대형 38cm · 블랙 특대형 46cm' }
      ],
      detailFull: 'assets/product-501-detail-full.jpg',
      overseas: true,
      cert: 'KC 인증·식약처 신고 대상 아님(장식용 화병)'
    },
    {
      num: 502,
      id: 'macrame-cotton-basket',
      name: '피블케어 마크라메 코튼 로프 수납 바구니 3종 세트 라지 33cm 북유럽 정리함',
      category: '홈 인테리어·오브제',
      price: 29900,
      original: 29900,
      discount: 0,
      badge: '해외구매대행',
      badgeClass: 'overseas',
      image: 'assets/product-502-macrame-cotton-basket.jpg',
      short: '손으로 엮은 면 로프 마크라메 수납 바구니 — 대형 1개 + 소형 2개, 총 3개입 세트.',
      points: [
        '라지 3종 세트 — 대형 33×23×10.5cm 1개 + 소형 21×14×9cm 2개 (총 3개입)',
        '소재: 면 로프 · 마크라메 수공 직조 · 안감 패브릭 내장 / 손잡이 없는 직조형',
        '컬러: 아이보리 · 그레이 · 린넨 베이지 (옵션 선택 불가, 기본 아이보리 기준)',
        '해외구매대행 상품 · 원산지 중국 · 배송 영업일 10~15일 (결제일 기준)',
        '개인통관고유부호(P로 시작하는 13자리) 필수 입력',
        '무게: 공급사 표기 약 800g · 세트별 상세 무게 확인 중',
        '불량·파손은 수령 후 7일 이내 무료 교환·환불 / 단순변심 반품은 왕복 국제배송비 고객 부담',
        'KC 인증·식약처 신고 대상 아님(수납 바구니) · 수공 직조 특성상 ±1~2cm 오차 가능',
        '과세 상품 · 50,000원 이상 무료배송(미만 3,000원)'
      ],
      keywords: ['코튼로프바구니', '마크라메바구니', '수납바구니', '정리바구니', '북유럽수납함', '데스크정리함', '서랍정리바구니', '면바구니', '3종세트바구니', '인테리어수납소품', '해외구매대행', '바구니', '홈 인테리어·오브제'],
      optionGroups: [
        { label: '옵션', values: ['라지 3종 세트 (대형 33×23×10.5cm 1개 + 소형 21×14×9cm 2개)'] }
      ],
      gallery: [
        { src: 'assets/product-502-main-02.jpg', alt: '마크라메 바구니 3종 세트 — 안감 패브릭 연출' },
        { src: 'assets/product-502-main-03.jpg', alt: '마크라메 바구니 — 사선 직조 패턴 연출' },
        { src: 'assets/product-502-main-04.jpg', alt: '아이보리 바구니 3종 세트 연출' },
        { src: 'assets/product-502-main-05.jpg', alt: '그레이 바구니 3종 세트 연출' },
        { src: 'assets/product-502-main-06.jpg', alt: '라지 3종 세트 구성 — 대형 1개 + 소형 2개' }
      ],
      detailFull: 'assets/product-502-detail-full.jpg',
      overseas: true,
      cert: 'KC 인증·식약처 신고 대상 아님(수납 바구니)'
    },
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
  function optionExtra(p, opts) {
    if (!p || !p.optionExtra || !opts) return 0;
    var add = 0;
    Object.keys(opts).forEach(function (k) {
      var v = opts[k];
      if (v && p.optionExtra[v]) add += p.optionExtra[v];
    });
    return add;
  }
  function unitPrice(p, opts) { return p.price + optionExtra(p, opts); }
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

  /* v17: 카드·상세 배지는 BEST / NEW / 답례품 3종만 깔끔하게 노출 */
  function displayBadge(p) {
    if (!p) return null;
    if (p.badgeClass === 'overseas') return { label: '해외구매대행', cls: 'overseas' };
    if (p.badgeClass === 'best') return { label: 'BEST', cls: 'best' };
    if (p.tag === '답례품' || p.badge === '답례품') return { label: '답례품', cls: 'favor' };
    if (p.badgeClass === 'new') return { label: 'NEW', cls: 'new' };
    return null;
  }
  function badgeHtml(p) {
    var b = displayBadge(p);
    if (!b) return '';
    return '<span class="badge badge--' + b.cls + '">' + escapeHtml(b.label) + '</span>';
  }

  /* ------------------ 상태 ------------------ */
  var activeCategory = '전체';
  var activePrice = 'all';
  var PRICE_BANDS = [
    { key: 'all', label: '전체 가격', min: 0, max: Infinity },
    { key: 'under10', label: '1만원 이하', min: 0, max: 10000 },
    { key: '10to20', label: '1만~2만원대', min: 10001, max: 19999 },
    { key: '20to30', label: '2만~3만원대', min: 20000, max: 29999 },
    { key: 'over30', label: '3만원 이상', min: 30000, max: Infinity }
  ];
  function priceBand(key) {
    for (var i = 0; i < PRICE_BANDS.length; i++) { if (PRICE_BANDS[i].key === key) return PRICE_BANDS[i]; }
    return PRICE_BANDS[0];
  }
  var searchQuery = '';
  /* v17: 목적별 칩 필터 (개업선물 / 집들이 / 고객 답례품 / 7천원대 / 대량주문) */
  var activePurpose = null;
  var PURPOSES = {
    open: { label: '개업선물', note: '개업 축하·번창 기원 선물을 모았습니다.' },
    house: { label: '집들이', note: '집들이·이사 선물로 좋은 생활·주방 아이템을 모았습니다.' },
    favor: { label: '고객 답례품', note: '7,000원대부터 — 고객·방문 답례용 선물을 모았습니다.' },
    seven: { label: '7천원대', note: '7,000원~7,900원 사이 실속 선물입니다.' },
    bulk: { label: '대량주문', note: '1만원 이하 개업·방문선물 — 수량별 예상 금액은 <a href="#quote">맞춤 선물 추천 · 대량 주문 예상 금액 계산기</a>에서 확인하세요.' }
  };
  function hasKeyword(p, term) {
    var kws = p.keywords || [];
    for (var i = 0; i < kws.length; i++) { if (String(kws[i]).indexOf(term) !== -1) return true; }
    return false;
  }
  function matchPurpose(p, key) {
    if (!key || key === 'all') return true;
    if (key === 'open') {
      return p.category === '개업·방문선물' && p.tag !== '답례품' && (hasKeyword(p, '개업') || p.name.indexOf('개업') !== -1);
    }
    if (key === 'house') {
      return hasKeyword(p, '집들이') || p.name.indexOf('집들이') !== -1 || (p.short || '').indexOf('집들이') !== -1;
    }
    if (key === 'favor') {
      return p.tag === '답례품' || p.name.indexOf('답례품') !== -1;
    }
    if (key === 'seven') {
      return p.price >= 7000 && p.price <= 7999;
    }
    if (key === 'bulk') {
      return p.category === '개업·방문선물' && p.price <= 10000;
    }
    return true;
  }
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
        return { id: it.id, opts: it.opts || {}, qty: Math.min(MAX_QTY, Math.max(1, parseInt(it.qty, 10) || 1)) };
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
  var priceChips = $$('.price-chip');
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
  var orderPostcode = $('#orderPostcode');
  var orderAddress = $('#orderAddress');
  var orderAddressBtn = $('#orderAddressBtn');
  var orderAddressDetail = $('#orderAddressDetail');
  var orderAddressManual = $('#orderAddressManual');
  var postcodeLayer = $('#postcodeLayer');
  var postcodeMsg = $('#postcodeMsg');
  var orderMemo = $('#orderMemo');
  var orderConsent = $('#orderConsent');
  var orderError = $('#orderError');
  var orderStatus = $('#orderStatus');
  var copyOrderBtn = $('#copyOrderBtn');
  var smsOrderBtn = $('#smsOrderBtn');
  var toastEl = $('#toast');
  var cartBar = $('#cartBar');
  var cartBarOpen = $('#cartBarOpen');
  var cartBarClose = $('#cartBarClose');
  var cartBarCount = $('#cartBarCount');
  var portoneChannel = $('#portoneChannel');
  var portoneTestBtn = $('#portoneTestBtn');
  var payTestStatus = $('#payTestStatus');

  /* ------------------ 알림 메시지 ------------------ */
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

  /* ------------------ 장바구니 담기 피드백 바 ------------------ */
  var cartBarTimer = null;
  var cartBarHideTimer = null;
  function showCartBar() {
    if (!cartBar || !cartBarCount) return;
    clearTimeout(cartBarTimer);
    clearTimeout(cartBarHideTimer);
    cartBarCount.textContent = String(getCartCount());
    cartBar.hidden = false;
    void cartBar.offsetWidth;
    cartBar.classList.add('show');
    cartBarTimer = setTimeout(hideCartBar, 4500);
  }
  function hideCartBar() {
    if (!cartBar) return;
    clearTimeout(cartBarTimer);
    clearTimeout(cartBarHideTimer);
    cartBar.classList.remove('show');
    cartBarHideTimer = setTimeout(function () {
      if (!cartBar.classList.contains('show')) cartBar.hidden = true;
    }, 240);
  }

  /* ------------------ 상품 목록 ------------------ */
  function matchQuery(p, query) {
    var tokens = String(query).toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return true;
    var hay = norm([p.name, p.category, p.tag || '', p.short, p.badge, p.points.join(' '), (p.keywords || []).join(' ')].join(' '));
    return tokens.every(function (t) { return hay.indexOf(norm(t)) !== -1; });
  }

  // 표시 순서: '전체'·'개업·방문선물' 화면에서는 개업·방문선물 상품을 판매가 낮은 순으로 맨 앞에 배치
  function arrangeForDisplay(list) {
    if (activeCategory === '의류·패션' || activeCategory === '식품·명절선물' || activeCategory === '여행·캐리어') {
      return list.slice().sort(function (a, b) { return a.price - b.price || a.num - b.num; });
    }
    if (activeCategory === '전체' && activePrice !== 'all') {
      return list.slice().sort(function (a, b) { return a.price - b.price || a.num - b.num; });
    }
    if (activeCategory !== '전체' && activeCategory !== '개업·방문선물') return list;
    var gifts = list.filter(function (p) { return p.category === '개업·방문선물'; });
    var rest = list.filter(function (p) { return p.category !== '개업·방문선물'; });
    gifts.sort(function (a, b) { return a.price - b.price || a.num - b.num; });
    return gifts.concat(rest);
  }

  function getFiltered() {
    var band = priceBand(activePrice);
    var list = PRODUCTS.filter(function (p) {
      if (activeCategory !== '전체' && p.category !== activeCategory) return false;
      if (activePrice !== 'all' && (p.price < band.min || p.price > band.max)) return false;
      if (!matchPurpose(p, activePurpose)) return false;
      return matchQuery(p, searchQuery);
    });
    return arrangeForDisplay(list);
  }

  function cardHtml(p) {
    return '' +
      '<article class="card" id="product-' + p.num + '" data-id="' + p.id + '">' +
        '<button class="card-thumb" type="button" data-open-detail="' + p.id + '" aria-label="' + escapeHtml(p.name) + ' 상세 보기">' +
          '<img src="' + p.image + '" alt="' + escapeHtml(p.name) + '" loading="lazy" decoding="async" width="900" height="900">' +
          badgeHtml(p) +
        '</button>' +
        '<div class="card-body">' +
          '<span class="card-cat">' + escapeHtml(p.category) + (p.tag ? ' · ' + escapeHtml(p.tag) : '') + '</span>' +
          '<button class="card-name" type="button" data-open-detail="' + p.id + '">' + escapeHtml(p.name) + '</button>' +
          (p.discount > 0 ? '<div class="price-row">' +
            '<span class="price-off">' + p.discount + '%</span>' +
            '<span class="price-old">' + won(p.original) + '</span>' +
          '</div>' : '') +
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

    var pLabel = activePurpose && PURPOSES[activePurpose] ? PURPOSES[activePurpose].label : '';
    listTitle.textContent = activePurpose ? pLabel : (activeCategory === '전체' ? '전체 상품' : activeCategory);
    var bandLabel = activePrice === 'all' ? '' : ' · ' + escapeHtml(priceBand(activePrice).label);
    var scopeLabel = activePurpose ? escapeHtml(pLabel) : (activeCategory === '전체' ? '전체' : escapeHtml(activeCategory));
    var meta = '';
    if (searchQuery) {
      meta = '‘' + escapeHtml(searchQuery) + '’ 검색 결과' + (activePurpose ? ' · ' + escapeHtml(pLabel) : bandLabel) + ' <strong>' + list.length + '개</strong>';
    } else {
      meta = scopeLabel + bandLabel + ' <strong>' + list.length + '개</strong> 상품';
    }
    listMeta.innerHTML = meta;
    syncPurposeUI();
  }

  function syncPurposeUI() {
    $$('.purpose-chip').forEach(function (b) {
      var on = b.getAttribute('data-purpose') === activePurpose;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var note = $('#purposeNote');
    if (note) {
      if (activePurpose && PURPOSES[activePurpose]) {
        note.innerHTML = PURPOSES[activePurpose].note;
        note.hidden = false;
      } else {
        note.innerHTML = '';
        note.hidden = true;
      }
    }
  }

  function setPurpose(key) {
    activePurpose = key && PURPOSES[key] ? key : null;
    syncPurposeUI();
  }

  function setCategory(cat) {
    activeCategory = cat;
    catTabs.forEach(function (t) {
      var on = t.getAttribute('data-category') === cat;
      t.classList.toggle('active', on);
      t.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function setPrice(key) {
    activePrice = priceBand(key).key;
    priceChips.forEach(function (c) {
      var on = c.getAttribute('data-price') === activePrice;
      c.classList.toggle('active', on);
      c.setAttribute('aria-pressed', on ? 'true' : 'false');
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
    qty = Math.max(1, Math.min(MAX_QTY, parseInt(qty, 10) || 1));
    var item = { id: id, opts: opts || defaultOpts(p), qty: qty };
    var key = cartKey(item);
    var found = null;
    for (var i = 0; i < cart.length; i++) { if (cartKey(cart[i]) === key) { found = cart[i]; break; } }
    if (found) {
      found.qty = Math.min(MAX_QTY, found.qty + qty);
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
        cart[i].qty = Math.min(MAX_QTY, cart[i].qty + delta);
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
              '<span class="cart-price">' + won(unitPrice(p, ci.opts) * ci.qty) + '</span>' +
            '</div>' +
            '<button class="cart-remove" type="button" data-remove>삭제</button>' +
          '</div>' +
        '</div>';
    }).join('');

    var totals = calcTotals(entries.map(function (e) { return { price: unitPrice(e.p, e.ci.opts), qty: e.ci.qty }; }));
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
    hideCartBar();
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

    // v31: gallery가 있는 상품은 상세 이미지 썸네일(클릭 시 큰 이미지로 전환)
    var galleryHtml = '';
    if (p.gallery && p.gallery.length) {
      galleryHtml = '<div class="detail-thumbs" role="group" aria-label="상세 이미지">' +
        '<button type="button" class="detail-thumb active" data-src="' + p.image + '" data-alt="' + escapeHtml(p.name) + '" data-cap="대표 이미지 (클릭 시 크게 보기)" aria-pressed="true"><img src="' + p.image + '" alt="" loading="lazy" decoding="async"></button>' +
        p.gallery.map(function (g) {
          return '<button type="button" class="detail-thumb" data-src="' + g.src + '" data-alt="' + escapeHtml(g.alt || p.name) + '" data-cap="' + escapeHtml(g.alt || '상세 이미지') + ' (클릭 시 크게 보기)" aria-pressed="false"><img src="' + g.src + '" alt="" loading="lazy" decoding="async"></button>';
        }).join('') +
      '</div>';
    }

    // v31: 해외구매대행 상품 전용 안내
    var overseasBar = p.overseas ? '<div class="overseas-bar"><strong>해외구매대행</strong> · 개인통관고유부호 필수 · 영업일 10~15일 · 원산지 중국</div>' : '';

    var noticeHtml = p.overseas ?
      ('<div class="detail-notice detail-notice--overseas">' +
        '<h4>배송 · 통관 · 교환/반품 안내</h4>' +
        '<ul>' +
          '<li><strong>해외구매대행 상품</strong> — 중국 공급처에서 발송되어 결제일 기준 <strong>영업일 10~15일</strong> 소요됩니다. (토·일·공휴일 제외)</li>' +
          '<li class="warn">개인통관고유부호(P로 시작하는 13자리) 입력이 필수입니다. 미입력 시 통관·발송이 보류될 수 있습니다.</li>' +
          '<li>배송비: 50,000원 이상 무료배송 · 50,000원 미만 3,000원</li>' +
          '<li>교환·반품: 불량·파손은 수령 후 7일 이내 무료 교환·환불 / 단순변심 반품은 왕복 국제배송비 고객 부담</li>' +
          '<li>원산지 중국 · 수입·판매 피블케어 · ' + escapeHtml(p.cert || '') + '</li>' +
          '<li>결제: 무통장 입금(계좌번호는 주문 접수 후 문자 안내) · 카드결제는 테스트 모드만 운영 중(실결제 안 됨)</li>' +
        '</ul>' +
      '</div>') :
      ('<div class="detail-notice">' +
        '<h4>배송 · 교환/반품 안내</h4>' +
        '<ul>' +
          '<li>배송비: 50,000원 이상 무료배송 · 50,000원 미만 3,000원</li>' +
          '<li>출고: 평일 오후 2시 이전 주문 확인 시 당일 출고 (주말·공휴일 제외)</li>' +
          '<li class="warn">단순변심 반품은 수령 후 7일 이내 가능하며, 왕복 배송비 6,000원은 고객 부담입니다. 불량·오배송은 배송비 없이 교환·환불해 드립니다. 의류·신발 상품(패딩·후드티·맨투맨·플리스·수면잠옷·내의·바지·넥워머·신발)은 왕복 반품비 6,000원이 발생합니다. 식품(벌꿀·한과·쌀·김·미역·소금)은 단순변심 반품 시 공급사 반품비가 청구될 수 있습니다.</li>' +
          '<li>결제: 무통장 입금(계좌번호는 주문 접수 후 문자 안내) · 카드결제는 테스트 모드만 운영 중(실결제 안 됨)</li>' +
        '</ul>' +
      '</div>');

    var detailFullHtml = p.detailFull ?
      ('<section class="detail-full" aria-label="상세페이지">' +
        '<div class="detail-full-head"><h3>상세페이지</h3><a href="' + p.detailFull + '" target="_blank" rel="noopener">원본 크게 보기 ↗</a></div>' +
        '<div class="detail-full-view"><a href="' + p.detailFull + '" target="_blank" rel="noopener" aria-label="상세페이지 원본 크게 보기"><img src="' + p.detailFull + '" alt="' + escapeHtml(p.name) + ' 상세페이지" loading="lazy" decoding="async"></a></div>' +
      '</section>') : '';

    detailContent.innerHTML = '' +
      '<div class="detail-grid">' +
        '<div class="detail-media">' +
          '<div class="detail-img" id="detailImgBox"><img id="detailMainImg" src="' + p.image + '" alt="' + escapeHtml(p.name) + '" loading="lazy" decoding="async" width="900" height="900"></div>' +
          galleryHtml +
          '<p class="img-caption" id="detailImgCaption">대표 연출 이미지</p>' +
        '</div>' +
        '<div class="detail-info">' +
          (displayBadge(p) ? '<span class="badge badge--' + displayBadge(p).cls + ' detail-badge">' + escapeHtml(displayBadge(p).label) + '</span>' : '') +
          '<p class="detail-cat">' + escapeHtml(p.category) + (p.tag ? ' · ' + escapeHtml(p.tag) : '') + '</p>' +
          '<h2 id="detailName">' + escapeHtml(p.name) + '</h2>' +
          '<p class="detail-short">' + escapeHtml(p.short) + '</p>' +
          overseasBar +
          '<div class="detail-price">' +
            (p.discount > 0 ? '<div class="price-row"><span class="price-off">' + p.discount + '%</span><span class="price-old">' + won(p.original) + '</span></div>' : '') +
            '<div class="price-now" id="detailPriceNow">' + priceHtml(p.price) + '</div>' +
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
          noticeHtml +
        '</div>' +
      '</div>' +
      detailFullHtml +
      '<div class="detail-footer">' +
        '<div class="detail-actions">' +
          '<button type="button" class="btn btn-outline" id="detailAddCart">장바구니 담기</button>' +
          '<button type="button" class="btn btn-primary" id="detailBuyNow">바로 주문</button>' +
        '</div>' +
      '</div>';

    // v31: 상세 이미지 갤러리 — 썸네일 클릭 시 큰 이미지로 전환, 이미지 클릭 시 새 창에서 원본 크게 보기
    if (p.gallery && p.gallery.length) {
      var mainImg = $('#detailMainImg', detailContent);
      var imgBox = $('#detailImgBox', detailContent);
      var imgCap = $('#detailImgCaption', detailContent);
      $$('.detail-thumb', detailContent).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var src = btn.getAttribute('data-src');
          mainImg.src = src;
          mainImg.alt = btn.getAttribute('data-alt') || p.name;
          imgBox.classList.toggle('detail-img--contain', src !== p.image);
          if (imgCap) imgCap.textContent = btn.getAttribute('data-cap') || '대표 연출 이미지';
          $$('.detail-thumb', detailContent).forEach(function (b) {
            var on = b === btn;
            b.classList.toggle('active', on);
            b.setAttribute('aria-pressed', on ? 'true' : 'false');
          });
        });
      });
      imgBox.addEventListener('click', function () {
        if (mainImg && mainImg.src) window.open(mainImg.src, '_blank', 'noopener');
      });
    }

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
        refreshQty();
      });
    });

    function refreshQty() {
      var qt = $('#detailQty', detailContent);
      var lt = $('#detailLineTotal', detailContent);
      if (qt) qt.textContent = String(detailState.qty);
      if (lt) lt.textContent = won(unitPrice(p, detailState.sel) * detailState.qty);
      var pn = $('#detailPriceNow', detailContent);
      if (pn) pn.innerHTML = priceHtml(unitPrice(p, detailState.sel));
      var dec = $('#detailQtyDec', detailContent);
      if (dec) dec.disabled = detailState.qty <= 1;
    }
    $('#detailQtyDec', detailContent).addEventListener('click', function () {
      if (detailState.qty > 1) detailState.qty -= 1;
      refreshQty();
    });
    $('#detailQtyInc', detailContent).addEventListener('click', function () {
      if (detailState.qty < MAX_QTY) detailState.qty += 1;
      refreshQty();
    });
    refreshQty();

    $('#detailAddCart', detailContent).addEventListener('click', function () {
      addToCart(p.id, Object.assign({}, detailState.sel), detailState.qty);
      closeModal(detailModal);
      showCartBar();
    });

    $('#detailBuyNow', detailContent).addEventListener('click', function () {
      var item = {
        id: p.id,
        name: p.name,
        optText: optionText(detailState.sel),
        price: unitPrice(p, detailState.sel),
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
    [orderName, orderPhone, orderPostcode, orderAddress, orderAddressDetail, orderConsent].forEach(function (el) { el.classList.remove('invalid'); });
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
    var postcode = orderPostcode.value.trim();
    var baseAddr = orderAddress.value.trim();
    var detailAddr = orderAddressDetail.value.trim();
    var address = [baseAddr, detailAddr].filter(Boolean).join(' ');
    if (postcode && address) address = '[' + postcode + '] ' + address;
    address = address || '(미입력)';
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
    lines.push('(카드결제는 테스트 모드만 운영 중 · 실결제 안 됨)');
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

  /* ------------------ 맞춤 선물 추천 · 대량 주문 예상 금액 계산기 ------------------ */
  var QUOTE_MAX_RESULTS = 6;
  var QUOTE_PHONE = SMS_PHONE;
  var IS_IOS = (function () {
    var ua = navigator.userAgent || '';
    return /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  })();
  var QUOTE_BUDGETS = [0, 12000, 15000, 20000, 25000];

  // 목적·업종별 추천 기준: 카테고리 가중치(cats) + 상품명·한줄설명 키워드 가중치(boost)
  // boost는 [가중치, [키워드...]] 형태이며, 긴 키워드부터 한 번씩만 매칭한다.
  var QUOTE_NEG_WINTER = ['차량', '트렁크', '세차', '충전기', '시거잭', '넥워머', '장갑', '수면양말', '방한화', '패딩', '기모', '후리스', '잠옷', '목폴라', '니트', '조거', '맨투맨', '후드'];
  var QUOTE_PURPOSES = {
    open: {
      label: '개업·이전',
      cats: { '개업·방문선물': 10, '주방·식기류': 6, '수납·리빙박스': 4, '생활·휴지·세제': 4, '의류·패션': -10, '겨울의류·방한': -10, '차량용품': -10, '자동차충전기': -10, '유아·아동용품': -15, '신발·방한화': -10 },
      boost: [
        [12, ['액막이', '소코뚜레', '명태']],
        [8, ['디퓨저', '캔들', '향초', '다기', '무드등']],
        [5, ['집들이', '이사', '한과', '유과']],
        [3, ['수건', '타올', '머그컵', '머그', '텀블러', '보온병', '그릇', '식기', '냄비', '프라이팬', '수저', '찬기']],
        [2, ['주방세제', '키친타올', '핸드크림', '핸드워시', '우산', '행주', '오븐장갑', '에코백', '볼펜', '리빙박스', '정리함']],
        [-15, QUOTE_NEG_WINTER]
      ]
    },
    visit: {
      label: '방문·영업 답례',
      cats: { '개업·방문선물': 10, '생활·휴지·세제': 4, '주방·식기류': 3, '수납·리빙박스': 2, '의류·패션': -10, '겨울의류·방한': -10, '차량용품': -10, '자동차충전기': -10, '유아·아동용품': -15, '신발·방한화': -10 },
      boost: [
        [8, ['답례']],
        [6, ['사은', '판촉', '단체']],
        [5, ['핸드크림', '핸드워시', '수건', '타올', '행주', '키친타올', '물티슈', '티슈', '한과', '유과', '우산', '텀블러', '볼펜', '에코백', '보조배터리', '손거울', '거치대']],
        [-15, QUOTE_NEG_WINTER]
      ]
    },
    office: {
      label: '병원·학원·사무실',
      cats: { '개업·방문선물': 8, '생활·휴지·세제': 5, '주방·식기류': 4, '수납·리빙박스': 3, '의류·패션': -8, '겨울의류·방한': -8, '차량용품': -8, '자동차충전기': -5, '유아·아동용품': -12, '신발·방한화': -10 },
      boost: [
        [12, ['볼펜', '보조배터리', '칫솔살균기']],
        [9, ['사무', '거치대', '가습기', '무드등', '손거울']],
        [6, ['텀블러', '머그컵', '머그', '핸드크림', '핸드워시', '우산', '물티슈', '티슈', '키친타올']],
        [3, ['수건', '타올', '담요', '세제', '화장지', '행주', '에코백']],
        [2, ['답례', '사은', '판촉']],
        [-15, QUOTE_NEG_WINTER]
      ]
    },
    home: {
      label: '가정·실용 선물',
      cats: { '생활·휴지·세제': 10, '주방·식기류': 10, '수납·리빙박스': 9, '개업·방문선물': 6, '의류·패션': 4, '겨울의류·방한': 4, '차량용품': 4, '자동차충전기': 3, '신발·방한화': 2, '유아·아동용품': -12 },
      boost: [
        [5, ['화장지', '휴지', '티슈', '물티슈', '세제', '김치통', '밀폐용기', '반찬통', '냄비', '프라이팬', '궁중팬', '그릇', '식기', '수저', '조리도구', '머그', '리빙박스', '수납', '정리함', '행주', '키친타올', '오븐장갑', '담요', '수건', '양말', '잠옷', '내의', '장갑', '넥워머', '방한화', '슬리퍼', '로퍼', '충전기', '케이블', '디퓨저', '방향제', '트렁크', '성에', '세차', '지퍼백', '장바구니', '에코백', '거치대']],
        [2, ['주방', '생활']],
        [-15, ['아동', '키즈', '유아', '아기', '턱받이', '자석블럭', '말랑이', '버블건']]
      ]
    }
  };

  var quoteSection = $('#quote');
  var quoteGrid = $('#quoteGrid');
  var quoteEmpty = $('#quoteEmpty');
  var quoteEmptyText = $('#quoteEmptyText');
  var quoteSummary = $('#quoteSummary');
  var quoteQtyInput = $('#quoteQty');
  var quoteQtyDec = $('#quoteQtyDec');
  var quoteQtyInc = $('#quoteQtyInc');
  var quoteRelaxBtn = $('#quoteRelaxBtn');
  var quoteState = { purpose: 'open', budget: 0, qty: 1 };

  function quoteScore(p, cfg) {
    var s = cfg.cats[p.category] || 0;
    var hay = norm(p.name + ' ' + p.short);
    cfg.boost.forEach(function (rule) {
      var w = rule[0];
      var terms = rule[1].slice().sort(function (a, b) { return b.length - a.length; });
      for (var i = 0; i < terms.length; i++) {
        var t = norm(terms[i]);
        var idx = hay.indexOf(t);
        if (idx !== -1) {
          s += w;
          var filler = '';
          for (var k = 0; k < t.length; k++) filler += '\u0000';
          hay = hay.slice(0, idx) + filler + hay.slice(idx + t.length);
        }
      }
    });
    return s;
  }

  function quoteRecommend(purpose, budget) {
    var cfg = QUOTE_PURPOSES[purpose] || QUOTE_PURPOSES.open;
    var scored = [];
    PRODUCTS.forEach(function (p) {
      if (budget > 0 && p.price > budget) return;
      var s = quoteScore(p, cfg);
      if (s > 0) scored.push({ p: p, s: s });
    });
    scored.sort(function (a, b) { return b.s - a.s || a.p.price - b.p.price || a.p.num - b.p.num; });
    var top = scored.slice(0, QUOTE_MAX_RESULTS);
    // 표시는 판매가 낮은 순
    top.sort(function (a, b) { return a.p.price - b.p.price || a.p.num - b.p.num; });
    return top.map(function (x) { return x.p; });
  }

  function quoteTotals(p, qty) {
    var subtotal = p.price * qty;
    var shipping = subtotal >= FREE_SHIP_THRESHOLD ? 0 : SHIPPING_FEE;
    return { subtotal: subtotal, shipping: shipping, total: subtotal + shipping };
  }

  function quoteNextBudget(b) {
    if (b === 0) return 0;
    for (var i = 0; i < QUOTE_BUDGETS.length; i++) {
      if (QUOTE_BUDGETS[i] > b) return QUOTE_BUDGETS[i];
    }
    return 0;
  }

  function quoteLines(p, qty, mode) {
    var t = quoteTotals(p, qty);
    var cfg = QUOTE_PURPOSES[quoteState.purpose] || QUOTE_PURPOSES.open;
    var lines = [];
    lines.push(mode === 'sms' ? '[피블케어 대량 주문 문의]' : '[피블케어 대량 주문 안내]');
    lines.push('상품: ' + p.name);
    lines.push('목적: ' + cfg.label);
    lines.push('수량: ' + qty + '개');
    lines.push('1개당: ' + won(p.price));
    lines.push('상품 합계: ' + won(t.subtotal));
    lines.push('배송비: ' + (t.shipping === 0 ? '무료 (50,000원 이상 무료배송)' : won(t.shipping) + ' (50,000원 미만)'));
    lines.push('예상 총액: ' + won(t.total));
    lines.push('문의: 피블케어 010-4030-0001');
    return lines.join('\n');
  }

  function quoteSmsHref(p) {
    return 'sms:' + QUOTE_PHONE + (IS_IOS ? '&' : '?') + 'body=' + encodeURIComponent(quoteLines(p, quoteState.qty, 'sms'));
  }

  function quoteCardHtml(p) {
    var qty = quoteState.qty;
    var t = quoteTotals(p, qty);
    var free = t.shipping === 0;
    var shipTag = free
      ? '<span class="q-ship q-ship--free">무료배송</span><span class="q-ship-note">50,000원 이상 무료배송</span>'
      : '<span class="q-ship q-ship--paid">+' + won(SHIPPING_FEE) + '</span><span class="q-ship-note">무료배송까지 ' + won(FREE_SHIP_THRESHOLD - t.subtotal) + ' 남음</span>';
    return '' +
      '<article class="q-card" data-qid="' + escapeHtml(p.id) + '">' +
        '<button class="q-thumb" type="button" data-quote-detail="' + escapeHtml(p.id) + '" aria-label="' + escapeHtml(p.name) + ' 상세 보기">' +
          '<img src="' + escapeHtml(p.image) + '" alt="' + escapeHtml(p.name) + '" loading="lazy" decoding="async" width="900" height="900">' +
        '</button>' +
        '<span class="q-cat">' + escapeHtml(p.category) + '</span>' +
        '<h3 class="q-name">' + escapeHtml(p.name) + '</h3>' +
        '<div class="q-unit"><span>1개당</span><strong>' + won(p.price) + '</strong></div>' +
        '<dl class="q-calc">' +
          '<div><dt>수량</dt><dd>' + qty + '개</dd></div>' +
          '<div><dt>상품 합계</dt><dd>' + won(t.subtotal) + '</dd></div>' +
          '<div><dt>배송비</dt><dd>' + (free ? '무료' : won(t.shipping)) + '</dd></div>' +
          '<div class="q-total-row"><dt>예상 총액</dt><dd>' + won(t.total) + '</dd></div>' +
        '</dl>' +
        '<div class="q-ship-line">' + shipTag + '</div>' +
        '<div class="q-actions">' +
          '<button type="button" class="btn btn-primary q-btn-add" data-qadd="' + escapeHtml(p.id) + '">수량 담아 장바구니</button>' +
          '<a class="btn q-btn-sms" data-qsms="' + escapeHtml(p.id) + '" href="' + escapeHtml(quoteSmsHref(p)) + '">문자로 문의하기</a>' +
          '<button type="button" class="btn q-btn-copy" data-qcopy="' + escapeHtml(p.id) + '">예상 금액 복사</button>' +
        '</div>' +
      '</article>';
  }

  function quoteSummaryHtml(count) {
    var cfg = QUOTE_PURPOSES[quoteState.purpose];
    var budgetTxt = quoteState.budget === 0 ? '제한 없음' : won(quoteState.budget) + ' 이하';
    var base = '<strong>' + escapeHtml(cfg.label) + '</strong> · 1개당 예산 <strong>' + escapeHtml(budgetTxt) + '</strong> · <strong>' + quoteState.qty + '개</strong> 기준';
    if (count > 0) return base + ' — 조건에 맞는 상품 <strong>' + count + '종</strong>';
    return base + ' — 조건에 맞는 상품이 없습니다';
  }

  function syncQuoteChips() {
    if (!quoteSection) return;
    $$('[data-qpurpose]', quoteSection).forEach(function (b) {
      var on = b.getAttribute('data-qpurpose') === quoteState.purpose;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('[data-qbudget]', quoteSection).forEach(function (b) {
      var on = parseInt(b.getAttribute('data-qbudget'), 10) === quoteState.budget;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $$('[data-qqty]', quoteSection).forEach(function (b) {
      var on = parseInt(b.getAttribute('data-qqty'), 10) === quoteState.qty;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }

  function renderQuote() {
    if (!quoteGrid) return;
    var list = quoteRecommend(quoteState.purpose, quoteState.budget);
    quoteSummary.innerHTML = quoteSummaryHtml(list.length);
    if (!list.length) {
      quoteGrid.innerHTML = '';
      quoteGrid.hidden = true;
      quoteEmpty.hidden = false;
      var next = quoteNextBudget(quoteState.budget);
      quoteRelaxBtn.textContent = next === 0 ? '전체 예산으로 보기' : '예산 한 단계 넓히기 (' + won(next) + ' 이하)';
      if (quoteEmptyText) {
        quoteEmptyText.textContent = quoteState.budget === 0
          ? '다른 목적·업종을 선택하시면 더 많은 선물을 추천해 드립니다.'
          : '예산을 조금 넓히거나 다른 목적을 선택해 보세요.';
      }
      return;
    }
    quoteEmpty.hidden = true;
    quoteGrid.hidden = false;
    quoteGrid.innerHTML = list.map(quoteCardHtml).join('');
  }

  function setQuoteQty(q, opts) {
    var n = parseInt(q, 10);
    if (!n || n < 1) n = 1;
    if (n > MAX_QTY) n = MAX_QTY;
    quoteState.qty = n;
    if (!(opts && opts.fromInput) && quoteQtyInput) quoteQtyInput.value = String(n);
    syncQuoteChips();
    renderQuote();
  }

  function setQuoteBudget(b) {
    quoteState.budget = b;
    syncQuoteChips();
    renderQuote();
  }

  function initQuote() {
    if (!quoteSection) return;
    syncQuoteChips();
    renderQuote();

    // 계산기 섹션 클릭 (이벤트 위임)
    quoteSection.addEventListener('click', function (e) {
      var purposeBtn = e.target.closest('[data-qpurpose]');
      if (purposeBtn) {
        var pv = purposeBtn.getAttribute('data-qpurpose');
        if (QUOTE_PURPOSES[pv]) {
          quoteState.purpose = pv;
          syncQuoteChips();
          renderQuote();
        }
        return;
      }
      var budgetBtn = e.target.closest('[data-qbudget]');
      if (budgetBtn) {
        setQuoteBudget(parseInt(budgetBtn.getAttribute('data-qbudget'), 10) || 0);
        return;
      }
      var qtyBtn = e.target.closest('[data-qqty]');
      if (qtyBtn) {
        setQuoteQty(parseInt(qtyBtn.getAttribute('data-qqty'), 10) || 1);
        return;
      }
      var addBtn = e.target.closest('[data-qadd]');
      if (addBtn) {
        var ap = findProduct(addBtn.getAttribute('data-qadd'));
        if (!ap) return;
        addToCart(ap.id, defaultOpts(ap), quoteState.qty);
        showCartBar();
        return;
      }
      var copyBtn = e.target.closest('[data-qcopy]');
      if (copyBtn) {
        var cp = findProduct(copyBtn.getAttribute('data-qcopy'));
        if (!cp) return;
        copyText(quoteLines(cp, quoteState.qty, 'copy')).then(function (ok) {
          showToast(ok ? '예상 금액 요약이 복사되었습니다 ✓' : '복사에 실패했습니다. 예상 금액 요약을 직접 선택해 주세요.');
        });
        return;
      }
      var smsLink = e.target.closest('[data-qsms]');
      if (smsLink) {
        var sp = findProduct(smsLink.getAttribute('data-qsms'));
        if (sp) smsLink.setAttribute('href', quoteSmsHref(sp));
        return;
      }
      var detailBtn = e.target.closest('[data-quote-detail]');
      if (detailBtn) {
        openDetail(detailBtn.getAttribute('data-quote-detail'));
        return;
      }
    });

    if (quoteQtyInput) {
      quoteQtyInput.addEventListener('input', function () {
        var raw = quoteQtyInput.value.replace(/[^0-9]/g, '');
        if (raw !== quoteQtyInput.value) quoteQtyInput.value = raw;
        if (raw === '') {
          $$('[data-qqty]', quoteSection).forEach(function (b) {
            b.classList.remove('active');
            b.setAttribute('aria-pressed', 'false');
          });
          return;
        }
        var n = parseInt(raw, 10);
        if (n > MAX_QTY) { n = MAX_QTY; quoteQtyInput.value = String(MAX_QTY); }
        if (n < 1) { n = 1; quoteQtyInput.value = '1'; }
        setQuoteQty(n, { fromInput: true });
      });
      quoteQtyInput.addEventListener('blur', function () {
        if (quoteQtyInput.value.replace(/[^0-9]/g, '') === '') {
          quoteQtyInput.value = String(quoteState.qty);
          syncQuoteChips();
        }
      });
      quoteQtyInput.addEventListener('keydown', function (e) {
        if (e.key === 'Enter') { e.preventDefault(); quoteQtyInput.blur(); }
      });
    }
    if (quoteQtyDec) quoteQtyDec.addEventListener('click', function () { setQuoteQty(quoteState.qty - 1); });
    if (quoteQtyInc) quoteQtyInc.addEventListener('click', function () { setQuoteQty(quoteState.qty + 1); });
    if (quoteRelaxBtn) quoteRelaxBtn.addEventListener('click', function () {
      setQuoteBudget(quoteNextBudget(quoteState.budget));
    });

    // 히어로 '맞춤 추천 · 예상 금액' 진입 버튼 → 계산기 섹션으로 부드럽게 이동
    $$('[data-jump-quote]').forEach(function (link) {
      link.addEventListener('click', function (e) {
        e.preventDefault();
        quoteSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        if (window.history && history.replaceState) {
          try { history.replaceState(null, '', '#quote'); } catch (err) {}
        }
      });
    });
  }

  /* ------------------ 이벤트 바인딩 ------------------ */
  // 장바구니 담기 피드백 바
  if (cartBarOpen) cartBarOpen.addEventListener('click', function () { hideCartBar(); openCart(); });
  if (cartBarClose) cartBarClose.addEventListener('click', hideCartBar);

  // 모바일 카테고리 탭: 우측 페이드·화살표 힌트 (끝까지 스크롤하면 사라짐)
  var catNav = $('.cat-nav');
  var catNavInner = $('.cat-nav-inner');
  function syncCatNavFade() {
    if (!catNav || !catNavInner) return;
    var atEnd = catNavInner.scrollLeft + catNavInner.clientWidth >= catNavInner.scrollWidth - 2;
    catNav.classList.toggle('is-end', atEnd);
  }
  if (catNavInner) {
    catNavInner.addEventListener('scroll', syncCatNavFade, { passive: true });
    window.addEventListener('resize', syncCatNavFade);
    syncCatNavFade();
  }

  // 카테고리 탭
  catTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      setPurpose(null);
      setCategory(tab.getAttribute('data-category'));
      renderProducts();
      scrollToProducts();
    });
  });

  // 가격대 칩 (카테고리 탭과 AND 조합)
  priceChips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      setPurpose(null);
      setPrice(chip.getAttribute('data-price'));
      renderProducts();
      scrollToProducts();
    });
  });

  // v17: 목적별 칩 (클릭 시 실제 상품 목록 필터링)
  $$('.purpose-chip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-purpose');
      if (activePurpose === key) {
        setPurpose(null);
      } else {
        clearSearch();
        setCategory('전체');
        setPrice('all');
        setPurpose(key);
      }
      renderProducts();
      scrollToProducts();
    });
  });

  // v17: 히어로 '답례품 보러가기' → 고객 답례품 필터로 이동
  $$('[data-purpose-jump]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-purpose-jump');
      clearSearch();
      setCategory('전체');
      setPrice('all');
      setPurpose(key);
      renderProducts();
      scrollToProducts();
    });
  });

  // v17: 히어로 대표 선물 3종 → 상세 모달
  $$('[data-hero-detail]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openDetail(btn.getAttribute('data-hero-detail'));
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
      showCartBar();
    }
  });

  // 히어로 카테고리 바로가기
  $$('[data-jump-category]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      clearSearch();
      setPurpose(null);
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
      setPrice('all');
      setPurpose(null);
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
        price: unitPrice(e.p, e.ci.opts),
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

  // 주소 검색 (다음/카카오 우편번호)
  var POSTCODE_SCRIPT = 'https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js';
  var postcodeLoading = null;
  function loadPostcodeScript(cb) {
    if (window.daum && window.daum.Postcode) { cb(true); return; }
    if (postcodeLoading) { postcodeLoading.push(cb); return; }
    postcodeLoading = [cb];
    var sc = document.createElement('script');
    sc.src = POSTCODE_SCRIPT;
    sc.async = true;
    sc.onload = function () {
      var cbs = postcodeLoading || []; postcodeLoading = null;
      cbs.forEach(function (fn) { fn(!!(window.daum && window.daum.Postcode)); });
    };
    sc.onerror = function () {
      var cbs = postcodeLoading || []; postcodeLoading = null;
      cbs.forEach(function (fn) { fn(false); });
    };
    document.head.appendChild(sc);
  }
  function unlockAddressFields() {
    orderPostcode.readOnly = false;
    orderAddress.readOnly = false;
    if (orderPostcode) orderPostcode.placeholder = '우편번호 직접 입력';
    if (orderAddress) orderAddress.placeholder = '도로명 주소를 직접 입력해 주세요';
    if (postcodeMsg) postcodeMsg.hidden = true;
  }
  function showPostcodeError(msg) {
    if (postcodeMsg) {
      postcodeMsg.textContent = msg;
      postcodeMsg.hidden = false;
    }
    unlockAddressFields();
    orderAddress.focus();
  }
  function openPostcode() {
    loadPostcodeScript(function (ok) {
      if (!ok) {
        showPostcodeError('주소 검색을 불러오지 못했습니다. 주소를 직접 입력해 주세요.');
        return;
      }
      if (postcodeMsg) postcodeMsg.hidden = true;
      postcodeLayer.hidden = false;
      postcodeLayer.innerHTML = '';
      try {
        new window.daum.Postcode({
          oncomplete: function (data) {
            var addr = data.roadAddress || data.jibunAddress || data.address || '';
            if (data.buildingName && data.roadAddress) addr += ' (' + data.buildingName + ')';
            orderPostcode.value = data.zonecode || '';
            orderAddress.value = addr;
            orderPostcode.classList.remove('invalid');
            orderAddress.classList.remove('invalid');
            postcodeLayer.hidden = true;
            postcodeLayer.innerHTML = '';
            if (orderState) { orderError.hidden = true; orderStatus.hidden = true; }
            updateSmsLink();
            orderAddressDetail.focus();
          },
          onclose: function () {
            postcodeLayer.hidden = true;
            postcodeLayer.innerHTML = '';
          },
          width: '100%',
          height: '100%',
          maxSuggestItems: 5
        }).embed(postcodeLayer);
      } catch (err) {
        postcodeLayer.hidden = true;
        postcodeLayer.innerHTML = '';
        showPostcodeError('주소 검색을 열지 못했습니다. 주소를 직접 입력해 주세요.');
      }
    });
  }
  if (orderAddressBtn) {
    orderAddressBtn.addEventListener('click', openPostcode);
  }
  if (orderAddressManual) {
    orderAddressManual.addEventListener('click', function () {
      unlockAddressFields();
      if (!orderAddress.value.trim()) orderAddress.focus();
    });
  }

  // 주문서 입력 시 SMS 링크 갱신
  [orderName, orderPhone, orderPostcode, orderAddress, orderAddressDetail, orderMemo].forEach(function (el) {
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

  /* ------------------ 포트원(PortOne) 테스트 결제 — PG 입점 심사용 · 실결제 안 됨 ------------------ */
  var portoneSdkLoading = null;
  function loadPortOneSdk(cb) {
    if (window.PortOne && typeof window.PortOne.requestPayment === 'function') { if (cb) cb(null); return; }
    if (portoneSdkLoading) { if (cb) portoneSdkLoading.push(cb); return; }
    portoneSdkLoading = cb ? [cb] : [];
    var done = false;
    function finish(err) {
      if (done) return;
      done = true;
      var cbs = portoneSdkLoading || [];
      portoneSdkLoading = null;
      cbs.forEach(function (fn) { if (fn) fn(err); });
    }
    var sc = document.createElement('script');
    sc.src = PORTONE_TEST.sdkUrl;
    sc.async = true;
    sc.onload = function () {
      if (window.PortOne && typeof window.PortOne.requestPayment === 'function') finish(null);
      else finish(new Error('sdk_unavailable'));
    };
    sc.onerror = function () { finish(new Error('sdk_load_failed')); };
    document.head.appendChild(sc);
  }
  function setPayTestStatus(msg, isError) {
    if (!payTestStatus) return;
    if (!msg) { payTestStatus.hidden = true; payTestStatus.textContent = ''; payTestStatus.classList.remove('is-error'); return; }
    payTestStatus.textContent = msg;
    payTestStatus.classList.toggle('is-error', !!isError);
    payTestStatus.hidden = false;
  }
  function newPortonePaymentId() {
    return 'piblecare-test-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }
  function openPortoneTestPayment() {
    if (!orderState) return;
    var chKey = portoneChannel ? portoneChannel.value : 'kg';
    var ch = PORTONE_TEST.channels[chKey] || PORTONE_TEST.channels.kg;
    var st = orderState;
    var first = st.items[0] || { name: '피블케어 주문' };
    var payName = st.items.length > 1 ? first.name + ' 외 ' + (st.items.length - 1) + '건' : first.name;
    payName = String(payName).slice(0, 100);
    var paymentId = newPortonePaymentId();

    // 주문서에 입력한 정보가 있으면 그대로 고객 정보로 전달한다(테스트 채널 · 실결제 안 됨).
    // KG이니시스 V2 일반결제는 구매자 이메일·이름·휴대폰 번호가 필수라, 입력값이 없으면 테스트 기본값을 넣는다.
    // 휴대폰 형식은 채널별 규칙에 따른다: KG이니시스는 E.164(+82…), KICC는 국내 형식(최대 11자리).
    var isLocalPhone = ch.phoneFormat === 'local';
    var customer = {
      email: 'buyer@example.com',
      fullName: '테스트고객',
      phoneNumber: isLocalPhone ? '01012345678' : '+821012345678'
    };
    var nm = orderName && orderName.value ? orderName.value.trim() : '';
    if (nm) customer.fullName = nm.slice(0, 30);
    var ph = orderPhone && orderPhone.value ? orderPhone.value.replace(/[^0-9]/g, '') : '';
    if (ph) {
      if (isLocalPhone) {
        if (ph.length === 12 && ph.slice(0, 2) === '82') ph = '0' + ph.slice(2);
        customer.phoneNumber = ph.slice(0, 11);
      } else {
        if (ph.charAt(0) === '0') ph = '+82' + ph.slice(1);
        else if (ph.charAt(0) === '8' && ph.charAt(1) === '2') ph = '+' + ph;
        customer.phoneNumber = ph;
      }
    }
    var addr = orderAddress && orderAddress.value ? orderAddress.value.trim() : '';
    var addrDetail = orderAddressDetail && orderAddressDetail.value ? orderAddressDetail.value.trim() : '';
    if (addr) {
      customer.address = [addr, addrDetail].filter(Boolean).join(' ').slice(0, 100);
      if (orderPostcode && orderPostcode.value.trim()) customer.zipcode = orderPostcode.value.trim();
    }

    function restoreBtn() {
      if (!portoneTestBtn) return;
      portoneTestBtn.disabled = false;
      portoneTestBtn.textContent = '테스트 결제창 열기';
    }

    if (portoneTestBtn) {
      portoneTestBtn.disabled = true;
      portoneTestBtn.textContent = '결제창 여는 중…';
    }
    setPayTestStatus('');

    loadPortOneSdk(function (err) {
      if (err) {
        restoreBtn();
        setPayTestStatus('결제 모듈을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요. (' + ch.label + ' 테스트 · 실결제 아님)', true);
        return;
      }
      var req = {
        storeId: PORTONE_TEST.storeId,
        channelKey: ch.channelKey,
        paymentId: paymentId,
        orderName: payName,
        totalAmount: st.total,
        currency: 'KRW',
        payMethod: 'CARD'
      };
      if (customer) req.customer = customer;
      window.PortOne.requestPayment(req).then(function (res) {
        restoreBtn();
        if (res && res.code) {
          setPayTestStatus('테스트 결제창이 닫혔습니다 (' + (res.message || res.code) + ') — 테스트 결제라 실제 청구되지 않았습니다.', true);
        } else {
          setPayTestStatus('테스트 결제창 호출 완료 (' + ch.label + ') — 테스트 결제라 실제 청구되지 않았습니다. 결제 ID: ' + ((res && res.paymentId) || paymentId));
        }
      }).catch(function (e) {
        restoreBtn();
        setPayTestStatus('테스트 결제창을 열지 못했습니다: ' + ((e && e.message) || '알 수 없는 오류') + ' — 테스트 결제라 실제 청구되지 않았습니다.', true);
      });
    });
  }
  if (portoneTestBtn) portoneTestBtn.addEventListener('click', openPortoneTestPayment);
  // 주문서를 열 때 SDK를 미리 불러 두어 버튼 클릭 즉시 결제창이 뜨게 한다.
  loadPortOneSdk(null);

  // Esc로 닫기
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!orderModal.hidden) { closeModal(orderModal); return; }
    if (!detailModal.hidden) { closeModal(detailModal); return; }
    if (cartDrawer.classList.contains('open')) { closeCart(); }
  });

  // 카테고리 탭 개수 표시
  catTabs.forEach(function (tab) {
    var c = tab.getAttribute('data-category');
    var n = c === '전체' ? PRODUCTS.length : PRODUCTS.filter(function (p) { return p.category === c; }).length;
    if (!tab.querySelector('.cat-count')) {
      var cnt = document.createElement('span');
      cnt.className = 'cat-count';
      cnt.textContent = String(n);
      tab.appendChild(cnt);
    }
  });

  // 초기 렌더
  renderProducts();
  renderCart();
  initQuote();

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

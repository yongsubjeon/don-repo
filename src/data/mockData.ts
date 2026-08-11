import { Product, BlogPost, StoreLocation } from '../types';
import cheeseKatsuImg from '../assets/images/regenerated_image_1786430872239.png';

export interface HeroSlide {
  id: string;
  badge: string;
  titleKo: string;
  titleSub: string;
  description: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  themeColor: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    badge: '용섭이네 돈까스',
    titleKo: '돈까스에 집중합니다.',
    titleSub: '용섭이네는',
    description: '친근한 이름, 전문점다운 한 접시. 경기도 성남시 중원구에서 제대로 만든 돈까스를 준비합니다.',
    image: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&w=1200&q=80',
    ctaText: '메뉴 보기',
    ctaLink: 'products',
    themeColor: 'from-amber-950/80 to-stone-900/90',
  },
  {
    id: 'slide-2',
    badge: 'BRAND STORY',
    titleKo: '제대로 만든 한 접시',
    titleSub: '우리가 잘하는 것에',
    description: '여러 가지를 보여주기보다 우리가 잘하는 돈까스에 집중합니다. 친근하게 찾아올 수 있지만 한 접시만큼은 제대로 준비하는 곳.',
    image: cheeseKatsuImg,
    ctaText: '브랜드 스토리',
    ctaLink: 'story',
    themeColor: 'from-stone-950/90 to-amber-900/80',
  },
  {
    id: 'slide-3',
    badge: 'OUR PHILOSOPHY',
    titleKo: '돈까스에 집중한다는 것',
    titleSub: 'Focus • Honest • Refined',
    description: '메뉴를 복잡하게 늘리기보다 잘하는 한 접시에 집중하고, 정직한 재료와 가격으로 이야기하며, 정갈한 한 접시를 선사합니다.',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=1200&q=80',
    ctaText: '매장 안내',
    ctaLink: 'stores',
    themeColor: 'from-[#2D2926]/90 to-[#1A1816]/90',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p-hire-katsu',
    nameKo: '히레까스',
    nameEn: 'Hire Katsu (Pork Tenderloin Cutlet)',
    category: 'signature',
    price: 20000,
    description: '부드럽고 담백하게 즐기는 용섭이네 대표 돈까스. 엄선된 100% 국내산 한돈 안심을 저온 숙성하여 겉은 바삭하고 속은 촉촉한 풍미를 선사합니다.',
    shortDesc: '부드럽고 담백하게 즐기는 용섭이네 대표 돈까스.',
    flavorNotes: ['담백함 5.0', '부드러움 5.0', '바삭함 4.8'],
    crispiness: 5,
    juiciness: 5,
    richness: 4,
    image: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&w=800&q=80',
    rating: 4.9,
    reviewsCount: 382,
    isBest: true,
    isSignature: true,
    badgeText: 'SIGNATURE',
    origin: '국내산 한돈 1등급 안심 100%',
    detailedIngredients: ['국내산 한돈 안심', '수제 생빵가루', '특제 과일 돈까스 소스', '와사비 & 히말라야 핑크소금', '싱싱한 양배추 샐러드'],
    volume: '정식 1인분 (220g + 밥 + 샐러드 + 장국)',
  },
  {
    id: 'p-cheese-katsu',
    nameKo: '치즈까스',
    nameEn: 'Cheese Katsu (Mozzarella Pork Cutlet)',
    category: 'cheese',
    price: 18000,
    description: '바삭한 돈까스와 고소한 치즈를 함께 즐기는 메뉴. 고품질 자연산 모짜렐라 치즈가 듬뿍 들어가 쭉 늘어나는 고소함을 만끽할 수 있습니다.',
    shortDesc: '바삭한 돈까스와 고소한 치즈를 함께 즐기는 메뉴.',
    flavorNotes: ['고소함 5.0', '치즈 풍미 5.0', '바삭함 4.9'],
    crispiness: 5,
    juiciness: 4,
    richness: 5,
    image: cheeseKatsuImg,
    rating: 4.9,
    reviewsCount: 295,
    isBest: true,
    badgeText: 'CHEESE',
    origin: '자연산 100% 모짜렐라 치즈 & 국내산 한돈',
    detailedIngredients: ['자연산 모짜렐라 치즈 100%', '국내산 한돈 등심', '수제 생빵가루', '용섭이네 수제 소스', '공기밥 + 샐러드 + 장국'],
    volume: '정식 1인분 (4조각 + 밥 + 샐러드 + 장국)',
  },
  {
    id: 'p-modeum-katsu',
    nameKo: '용섭이네 모듬까스 정식',
    nameEn: 'Yongsub Combo Katsu Set',
    category: 'set',
    price: 22000,
    description: '부드러운 히레까스 2조각과 고소한 치즈까스 2조각을 한 접시에서 모두 즐길 수 있는 용섭이네의 대표 모듬 구성 메뉴입니다.',
    shortDesc: '히레까스와 치즈까스를 한 번에 즐기는 푸짐한 모듬 정식',
    flavorNotes: ['히레 & 치즈 콤보', '풍부한 구성', '만족도 5.0'],
    crispiness: 5,
    juiciness: 5,
    richness: 5,
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=800&q=80',
    rating: 5.0,
    reviewsCount: 188,
    isBest: true,
    badgeText: 'COMBO',
    origin: '국내산 한돈 안심 & 자연산 모짜렐라',
    detailedIngredients: ['히레까스 2p', '치즈까스 2p', '특제 소스 2종', '공기밥 + 샐러드 + 깍두기 + 장국'],
    volume: '모듬 정식 1인분 (300g)',
  },
  {
    id: 'p-curry-sauce',
    nameKo: '용섭이네 수제 카레',
    nameEn: 'Handcrafted Japanese Curry',
    category: 'side',
    price: 3500,
    description: '오랜 시간 볶은 양파와 특제 향신료로 깊게 끓여낸 수제 카레. 돈까스와 밥에 찍어 드시면 또 다른 풍미를 즐기실 수 있습니다.',
    shortDesc: '돈까스와 밥에 곁들여 먹는 깊고 풍부한 수제 카레',
    flavorNotes: ['깊은 풍미 4.8', '감칠맛 5.0', '부드러움 4.5'],
    crispiness: 1,
    juiciness: 4,
    richness: 4,
    image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=800&q=80',
    rating: 4.8,
    reviewsCount: 142,
    badgeText: 'SIDE',
    origin: '국내산 야채 & 특제 커리 스파이스',
    detailedIngredients: ['카라멜라이징 양파', '수제 육수', '특제 카레 룩스'],
    volume: ' 사이드 1컵 (150ml)',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'story-1',
    title: '용섭이네 돈까스가 한 접시에 집중하는 이유',
    subtitle: '메뉴를 복잡하게 늘리기보다 우리가 잘하는 것에 정성을 다합니다.',
    category: 'story',
    categoryLabel: '브랜드 이야기',
    author: '대표 전용섭',
    date: '2026.08.10',
    readTime: '3분 읽기',
    coverImage: 'https://images.unsplash.com/photo-1591814468924-caf88d1232e1?auto=format&fit=crop&w=800&q=80',
    excerpt: '여러 가지를 보여주기보다 우리가 잘하는 돈까스에 집중합니다. 친근하게 찾아올 수 있지만 한 접시만큼은 제대로 준비하는 곳, 용섭이네 돈까스입니다.',
    content: [
      '경기도 성남시 중원구의 잔잔한 골목길, "용섭이네 돈까스"의 문을 열면 바삭하게 튀겨지는 기분 좋은 소리와 정갈한 돈까스 향이 공간을 채웁니다.',
      '많은 메뉴를 복잡하게 구성하기보다는, 우리가 가장 잘 만들 수 있고, 고객이 기분 좋게 만족할 수 있는 돈까스 한 접시에 집중하고 있습니다.',
      '화려한 포장이나 과장된 미사여구보다 정직한 한 돈 육질, 깨끗한 기름, 그리고 정성껏 내어드리는 한 접시로 이야기하겠습니다. 돈까스가 생각나는 날 언제든 편하게 찾아주세요.'
    ],
    quote: '"친근한 이름으로 다가가고, 전문점다운 정갈함으로 대접합니다."',
    tags: ['용섭이네', '돈까스집', '성남맛집', '중원구'],
    likes: 312,
    relatedProductId: 'p-hire-katsu',
  },
  {
    id: 'story-2',
    title: '부드럽고 담백한 히레까스, 안심 숙성과 생빵가루의 미학',
    subtitle: '용섭이네 대표 시그니처 메뉴 히레까스의 비밀',
    category: 'recipe',
    categoryLabel: '메뉴 이야기',
    author: '용섭이네 셰프팀',
    date: '2026.08.05',
    readTime: '4분 읽기',
    coverImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    excerpt: '국내산 1등급 한돈 안심을 엄선하여 특제 마리네이드와 저온 숙성을 거칩니다. 입안 가득 감도는 담백함의 미학을 전해드립니다.',
    content: [
      '히레까스는 돈까스의 정수를 가장 솔직하게 보여주는 메뉴입니다. 지방이 적고 살코기가 부드러운 안심은 자칫 퍽퍽해지기 쉬워 정교한 온도 제어와 숙성이 핵심입니다.',
      '용섭이네는 매일 아침 들어오는 신선한 한돈 안심을 24시간 이상 저온 숙성하여 육즙을 온전히 가둡니다.',
      '갓 갈아낸 생빵가루를 입혀 바삭하게 튀겨낸 후 레스팅 과정을 거쳐 식탁에 오르는 히레까스는 첫 입부터 부드럽고 담백한 울림을 선사합니다.'
    ],
    quote: '"한 스푼의 과장도 없이, 고기 본연의 부드러움과 담백함을 그대로 전달합니다."',
    tags: ['히레까스', '한돈안심', '겉바속촉', '시그니처'],
    likes: 245,
    relatedProductId: 'p-hire-katsu',
  },
  {
    id: 'story-3',
    title: '자연산 치즈가 선사하는 고소한 고풍, 치즈까스 이야기',
    subtitle: '바삭한 돈까스와 100% 모짜렐라 치즈의 만남',
    category: 'philosophy',
    categoryLabel: '철학 에세이',
    author: '용섭이네 셰프팀',
    date: '2026.08.01',
    readTime: '3분 읽기',
    coverImage: cheeseKatsuImg,
    excerpt: '바삭함 속에서 늘어나는 고소한 모짜렐라 치즈. 재료를 아끼지 않고 가득 채워 정성껏 구워내는 용섭이네 치즈까스를 소개합니다.',
    content: [
      '치즈까스는 가공 치즈나 모조 치즈를 쓰면 곧바로 맛에서 티가 나는 직관적인 메뉴입니다.',
      '용섭이네는 오직 100% 자연산 통 모짜렐라 치즈만을 감싸 말아 고소하고 깊은 풍미를 완성합니다.',
      '한 입 베어 물었을 때 바삭한 튀김 옷과 쫄깃하고 부드러운 치즈가 조화를 이루는 고소한 풍미를 직접 느껴보세요.'
    ],
    quote: '"정직하게 재료를 채우면, 음식은 거짓말을 하지 않습니다."',
    tags: ['치즈까스', '모짜렐라', '자연산치즈', '고소함'],
    likes: 198,
    relatedProductId: 'p-cheese-katsu',
  },
];

export const STORES: StoreLocation[] = [
  {
    id: 'store-seongnam',
    nameKo: '용섭이네 돈까스',
    nameEn: 'Yongsub Tonkatsu Main Store',
    address: '경기도 성남시 중원구',
    hours: '매일 11:30 - 21:00 (브레이크타임 15:00 - 17:00 / 매주 일요일 휴무)',
    phone: '031-740-0000',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    specialty: '대표 히레까스 (20,000원) & 치즈까스 (18,000원)',
    description: '경기도 성남시 중원구에서 정갈하게 만드는 돈까스 전문점. 편안하게 오셔서 제대로 만든 한 접시를 즐겨보세요.',
    badge: '중원구 본점',
    mapUrl: 'https://map.naver.com/v5/search/%EA%B2%BD%EA%B8%B0%EB%8F%84%20%EC%84%B1%EB%82%A8%EC%8B%9C%20%EC%A4%91%EC%9B%90%EA%B5%AC',
  },
];

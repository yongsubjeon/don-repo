# 용섭이네 돈까스 코드베이스 분석

> 분석 기준: `main` 브랜치, commit `0363619` (`feat: scaffold project structure for Seol-A Atelier`)
> 분석일: 2026-08-11 (Asia/Seoul)
> 범위: 프런트엔드, Express 서버, Gemini 연동, 데이터/상태, 빌드·실행, 접근성, 배포 위험

## 1. 한눈에 보는 결론

이 저장소는 **돈까스 매장 소개 페이지와 커머스형 UI를 결합한 단일 페이지 프로토타입**이다. React/Vite 기반 화면, 상품·저널 검색, 위시리스트, 장바구니, AI 글 생성, 메뉴 추천, 매장 안내까지 데모 흐름은 폭넓게 구현되어 있다.

다만 현재 상태는 운영 서비스가 아니라 **기존 아이스크림 브랜드 “설아뜰리에” 프로젝트를 돈까스 브랜드로 전환하는 중간 단계**에 가깝다. 화면의 주요 섹션은 돈까스 콘셉트로 바뀌었지만 타입, API 프롬프트, 검색어, 장바구니 배송 문구, 이미지, 로컬 저장소 키에는 아이스크림 도메인이 많이 남아 있다.

가장 중요한 판단은 다음과 같다.

- Vite 프로덕션 번들은 생성되지만 `npm run lint`의 TypeScript 검사는 4개 오류로 실패한다.
- 결제는 실제 주문/결제 연동이 아니라 2.5초 뒤 성공 화면을 보여주고 장바구니를 비우는 시뮬레이션이다.
- “AI 돈까스 큐레이터”는 서버나 AI를 호출하지 않고 클라이언트 규칙으로 추천한다.
- 실제 Gemini 호출은 새 저널 글 생성에만 연결되어 있으며, 서버 프롬프트와 fallback은 아직 아이스크림 브랜드 내용이다.
- 상품·글·매장 데이터는 DB가 아닌 정적 목데이터이고, 사용자 변경은 브라우저 `localStorage`에만 저장된다.
- 현재 프로덕션 정적 파일 설정은 백엔드 번들과 소스맵까지 외부에 공개한다.
- 주소·전화·운영시간은 실제 매장 운영 정보로 사용하기 전에 반드시 확인해야 한다.

따라서 이 코드는 **UI/기획 검증용 프로토타입으로는 활용 가능하지만, 현 상태 그대로 공개 배포하거나 실제 주문을 받는 용도로 사용하면 안 된다.**

## 2. 기술 구성과 현재 검증 상태

| 영역 | 구성 | 현재 상태 |
|---|---|---|
| UI | React 19, TypeScript, Tailwind CSS 4, Lucide Icons | 화면 구현 완료, 타입 안정성 미완성 |
| 개발/번들 | Vite 6, `tsx`, esbuild | 개발 서버 및 프로덕션 번들 실행 가능 |
| 서버 | Express 4 | API 3개와 정적 파일 제공 |
| AI | `@google/genai`, Gemini | 저널 생성 API만 클라이언트에서 사용 |
| 데이터 | `src/data/mockData.ts` | Hero 3개, 상품 4개, 글 3개, 매장 1개 |
| 사용자 상태 | React state + `localStorage` | 브라우저 한 대에만 저장, 스키마 검증 없음 |
| DB/Auth | 없음 | 사용자·게시글·주문을 서버에 보존하지 않음 |
| 결제/주문 | 없음 | 성공 화면만 보여주는 목업 |
| 테스트 | 없음 | 테스트 파일·테스트 실행 스크립트 없음 |
| 타입 검사 | `tsc --noEmit` (`npm run lint`) | 실패: 4개 오류 |
| 프로덕션 빌드 | `npm run build` | 성공, 단 타입 검사를 포함하지 않음 |

`package.json`의 이름도 아직 `react-example`이고, `README.md`와 lockfile은 없다. `lint` 스크립트의 실제 동작은 ESLint가 아니라 TypeScript 검사다.

## 3. 전체 아키텍처

```mermaid
flowchart LR
    U["사용자 브라우저"] --> E["Express :3000"]
    E -->|개발| V["Vite middleware + HMR"]
    E -->|프로덕션| S["dist 정적 파일 + SPA fallback"]
    V --> R["React App"]
    S --> R

    R --> M["정적 mockData"]
    R --> A["App 전역 상태"]
    A <--> L["localStorage"]

    R -->|실제 호출| B["POST /api/generate-blog-story"]
    B --> G["Gemini 또는 fallback"]

    R -->|800ms 로컬 규칙| C["AI 돈까스 큐레이터 UI"]
    E --> F["POST /api/recommend-flavor"]
    F --> G
    R -. "현재 호출하지 않음" .-> F
```

핵심 진입점은 다음 두 파일이다.

- `src/main.tsx`: React `StrictMode`로 `App`을 마운트한다.
- `server.ts`: Express를 시작하고 API를 등록한 뒤, 개발에서는 Vite middleware를, 프로덕션에서는 `dist`를 제공한다.

라우터는 없다. 모든 화면은 한 페이지에 렌더링되며 내비게이션이 DOM `id`로 섹션을 찾아 스크롤한다.

## 4. 디렉터리와 모듈 역할

```text
.
├── server.ts                    # Express, Gemini API, Vite/정적 파일 제공
├── package.json                 # 실행·빌드·타입 검사 스크립트
├── vite.config.ts               # React/Tailwind 플러그인, @ alias, HMR 설정
├── tsconfig.json                # TypeScript 설정
├── index.html                   # React 진입 HTML 및 Google Fonts
├── metadata.json                # AI Studio 앱 메타데이터
├── src/
│   ├── main.tsx                 # React 마운트
│   ├── App.tsx                  # 최상위 상태와 모든 기능 연결
│   ├── types.ts                 # Product, BlogPost, CartItem 등 도메인 타입
│   ├── index.css                # Tailwind import와 전역 스타일
│   ├── data/mockData.ts         # Hero/상품/글/매장 목데이터
│   ├── assets/images/           # 로컬 이미지 5개
│   └── components/              # 섹션, 모달, 장바구니, 검색 UI
└── docs/CODEBASE_ANALYSIS.md    # 이 문서
```

### 주요 컴포넌트

| 컴포넌트 | 책임 | 실제 데이터/동작 |
|---|---|---|
| `App.tsx` | 최상위 상태, 모달 열기/닫기, 카트·위시·글 연결 | 일부 상태를 `localStorage`에 저장 |
| `Navbar.tsx` | 고정 내비게이션, 검색/위시/카트/추천 진입 | 섹션 `id`로 스크롤 |
| `HeroCarousel.tsx` | Hero 3개 자동/수동 전환 | 7초 간격, 정적 데이터 |
| `ProductSection.tsx` | 상품 필터, 카드, 바로 담기, 위시 | 정적 `PRODUCTS` 사용 |
| `ProductDetailModal.tsx` | 상품 상세, 수량, 카트, 위시 | 옵션 상태는 있으나 선택 UI 없음 |
| `JournalSection.tsx` | 대표 글, 글 목록, 카테고리/검색 | `App`의 현재 글 상태 사용 |
| `BlogPostModal.tsx` | 본문, 관련 상품, 좋아요, 댓글, 공유 | 좋아요/댓글은 닫으면 초기화 |
| `CreatePostModal.tsx` | 주제 입력, AI 글 생성, 로컬 발행 | `/api/generate-blog-story` 호출 |
| `TasteCuratorModal.tsx` | 질문 3개와 메뉴 추천 | AI가 아닌 로컬 규칙 사용 |
| `CartDrawer.tsx` | 수량, 삭제, 배송비, 결제 완료 UI | 결제 API 없음 |
| `SearchModal.tsx` | 상품/저널 통합 검색 | 정적 `PRODUCTS`, `BLOG_POSTS`만 검색 |
| `BrandStorySection.tsx` | 브랜드 소개·철학 | 정적 문구 |
| `StoreLocatorSection.tsx` | 매장 정보와 지도 링크 | 목데이터 1개 |
| `Footer.tsx` | 사업자/매장/메뉴 요약 | 다수 값이 별도 하드코딩 |

## 5. 상태와 데이터 흐름

### 5.1 `App`이 소유하는 상태

`src/App.tsx:18-129`가 다음 상태를 직접 관리한다.

| 상태 | 용도 | 지속성 |
|---|---|---|
| `activeTab` | 선택된 내비게이션 표시 | 새로고침 시 초기화 |
| `cartItems` | 장바구니 상품과 수량 | `seola_cart` |
| `wishlistIds` | 위시 상품 ID | `seola_wishlist` |
| `blogPosts` | 기본 글 + 사용자가 만든 글 | `seola_posts` |
| `selectedProduct` | 열린 상품 상세 | 일시적 |
| `selectedPost` | 열린 글 상세 | 일시적 |
| `cartOpen` 등 | 모달/드로어 표시 여부 | 일시적 |

`localStorage`의 JSON을 파싱할 때 문법 오류만 잡고 데이터 구조는 검증하지 않는다. 예전 버전의 데이터나 예상과 다른 JSON이 저장되면 렌더링 중 오류가 날 수 있다.

또한 장바구니에는 상품 ID만이 아니라 `Product` 전체 객체를 복사해 저장한다. 이후 목데이터에서 가격이나 이미지를 바꿔도 기존 사용자의 장바구니에는 과거 값이 남는다.

### 5.2 상품과 장바구니 흐름

1. `ProductSection` 또는 상세/글/추천 UI가 `onAddToCart`를 호출한다.
2. `App.handleAddToCart`가 같은 상품 ID를 찾는다.
3. 같은 ID가 있으면 옵션을 구분하지 않고 수량만 합친다.
4. 장바구니를 열고 `localStorage`에 저장한다.
5. 결제 버튼은 서버를 호출하지 않고 성공 상태를 표시한 뒤 카트를 비운다.

현재 옵션 타입은 서로 일치하지 않는다.

- `CartItem`: `single | set | takeout`
- `App`, 상품 목록, 글 상세: `single | pint | set`
- 상품 상세, 메뉴 추천: `single | set | takeout`

`pint`는 아이스크림 도메인의 잔재다. 상품 상세에는 `selectedOption` 상태가 있지만 옵션을 선택할 UI가 없어 기본값 `set`만 사용한다. 카트는 옵션을 표시하거나 가격에 반영하지 않는다.

### 5.3 저널 생성 흐름

1. 사용자가 주제·카테고리·작성자를 입력한다.
2. `CreatePostModal`이 `POST /api/generate-blog-story`를 호출한다.
3. 서버는 Gemini 응답 또는 fallback JSON을 반환한다.
4. 클라이언트가 `BlogPost` 모양으로 조립한다.
5. 글을 `App.blogPosts` 앞에 추가하고 `localStorage`에 저장한다.

서버 DB에는 아무것도 저장하지 않는다. 다른 기기나 다른 브라우저에는 글이 보이지 않으며 브라우저 저장 데이터를 지우면 사라진다.

전역 `SearchModal`은 `App.blogPosts`가 아니라 최초의 정적 `BLOG_POSTS`를 직접 import하므로, 사용자가 만든 글은 저널 내부 검색에는 나타나지만 전역 검색에는 나타나지 않는다.

## 6. 서버와 API

### 6.1 API 목록

| 메서드/경로 | 입력 | 현재 동작 | 클라이언트 사용 여부 |
|---|---|---|---|
| `GET /api/health` | 없음 | 상태와 서버 시간을 JSON으로 반환 | 직접 사용 없음 |
| `POST /api/recommend-flavor` | `mood`, `sweetness`, `weather`, `texturePreference` | Gemini 또는 말차 아이스크림 fallback | 사용하지 않음 |
| `POST /api/generate-blog-story` | `topic`, `category` | Gemini 또는 설아뜰리에 글 fallback | `CreatePostModal`에서 사용 |

두 AI API는 `GEMINI_API_KEY`가 없거나 호출 중 오류가 나도 업무 오류 상태를 반환하지 않고 fallback JSON을 HTTP 200으로 응답한다. 화면이 중단되지 않는 장점은 있지만, 운영 중 AI 장애·잘못된 모델·인증 오류를 정상 성공과 구분하기 어렵다.

### 6.2 Gemini 구성

- SDK: `@google/genai`
- 모델 ID: `gemini-3.6-flash`
- 키: `GEMINI_API_KEY`
- 출력: JSON MIME type과 response schema 사용

모델 ID는 코드에 고정되어 있으므로 실제 배포 계정/리전에서 사용할 수 있는지 배포 시점에 별도로 확인해야 한다.

`.env.example`의 `MY_GEMINI_API_KEY`는 빈 값이 아니라 문자열이다. 이를 그대로 `.env`로 복사하면 서버가 “키가 있음”으로 판단해 잘못된 키로 API를 시도한 뒤 catch fallback으로 내려간다. 실제 키가 없다면 해당 변수를 설정하지 않는 편이 현재의 오프라인 fallback 경로와 맞다.

`APP_URL`은 예제에 있지만 코드에서는 사용하지 않는다.

### 6.3 서버 운영상 주의점

- 포트가 `3000`으로 고정되어 있고 `process.env.PORT`를 읽지 않는다 (`server.ts:13`). 플랫폼이 동적 포트를 요구하면 실행에 실패할 수 있다.
- `npm start` 자체는 `NODE_ENV=production`을 설정하지 않는다. 호스팅 환경도 값을 주지 않으면 빌드된 정적 파일 서버가 아니라 Vite 개발 middleware로 기동한다.
- AI POST API에 인증, 요청 횟수 제한, 요청 스키마 검증이 없다. 공개 배포 후 Gemini 키가 설정되면 제3자가 비용을 발생시킬 수 있다.
- 오류 응답 규격과 중앙 오류 처리기가 없다.
- 등록되지 않은 `/api/*`도 프로덕션의 SPA catch-all에 걸려 `index.html`과 HTTP 200을 반환한다. API 404와 화면 경로 fallback을 분리해야 한다.
- 외부 Gemini 요청 timeout, 서버 graceful shutdown, `listen` 오류 처리가 없다.
- `process.env.NODE_ENV !== 'production'`일 때는 Express 안에 Vite middleware를 올린다.
- `npm run preview`는 Vite 정적 미리보기이므로 Express API를 검증하는 명령이 아니다.
- server build는 `--packages=external`을 사용한다. 따라서 `dist/server.cjs`만 복사해서는 실행할 수 없고 운영 환경에 `package.json`과 런타임 `node_modules`가 필요하다. Vite도 서버 최상단에서 import되어 운영 런타임 의존성이 된다.

## 7. 실제 기능과 목업의 경계

| 기능 | 판정 | 설명 |
|---|---|---|
| Hero/섹션 이동 | 실제 클라이언트 기능 | 자동 전환과 스크롤 동작 |
| 상품/저널 필터 | 실제 클라이언트 기능 | 메모리의 정적/로컬 데이터 검색 |
| 위시리스트 | 로컬 기능 | 현재 브라우저에만 저장 |
| 장바구니 | 로컬 기능 | 수량·금액·배송비 계산만 수행 |
| 주문/결제 | 목업 | 서버·PG·주문 저장 없이 성공 처리 |
| AI 돈까스 추천 | 목업 | 800ms 타이머와 배열 규칙 사용 |
| AI 저널 생성 | 부분 실제 | Gemini 호출 가능, 실패 시 아이스크림 fallback |
| 게시글 발행 | 로컬 기능 | 서버 저장 없이 `localStorage`에만 추가 |
| 좋아요/댓글 | 목업 | 모달 내부 메모리, 닫으면 초기화 |
| 공유 | 목업 | 링크 복사 없이 `alert`만 표시 |
| 매장 지도 | 외부 링크 | 중원구 검색 결과로 이동 |

특히 장바구니의 “주문 결제하기”, “주문 완료”, 배송 안내는 실제 처리로 오해될 수 있다. 공개 서비스라면 기능을 구현하거나, 프로토타입임을 명확히 표시하거나, 매장 소개 사이트 범위에 맞춰 제거해야 한다.

## 8. 돈까스 브랜드 전환이 끝나지 않은 부분

### 코드·메타데이터

- Git commit 제목과 서버 로그는 `Seol-A Atelier`를 기준으로 한다.
- `index.html` 제목은 `설아뜰리에 - SEOL-A ATELIER`다.
- `package.json` 이름은 `react-example`이다.
- `metadata.json`은 용섭이네 돈까스지만 major capability는 서버 Gemini 앱을 전제로 한다.
- 브라우저 저장소 키는 `seola_*`다.

### 검색·저널·장바구니

- 검색 placeholder와 인기 검색어가 말차·흑임자·인절미·셔벗·우유다.
- 기본 댓글은 제주 다원, 말차, 아포가토 내용이다.
- 새 글 작성자·태그·카테고리·버튼 문구가 설아뜰리에/홈카페 중심이다.
- 빈 장바구니 문구가 설아뜰리에 시그니처 메뉴를 안내한다.
- 주문 완료/포장 문구가 드라이아이스와 보냉 배송을 안내한다.
- Navbar 모바일 하단에 `SEOUL • JEJU`가 남아 있다.

### 서버 AI

- 추천 API의 역할과 ID가 아이스크림 flavor 중심이다.
- 키 없음/오류 fallback은 `p-matcha-deep`과 제주 말차 파인트를 반환한다.
- 블로그 프롬프트와 fallback은 프리미엄 아이스크림, 오설록 감성, 자연 디저트를 기준으로 한다.

실행 검증에서도 돈까스 입력으로 `/api/generate-blog-story`를 호출했을 때 “한국 고유의 디저트 철학”, “한 스푼의 아이스크림”이 포함된 fallback이 반환됐다.

## 9. 데이터와 콘텐츠 품질

### 9.1 목데이터 규모

- Hero slide: 3개
- Product: 4개
- BlogPost: 3개
- StoreLocation: 1개

`relatedProductId`로 저널 글과 상품을 연결하고, 글 상세에서 관련 상품 카드를 보여준다.

### 9.2 확인이 필요한 운영 정보

현재 매장 데이터는 다음 이유로 실제 운영용이라고 보기 어렵다.

- 주소가 `경기도 성남시 중원구`까지만 있고 상세 주소가 없다.
- 전화번호가 `031-740-0000`이다.
- 지도 링크가 특정 매장이 아닌 중원구 검색 URL이다.
- 영업시간은 “매일”이라고 쓰면서 동시에 “매주 일요일 휴무”라고 적혀 있다.
- Footer의 운영시간에는 일요일 휴무 정보가 빠져 데이터 원본과 다르다.
- 가격·전화·시간·지역 문자열이 `mockData`와 Footer/섹션 여러 곳에 중복 하드코딩되어 있다.

공개 전에 사업자가 확정한 주소·전화·영업시간·휴무·메뉴 가격으로 교체하고 한 곳을 단일 원본으로 삼아야 한다.

### 9.3 이미지

로컬 이미지 5개 중 정적 import로 번들되는 것은 `regenerated_image_...png` 하나다. 이 이미지는 Hero, 치즈까스 상품, 저널 글에 반복 사용된다.

- 완전 미사용: `cheese_katsu_stretch_...jpg`, `black_sesame_injeolmi_...jpg`, `jeju_milk_gelato_...jpg`
- 런타임 문자열로만 참조: `hero_matcha_parfait_...jpg`
- 나머지 주요 화면: 외부 Unsplash URL 사용

새 글의 `coverImage`는 `/src/assets/images/hero_matcha_parfait_...jpg`라는 문자열이다. Vite가 이 경로를 해시 자산으로 처리하지 않기 때문에 프로덕션에서는 이미지 요청에 SPA HTML이 반환되어 깨진다. 로컬 프로덕션 실행에서 이 동작을 재현했다.

외부 이미지에 의존하므로 네트워크가 없거나 외부 URL이 바뀌면 화면 품질이 저하된다. 현재 사진도 실제 매장/실제 메뉴 사진이라는 보장이 코드에는 없다.

### 9.4 모델링 문제

- 필터용 값 `all`이 실제 `Product.category`와 `BlogPost.category` 타입에도 포함된다.
- `Product.isSeasonal`은 UI에서 읽지만 타입에 없다.
- `Product.badgeText`, `isSignature`, Hero `themeColor`, Store `image`는 데이터에 있으나 UI에서 사용하지 않는다.
- `TasteRecommendation`의 필드명이 `recommendedFlavorId`, `flavorName`으로 남아 있다.
- 첫 방문 위시리스트 기본 ID는 현재 상품에 없는 `p-matcha-deep`, `p-black-sesame`이다. 헤더에는 2개로 표시되지만 실제 카드에는 선택된 상품이 없다.

## 10. 타입 검사 실패 내역

`npm run lint` 실행 결과:

1. `src/components/BrandStorySection.tsx:3`
   import 없이 `React.FC`를 사용해 `React` namespace를 찾지 못한다.
2. `src/components/CreatePostModal.tsx:58`
   `JournalCategory`에는 없는 `atelier`/`essay`를 카테고리 맵과 `<select>`에서 사용한다.
3. `src/components/ProductSection.tsx:93`
   `Product` 타입에 없는 `isSeasonal`을 읽는다. 상세 모달도 같은 필드를 사용한다.
4. `src/data/mockData.ts:2`
   PNG 모듈 선언 또는 `vite/client` 타입 참조가 없어 이미지 import를 해석하지 못한다.

추가로 `@types/react`, `@types/react-dom`이 직접 의존성에 없고 `strict`가 활성화되어 있지 않다. 현재 검사가 통과하더라도 React props와 이벤트 타입의 많은 부분이 충분히 검증되지 않을 수 있다.

Vite는 TypeScript를 트랜스파일할 뿐 타입 검사로 빌드를 중단하지 않으므로 `npm run build`는 위 오류가 있어도 성공한다. CI에서는 타입 검사 후에만 빌드가 진행되도록 순서를 명시해야 한다.

## 11. 배포 전 우선순위

### P1 — 공개 배포를 막아야 하는 항목

| 항목 | 코드 근거/재현 | 영향 | 권장 조치 |
|---|---|---|---|
| 백엔드 번들·소스맵 공개 | build가 `dist/server.cjs(.map)`을 만들고 Express가 `dist` 전체를 정적으로 제공 | 서버 구현과 프롬프트가 외부에 노출 | 프런트 정적 산출물과 서버 산출물 디렉터리 분리, source map 비공개 |
| 실제 주문처럼 보이는 목업 | `CartDrawer.handleCheckout`은 API 없이 성공 처리 | 고객 오인, 주문 유실 | 주문 기능 구현 또는 장바구니/결제 문구 제거·데모 표시 |
| 공개 Gemini 비용 엔드포인트 | 인증·rate limit·요청 검증 없음 | 키 악용과 비용 발생 가능 | 인증/권한, rate limit, 입력 스키마, 사용량 관측 추가 |
| 타입 검사가 실패해도 빌드 성공 | `npm run lint` 실패, `npm run build` 성공 | 결함이 배포까지 통과 | build/CI에 typecheck 선행 |
| 운영 정보가 placeholder 수준 | 구 단위 주소, 임시형 전화, 일반 검색 지도 | 고객 안내 오류 | 사업자 확정 정보로 교체 후 단일 원본화 |
| 실행 환경에 따라 개발 서버로 기동 | `npm start`가 `NODE_ENV`를 설정하지 않음 | 운영에서 Vite middleware 사용 가능 | start script/배포 환경에서 production 명시 |

프로덕션 로컬 검증에서 다음 URL이 실제로 HTTP 200으로 공개됐다.

- `/server.cjs` — 백엔드 번들
- `/server.cjs.map` — 원본 `server.ts` 내용을 포함할 수 있는 소스맵

### P2 — 기능 정확성

1. 아이스크림 브랜드 문구·API·fallback을 돈까스 도메인으로 통일한다.
2. 상품 옵션 타입을 하나로 정하고 `(productId, option)` 단위로 카트를 관리한다.
3. 글 카테고리를 타입·생성 폼·필터에서 동일하게 맞춘다.
4. 생성 글 이미지를 정적 import 또는 `public`/업로드 URL로 처리한다.
5. 전역 검색에 `App.blogPosts`를 전달해 생성 글도 검색한다.
6. 기본 위시리스트를 비우거나 실제 상품 ID로 바꾼다.
7. 상세 모달에서 카트를 열 때 기존 모달을 닫거나 레이어 정책을 정한다.
8. AI 메뉴 추천을 실제 API에 연결하거나 “취향 기반 간단 추천”으로 이름을 바꾼다.
9. 세 번째 추천 질문 `flavorPreference`를 계산에 반영한다.
10. API 실패를 성공 fallback과 구분할 수 있는 응답/로그 정책을 정한다.
11. `PORT` 환경변수를 지원한다.
12. API 404를 SPA fallback보다 먼저 처리해 JSON 404를 반환한다.

### P3 — 품질과 유지보수

1. 모달에 `role="dialog"`, `aria-modal`, 포커스 트랩, Escape 닫기, 포커스 복귀를 구현한다.
2. 클릭 가능한 `div`/`article`을 키보드 가능한 버튼/링크로 바꾼다.
3. 자동 캐러셀 일시정지와 `prefers-reduced-motion`을 지원한다.
4. 검색 입력 label, 아이콘 버튼 이름, 선택 버튼 `aria-pressed`를 추가한다.
5. 디자인 토큰을 통합한다. 현재 `#FAF9F6/#2D2926`와 `#FAF7F2/#2D3A2C`가 섞여 있다.
6. 정의되지 않은 `animate-fade-in` 사용을 정리한다.
7. 미사용 자산·필드·의존성(`motion` 등)을 실제 사용 여부에 맞게 정리한다.
8. unit/component/API 테스트와 최소 smoke test를 추가한다.
9. lockfile과 프로젝트 README를 추가해 설치를 재현 가능하게 만든다.

## 12. 접근성 분석

좋은 기반도 있다.

- 문서 언어가 `ko`로 설정되어 있다.
- 주요 이미지에 `alt`가 있다.
- `<main>`, `<section>`, 제목 구조를 사용한다.
- 캐러셀 이전/다음·슬라이드 버튼 일부에 `aria-label`이 있다.

그러나 모달과 카드 상호작용에는 개선이 필요하다.

- 모든 모달/장바구니에 dialog 의미, 포커스 고정, Escape 닫기, 포커스 복귀가 없다.
- 다수의 닫기 아이콘 버튼에 접근 가능한 이름이 없다.
- 상품 제목, 저널 카드, 검색 결과가 클릭 가능한 비시맨틱 요소라 키보드로 실행하기 어렵다.
- 상품 Quick View가 hover에서만 보이고 focus 표시 규칙이 없다.
- 위시/필터/추천 선택 상태가 시각적으로만 표현된다.
- 검색 input이 placeholder에만 의존한다.
- 자동 캐러셀에 중지 수단과 모션 감소 대응이 없다.
- 장바구니 진행률, 담기/주문 완료가 live region으로 전달되지 않는다.

## 13. 실행 방법

요구 Node.js 버전은 `package.json`에 선언되어 있지 않다. 이번 설치에서 해석된 `@google/genai` 패키지는 Node.js 20 이상을 요구하므로 **Node.js 20+**를 최소 기준으로 삼고 `engines`와 lockfile에 고정하는 것이 안전하다.

### 키 없이 로컬 실행

```bash
npm install
npm run dev
```

- 접속: `http://localhost:3000`
- `GEMINI_API_KEY`가 없으면 AI API는 코드에 정의된 fallback을 반환한다.

### 실제 Gemini 사용

루트에 `.env`를 만들고 실제 키만 설정한다.

```dotenv
GEMINI_API_KEY="실제_키"
```

### 타입 검사

```bash
npm run lint
```

현재는 4개 오류로 실패한다.

### 프로덕션 빌드와 실행

```bash
npm run build
NODE_ENV=production npm start
```

현재 서버는 `3000` 포트로만 실행된다. 이 구성을 외부에 배포하기 전 `dist/server.cjs`와 source map 정적 공개 문제를 먼저 해결해야 한다.

## 14. 실행 검증 기록

이번 분석에서 직접 실행한 결과다.

| 검증 | 결과 |
|---|---|
| `npm install --no-package-lock` | 성공, 설치 시점 audit 취약점 0개 |
| `npm run lint` | 실패, TypeScript 오류 4개 |
| `npm run build` | 성공 |
| 개발 서버 시작 | 성공, `0.0.0.0:3000` |
| `GET /api/health` | HTTP 200, `{ status: "ok" }` |
| 키 없는 추천 API | HTTP 200, 말차 아이스크림 fallback |
| 키 없는 글 생성 API | HTTP 200, 설아뜰리에/아이스크림 fallback |
| 프로덕션 `/` | HTTP 200 HTML |
| 프로덕션 SPA fallback | HTTP 200 HTML |
| 생성 글의 `/src/assets/...jpg` | HTTP 200이지만 이미지가 아닌 SPA HTML |
| 프로덕션 `/server.cjs` | HTTP 200, 서버 번들 공개 |
| 프로덕션 `/server.cjs.map` | HTTP 200, source map 공개 |
| 등록되지 않은 프로덕션 `/api/*` | API 404가 아닌 SPA HTML과 HTTP 200 |

빌드 산출물은 다음 수준이었다.

- JavaScript: 약 287.40 kB, gzip 약 82.69 kB
- CSS: 약 42.13 kB, gzip 약 8.00 kB
- 번들된 로컬 PNG: 약 767.25 kB
- Express server bundle: 약 12.7 kB

이 수치는 현재 commit과 설치 시점의 의존성 해석 결과이며 lockfile이 없으므로 다른 시점에는 달라질 수 있다.

## 15. 권장 진행 순서

가장 먼저 이 사이트의 제품 범위를 결정해야 한다.

### 선택 A — 매장 소개 사이트

실제 온라인 주문이 목적이 아니라면 가장 단순하고 안전한 방향이다.

1. 장바구니·배송·결제 UI를 제거한다.
2. 대표 메뉴, 실제 사진, 가격, 매장 위치, 전화/지도/예약 CTA에 집중한다.
3. AI 추천은 간단 추천으로 명확히 표시하거나 제거한다.
4. 저널은 정적 콘텐츠 또는 관리 가능한 CMS로 제한한다.

### 선택 B — 실제 주문 서비스

1. 메뉴·옵션·가격의 서버 데이터 모델을 먼저 설계한다.
2. 주문, 결제, 영업시간/품절, 수령 방식, 개인정보 처리 흐름을 구현한다.
3. 브라우저의 상품 가격을 신뢰하지 않고 서버에서 금액을 재계산한다.
4. 인증·DB·주문 상태·운영자 관리·결제 webhook·실패 복구를 추가한다.

어느 방향이든 공통 선행 작업은 다음과 같다.

1. 타입 검사 4개 오류 해결
2. 설아뜰리에/아이스크림 잔재 제거
3. 실제 매장 정보와 실제 메뉴 사진 확정
4. 서버 번들 공개 차단과 `PORT` 지원
5. 타입 검사 → 테스트 → 빌드 순서의 CI 구성
6. 핵심 사용자 흐름 접근성 보완

현재 요구사항이 “돈까스 매장의 공식 홈페이지”라면, **선택 A로 범위를 줄이는 것이 코드와 운영 복잡도를 크게 낮추면서 사용자에게 더 정확한 경험을 제공한다.**

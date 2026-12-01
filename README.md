# 곁 (Gyeot) — Frontend

> 멋쟁이사자처럼 대학 14기 슈멋사 프로젝트 · 2팀 **2SWU 이슈** FE Repository

<p align="center">
<img alt="곁 서비스 소개 이미지" src="https://github.com/user-attachments/assets/dc5f681c-491b-4460-9627-e8d66762a599">
</p>

법적 가족은 아니어도, 친구 · 연인 · 이웃 등 서로를 의지하는 사람들이
필요한 정보와 자신의 뜻을 공유하고 아플 때의 도움을 함께 준비하는 **생활 안전망 서비스**입니다.

---

## 목차

1. [주요 기능](#1-주요-기능)
2. [팀원 소개](#2-팀원-소개)
3. [기술 스택](#3-기술-스택)
4. [프로젝트 구조](#4-프로젝트-구조)
5. [라우팅](#5-라우팅)
6. [배포 방식](#6-배포-방식)
7. [설치 및 실행](#7-설치-및-실행)

---

## 1. 주요 기능

하단 탭(홈 · 상황 · 관계 · 안심카드)과 요청을 중심으로 구성되며, 각 기능은 `src/features/` 하위 디렉터리와 1:1로 대응합니다.

### 🏠 홈 (`features/home`)

- 내가 부탁한 도움 · 받은 부탁, 다가오는 일정을 한눈에 확인
- 내 도움 요청(보낸 요청 / 받은 요청 / 응답 대기 · 수락한 도움) 모아보기
- 지난 상황(종료된 상황, 도움을 주고받은 기록) 조회

### 🗂️ 상황 (`features/situation`)

- 병원 이용, 회복 · 부재 등 상황을 만들고 기간과 참여할 지인을 선택
- 상황별 도움 요청 목록과 진행 상태 확인
- 참여자 추가 · 제외, 상황 종료 및 관련 권한 회수

### 🤝 나의 사람 및 보호자 (`features/relation`)

- 지인 초대(링크 공유)와 받은 초대 수락 · 거절
- 연결된 지인 목록과 지인 상세 (이 사람과 공유 중인 정보, 내 공유 철회)
- 관계 해제 시 관련 권한 회수

### 🪪 안심카드 (`features/card`)

- 기본정보 · 건강정보(복용약 · 질환 · 알레르기 · 주의사항) · 생활정보(출입 방법, 반려동물 돌봄 메모)
- 연락 선호: 연락받을 사람, 연락을 원하지 않는 대상, 연락 순서 설정 (드래그 정렬)
- 미리 남기는 말: 본인의 선호 · 부탁, 준비 문서 위치
- 공유 관리: 공유 대상 · 항목 · 접근 종료 시점 확인, 공유 철회, 접근 이력 조회

### 📨 요청 (`features/request`)

- 도움 요청 작성: 도움 종류 · 시작/종료 시간 및 장소 · 부탁 내용 · 요청 대상
- 공개 정보 미리보기: 받는 사람, 공개 항목, 접근 기간을 확인한 뒤 발송
- 받은 요청에 수락 / 거절 / 보류로 응답, 시작 · 완료 · 수락 철회 등

---

## 2. 팀원 소개

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/kimuiji">
        <img src="https://github.com/kimuiji.png" width="200" alt="kimuiji" /><br />
        <sub><b>김의지</b></sub>
      </a><br />
      상황
    </td>
    <td align="center">
      <a href="https://github.com/EunBi-24">
        <img src="https://github.com/EunBi-24.png" width="200" alt="EunBi-24" /><br />
        <sub><b>박은비</b></sub>
      </a><br />
      홈 · 안심카드
    </td>
    <td align="center">
      <a href="https://github.com/LEle-donut91">
        <img src="https://github.com/LEle-donut91.png" width="200" alt="LEle-donut91" /><br />
        <sub><b>이석현</b></sub>
      </a><br />
      요청
    </td>
    <td align="center">
      <a href="https://github.com/yrreba">
        <img src="https://github.com/yrreba.png" width="200" alt="yrreba" /><br />
        <sub><b>장서윤</b></sub>
      </a><br />
      나의 사람 / 보호자
    </td>  
  </tr>
</table>

### Contributors

<a href="https://github.com/LEle-donut91/LIKELION_14th_2SWU_FE/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=LEle-donut91/LIKELION_14th_2SWU_FE" alt="contributors" />
</a>

---

## 3. 기술 스택

모든 팀원이 동일한 환경에서 개발할 수 있도록 **JavaScript(ESM) · React 19.3.0 · Vite 8.3.1** 기준으로 통일했습니다.

| 구분 | 기술 | 용도 |
| --- | --- | --- |
| Language · Framework | JavaScript (ES Modules), React 19.3.0 | 컴포넌트 기반 UI 및 클라이언트 애플리케이션 개발 |
| Build · Package | Vite 8.3.1, npm | 개발 서버 실행, 프로덕션 빌드, 패키지 관리 |
| Routing | React Router DOM 7.18.4 | SPA 기반 페이지 이동 및 클라이언트 라우팅 |
| API · Server State | Axios 1.20.0, TanStack Query 5.107.1 | HTTP 통신, 서버 데이터 조회 · 캐싱 · 동기화 |
| Client State | Zustand 5.1.0 | 요청 작성 폼 등 클라이언트 상태 관리 |
| Styling | CSS Modules | 컴포넌트별 스타일 분리, 공통 스타일 관리 |
| UI · Interaction | Motion 14.2.0, React Modal 3.16.3, React Modal Sheet 5.6.0 | 드래그 정렬, 모달 및 바텀 시트 구현 |
| Infra · Deployment | Vercel | 프론트엔드 빌드 및 호스팅 |

---

## 4. 프로젝트 구조

프론트엔드 앱은 저장소의 `gyeot_fe/` 디렉터리에 있으며, **기능(feature) 단위**로 코드를 나눕니다.

```
src/
├── features/                # 기능 단위로 하위 디렉터리 구성
│   ├── card/                # 안심카드
│   ├── home/                # 홈
│   ├── relation/            # 나의 사람 및 보호자
│   ├── request/             # 요청
│   └── situation/           # 상황
│       ├── api/             # API를 요청하고 응답만 받는 용도
│       ├── components/      # 일반 컴포넌트
│       ├── constants/       # 상수
│       ├── hooks/           # 커스텀 훅
│       ├── pages/           # 페이지 컴포넌트
│       ├── services/        # API 응답 데이터를 정제
│       ├── stores/          # Zustand 클라이언트 상태
│       └── utils/           # 유틸 함수
│
├── shared/                  # 기능 간 공유 리소스
│   ├── api/                 # 공통 API 설정 (Axios 인스턴스 등)
│   ├── assets/              # 이미지, 아이콘 파일 등 정적 리소스
│   ├── components/          # Button, Modal 등 공유 UI
│   ├── constants/           # 공통 상수
│   ├── store/               # 공통 클라이언트 상태
│   └── utils/               # 공통 유틸 함수
│
├── App.jsx                  # 최상위 컴포넌트 및 페이지 라우팅 관리
├── App.module.css           # 최상위 레이아웃 스타일 관리 (가로 너비 등)
├── index.css                # 전역 스타일 관리 (기본 폰트 등)
└── main.jsx                 # React 애플리케이션 진입점
```

> `features/` 아래 5개 기능 디렉터리는 모두 `api / components / constants / hooks / pages / services / stores / utils`의 동일한 하위 구조를 가집니다. (위 트리에는 `situation`에만 펼쳐서 표기)

### 레이어 규칙

- `api/`는 요청 · 응답만 담당하고, 응답 가공이 필요하면 `services/`에서 처리합니다.
- 서버 데이터는 **TanStack Query**, 폼 입력 등 클라이언트 상태는 **Zustand**로 구분해 관리합니다.
- 두 개 이상의 기능에서 쓰는 코드는 `shared/`로 올립니다.

---

## 5. 라우팅

`src/App.jsx`에서 React Router DOM의 `BrowserRouter` · `Routes`로 라우팅을 관리합니다. 모바일 프레임(`styles.frame`) 안에서 앱이 렌더링되며, `ErrorBoundary`로 감싸 화면 오류 시 `ErrorFallback`을 보여줍니다.

### 경로 요약

| 영역 | 경로 | 화면 |
| --- | --- | --- |
| 공통 | `/` | 시작 (A-01) |
| 홈 | `/home` | 홈 (H-00) |
| 나의 사람 및 보호자 | `/relation` | 나의 사람 목록 (R-00) |
| | `/relation/acquaintance-invite` | 지인 초대 보내기 (R-01) |
| | `/relation/acquaintance-detail` | 지인 상세 (R-02) |
| | `/relation/acquaintance-shared` | 이 사람과 공유 중인 정보 (R-02-01) |
| | `/relation/received-invite` | 받은 초대 확인 (R-03) |
| | `/relation/reverse-invite` | 역초대 (N-01) |
| | `/relation/guardian-request` | 보호자 요청 (N-02) |
| | `/relation/received-guardian` | 받은 보호자 요청 (N-03) |
| | `/relation/release` | 관계 해제 (N-08) |
| | `/invitations/:token` | 초대 링크 진입 (화면 없이 알맞은 화면으로 이동) |
| 안심카드 | `/card` | 안심카드 요약 (C-00) |
| | `/card/basic` · `/health` · `/contact` · `/life` · `/message` | 기본정보 · 건강정보 · 연락 선호 · 생활정보 · 미리 남기는 말 (C-01~05) |
| | `/card/share` | 공유 관리 (C-06) |
| 상황 | `/situation` | 상황 (S-00) |
| | `/situation/create` | 상황 만들기 (H-01) |
| | `/situation/detail` | 상황 상세 (H-03) |
| | `/situation/manage` | 상황 · 참여자 관리 (H-03-05) |
| | `/situation/leave` | 참여 중단 (N-09) |
| | `/situation/past` | 지난 상황 (H-04) |
| | `/situation/past/detail` | 지난 상황 상세 (N-04) |
| 요청 | `/request/:id` | 도움 요청 작성 (H-03-02) |
| | `/request/info-preview/:id` | 공개 정보 확인 (H-03-02-01) |
| | `/request/send/:id` | 요청 발송 완료 (H-03-02-01) |
| | `/request/detail/:id` | 도움 요청 상세 (H-03-01) |
| | `/request/received-info/:id` | 전달받은 정보 (H-03-01-01) |
| | `/request/edit-form/:id` | 요청 수정 (H-03-01-02) |
| | `/request/edit-check/:id` | 수정 내용 확인 (H-03-01-02) |
| | `/request/assignee-reconfirm/:id` | 담당자 재확인 (N-05) |
| | `/request/ask-again/:id` | 다시 부탁하기 (N-06) |

---

## 6. 배포 방식

**Vercel**을 통해 프론트엔드를 빌드하고 호스팅하며, Vercel 기본 도메인 대신 커스텀 도메인을 사용합니다.

- 배포 URL: https://www.gyeot.shop/
- Root Directory: `gyeot_fe`
- Framework Preset: `Vite`
- Build Command: `npm run build`
- Output Directory: `dist`
- 배포 트리거: `main` 브랜치에 push / merge 시 자동 배포, PR마다 Preview 배포

---

## 7. 설치 및 실행

### 시작하기

```bash
# 1. 저장소 클론
git clone https://github.com/LEle-donut91/LIKELION_14th_2SWU_FE.git
cd gyeot_fe

# 2. 패키지 설치
npm install

# 3. 개발 서버 실행
npm run dev
```

### 환경 변수

프로젝트 루트(`gyeot_fe/`)에 `.env` 파일을 만들어 설정합니다.

```bash
VITE_API_BASE_URL=서버 API 주소
```

### 스크립트

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run build` | 프로덕션 빌드 (`dist/` 생성) |
| `npm run preview` | 빌드 결과물 로컬 미리보기 |

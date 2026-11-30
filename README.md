# 🤝 FE 협업 & 컨벤션 가이드

FE 팀 내 협업 방식과 컨벤션을 정리한 문서입니다.

## 📑 목차

1. [프로젝트 실행 방법](#-프로젝트-실행-방법)
2. [협업 워크플로우](#-협업-워크플로우)
3. [Git 브랜치 전략](#-git-브랜치-전략)
4. [브랜치 네이밍 컨벤션](#-브랜치-네이밍-컨벤션)
5. [커밋 컨벤션](#-커밋-컨벤션)
6. [코드 컨벤션](#-코드-컨벤션)
7. [Git 충돌 해결 가이드](#-git-충돌-해결-가이드)

---

## 🚀 프로젝트 실행 방법

```bash
# 프로젝트 디렉터리로 이동
cd gyeot_fe

# package.json에 나열된 모든 라이브러리 자동 설치
npm install

# 개발 서버 실행
npm run dev
```

---

## 🔄 협업 워크플로우

### ⭐ 1. 서브 이슈 생성

1. GitHub `Issues` 탭 → 우측 **필터링** 적용
    - **특정 화면을 작업하고 싶다면**
        - Labels: 🖥️ `screen`
        - Assignees: 본인 GitHub ID
    - **여러 화면을 동시에 수정하고 싶다면**
        - Labels: 🏷️ `domain`
        - Assignees: 본인 GitHub ID
    - **공통 파일 / 프로젝트 설정을 수정하고 싶다면**
        - Labels: 🧩 `share`
        - Assignees: 본인 GitHub ID
2. 필터링 후 **원하는 Issue**를 클릭 → `Create sub-issue` 클릭
3. **Issue 템플릿** 3개 중 선택 (Bug Report / Feature Request / Maintenance Issue)
4. 내용을 작성한 뒤 **Issue 생성** (Create)

### 🧑‍💻 2. 작업 진행

1. [브랜치 네이밍 컨벤션](#-브랜치-네이밍-컨벤션)을 확인한 뒤, `develop`에서 **새 브랜치 생성**
2. [코드 컨벤션](#-코드-컨벤션)과 [커밋 컨벤션](#-커밋-컨벤션)을 지키며 본인 브랜치에서 작업

### 🔃 3. PR & Merge
1. 작업 완료 후 `develop`으로 **PR**
2. 충돌이 나지 않으면 각자 **Merge**
3. Git 충돌이 나면 [Git 충돌 해결 가이드](#-git-충돌-해결-가이드) 참고

### 📝 4. Merge 후 할 일

1. **Merge 알림 연락** (예: `PR #15 머지 완료`)
2. 본인이 만든 **Sub Issue 닫기**
    > ⚠️ **주의: Parent Issue는 닫으면 안 됨**
3. 다른 팀원은 `develop` → **본인이 현재 작업 중인 로컬 브랜치**에 머지해 반영한 뒤 이어서 개발
    - Git 충돌이 나면 [Git 충돌 해결 가이드](#-git-충돌-해결-가이드) 참고

---

## 🌿 Git 브랜치 전략

> **Git Flow 방식을 따르되, `release` 브랜치는 사용하지 않습니다.**

### 브랜치 종류

| 브랜치 | 설명 |
| --- | --- |
| `main` | 배포 가능한 안정 상태 |
| `develop` | 각 기능 브랜치가 merge되는 통합 개발 브랜치 |
| `feature` | 새로운 기능을 개발하는 브랜치 |
| `hotfix` | 출시된 제품의 버그를 고치기 위한 브랜치 |

### 개발 흐름

1. 신규 기능 개발 시 `develop` 브랜치를 기준으로 `feature` 브랜치를 생성해 작업합니다.
2. 작업이 완료된 `feature` 브랜치는 `develop`으로 Merge 합니다.
3. 모든 개발을 마치고 `develop`에서 충분한 테스트를 거친 뒤, `main`으로 Merge하여 제품을 출시합니다.
4. 상용 배포 이후 `develop`에서 발견되지 못한 새로운 버그는 `hotfix` 브랜치에 반영한 뒤 `main`으로 Merge 합니다.

---

## 🏷️ 브랜치 네이밍 컨벤션

> **`<타입>/#<Sub Issue 번호>-<화면명>-<간단한 설명>`**
>
> (+추가) 공통 파일일 경우 화면명은 생략합니다.

### 📌 타입 종류 (prefix)

| 타입 | 설명 |
| --- | --- |
| `feat` | 새로운 기능 개발 |
| `fix` | 버그 수정 |
| `hotfix` | 급한 버그 수정 (보통 `main`에서 따와서 바로 `main`에 PR) |
| `design` | CSS 등 사용자 UI 디자인 변경 |
| `style` | 코드 스타일 수정 - 코드 포맷 변경, 세미콜론 누락 (기능 변경 없음) |
| `refactor` | 리팩토링 (기능 변경 없이 구조 개선) |
| `test` | 테스트 코드 관련 |
| `chore` | 문서 수정, 세팅 변경 등 잡일 |

### 🔎 예시

- `feat/#12-splash-ui`
- `fix/#15-login-api`
- `refactor/#18-onboarding-ui`

---

## 💬 커밋 컨벤션

**커밋 헤더**를 붙여서 작성합니다.

- 예시
    - `feat: 로그인 UI 구현`
    - `fix: 회원가입 API 연동 버그 해결`
    - `docs: README 수정`
    - `chore: React 초기 세팅`

| 커밋 헤더 | 설명 |
| --- | --- |
| `feat` | 새로운 기능을 추가할 경우 |
| `fix` | 버그/에러를 고친 경우 |
| `hotfix` | 급하게 치명적인 버그를 고쳐야 하는 경우 |
| `design` | CSS 등 사용자 UI 디자인 변경 |
| `style` | 코드 스타일 수정 - 코드 포맷 변경, 세미콜론 누락 (기능 변경 없음) |
| `refactor` | 프로덕션 코드(비즈니스 로직)의 리팩토링 (변수 이름 변경 포함) |
| `comment` | 필요한 주석 추가 및 변경 |
| `docs` | 문서(README 등)를 수정한 경우 |
| `test` | 테스트 코드 추가/수정, 테스트 리팩토링 |
| `resource` | 이미지, json 파일 등 추가·편집 등의 변경사항 |
| `rename` | 파일 혹은 폴더명을 수정하거나 옮기는 작업만 한 경우 |
| `remove` | 파일을 삭제하는 작업만 수행한 경우 |
| `chore` | 그 외 기타 작업 (초기 세팅, 설정 파일 수정 등 잡일) |

---

## 🧑‍🎨 코드 컨벤션

### 📌 파일명 규칙

| 폴더 | 네이밍 규칙 | Case | 예시 |
| --- | --- | --- | --- |
| 페이지 컴포넌트 | 페이지명 | `PascalCase` | `Login.jsx` |
| 페이지 컴포넌트의 CSS 파일 | 페이지명.module.css | `PascalCase` | `Login.module.css` |
| 일반 컴포넌트 | 역할 | `PascalCase` | `Form.jsx` |
| 일반 컴포넌트의 CSS 파일 | 컴포넌트명.module.css | `PascalCase` | `Form.module.css` |
| `assets/`의 png·svg 파일 | 간단한 설명 | `camelCase` | `homeNav.svg`, `myPageNav.svg` |
| `api/` | 기능/역할 + Api | `camelCase` | `loginApi.js` |
| `constants/` | 기능명 + Constants | `camelCase` | `homeConstants.js`, `requestConstants.js` |
| `hooks/` | use + 기능/역할 | `camelCase` | `useLogin.js` |
| `services/` | 기능/역할 + Service | `camelCase` | `requesterService.js` |
| `utils/` | 기능/역할 | `camelCase` | `alert.js` |

### 🧾 그 외 명명 규칙

> 페이지명을 억지로 포함할 필요는 없습니다.

| 구분 | 네이밍 규칙 | Case | 예시 |
| --- | --- | --- | --- |
| **컴포넌트명** | 컴포넌트 파일명과 동일하게 | `PascalCase` | `RecordCard` |
| **변수명** | 역할/의미 명시 | `camelCase` | `recordList` |
| **함수명** | 동작/기능 명시 | `camelCase` | `getRecord()` |
| **Boolean 변수** | `is` / `has` / `can` + 역할 | `camelCase` | `isLoading` |
| **상수명** | 역할/의미 명시 | `UPPER_SNAKE_CASE` | `MAX_FILE_SIZE` |
| **Hook명** | `use` + 관리하는 기능 | `camelCase` | `useRecord()` → 기록 상태/로직 관리<br>`useAuth()` → 로그인·인증 상태/로직 관리 |
| **Event Handler** | `handle` + 대상 + 동작 | `camelCase` | `handleRecordSave()` → 경비 기록 저장 |
| **CSS className** | 역할 + UI 요소 | `camelCase` | `loginBtn` |

---

## 🛠️ Git 충돌 해결 가이드

### 1️⃣ develop → feature 브랜치로 Merge

`develop`의 최신 내용을 **현재 작업 중인 feature 브랜치**에 반영합니다.

```bash
git checkout feature/login
git merge develop
```

### 2️⃣ VSCode로 열어서 충돌 구간 찾기

```text
<<<<<<< HEAD
print("로그인 성공")
=======
print("Login success")
>>>>>>> develop
```

- `<<<<<<< HEAD` ~ `=======` : **현재 브랜치(feature)** 의 내용
- `=======` : 두 버전의 경계
- `=======` ~ `>>>>>>> develop` : **merge하려는 브랜치(develop)** 의 내용

### 3️⃣ 원하는 최종 코드로 직접 수정

```text
print("로그인 성공 (Login success)")
```

> ‼️ 반드시 `<<<<<<<`, `=======`, `>>>>>>>` 표식은 **삭제**할 것!

수정을 마친 뒤에는 변경 사항을 커밋하여 Push합니다.

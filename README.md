<!-- ZETA_DEPLOYMENT_START -->

## Live Demo & GitHub Repository

| Item | Link |
|---|---|
| Live Website | [Open Portfolio](https://cody26jade.github.io/M_1-1/) |
| GitHub Repository | [View Source Code](https://github.com/cody26jade/M_1-1) |
| Mission | Codyssey AI All-in-One M_1-1 |
| Deployment | GitHub Pages |
| Date | 2026-12-22 |

<!-- ZETA_DEPLOYMENT_END -->

# CHANGYOUNG JO | Engineering x AI

## 프로젝트 개요

Codyssey AI All-in-One M_1-1 미션으로 제작한
개인 전문경력 및 AI 프로젝트 포트폴리오 웹사이트입니다.

## 주요 기능

- 자기소개 및 전문경력 소개
- 연구 분야 및 보유 기술 소개
- AI 프로젝트 소개
- 반응형 웹 디자인
- 모바일 메뉴
- 다크 모드 및 라이트 모드
- 타이핑 애니메이션
- 페이지 상단 이동 버튼
- Contact 입력값 검증
- GitHub API 연동

## 사용 기술

- HTML5
- CSS3
- JavaScript
- GitHub REST API
- Git / GitHub
- VS Code

## 실행 방법

1. 프로젝트를 다운로드합니다.
2. VS Code에서 프로젝트 폴더를 엽니다.
3. Live Server로 index.html을 실행합니다.

## 참고 사항

Contact는 입력값 검증 기능이며 실제 이메일을
전송하지 않습니다.

GitHub API 연동에는 인터넷 연결이 필요합니다.

모바일 입력 기능시험은 32/32 합격하였습니다.
전체 모바일 시험은 70/72이며, 실패 2건은
시험용 임시 CSS 복원 검증 항목입니다.

## Author

CHANGYOUNG JO (조창영)

Engineering x Artificial Intelligence

2026 Codyssey AI All-in-One


<!-- ZETA_NEITO_R06_START -->

---

## 학습 요구사항별 구현 내용 및 설계 근거

### 01. 반응형 웹 디자인

- viewport 메타 태그와 CSS 미디어 쿼리를 사용하였다.
- 600px 이하에서는 주요 Grid 영역에 모바일 1열 배치를 적용한다.
- 601px 이상에서는 주요 카드 영역을 2열로 확장한다.
- 901px 이상에서는 콘텐츠에 따라 3~4열로 확장한다.
- 화면 크기에 따른 가독성과 콘텐츠 배치 공간을 고려하여 분기점을 선택하였다.

### 02. 테마 전환 및 클래스 기반 UI

- localStorage에 사용자가 선택한 테마를 저장한다.
- 페이지를 다시 열어도 이전 테마 설정을 유지하도록 구현하였다.
- classList.toggle()을 사용하여 light-theme과 dark-theme 클래스를 전환한다.
- CSS 클래스 선택자를 통해 화면 스타일을 변경한다.
- 기존 data-theme 속성도 호환성을 위해 유지한다.

### 03. 애니메이션 및 사용자 경험

- 타이핑 애니메이션으로 첫 화면의 핵심 메시지를 전달한다.
- 부드러운 스크롤을 통해 페이지 이동의 연속성을 제공한다.
- prefers-reduced-motion을 고려하여 불필요한 움직임을 줄인다.
- 애니메이션은 사용자 경험 개선을 목적으로 적용하였다.

### 04. GitHub API 상태별 UI

- loading: 데이터를 불러오는 상태를 안내한다.
- success: 공개 프로젝트를 화면에 표시한다.
- empty: 표시할 데이터가 없음을 안내한다.
- timeout: API 응답 시간 초과를 안내한다.
- error: API 호출 실패를 안내한다.
- API 실패 시에도 기존 정적 프로젝트는 이용할 수 있다.
- STATE.githubStatus와 data-state를 통해 API 상태를 관리한다.

### 05. 입력값 유효성 검사

- 이름, 이메일, 메시지의 필수 입력 여부를 확인한다.
- 이메일 형식의 유효성을 검사한다.
- 잘못된 입력에 대해 오류 메시지와 aria-invalid를 적용한다.
- 입력 오류가 있는 필드에 포커스를 이동한다.
- 현재 문의 기능은 입력 검증 실습이며 실제 이메일을 전송하지 않는다.

### 06. HTML, CSS, JavaScript 역할 분리

| 파일 | 역할 |
|---|---|
| index.html | 콘텐츠 구조 및 시맨틱 마크업 |
| css/styles.css | 디자인 및 반응형 레이아웃 |
| js/app.js | 이벤트, 상태 관리 및 API 처리 |

파일별 역할을 분리하여 유지보수성과 코드 가독성을 높였다.

### 07. 시맨틱 HTML 및 접근성

- nav 요소를 사용하여 내비게이션 영역을 구분한다.
- main 요소를 사용하여 주요 콘텐츠 영역을 구분한다.
- section 요소를 사용하여 콘텐츠를 주제별로 구분한다.
- aria-label을 활용하여 요소의 목적을 설명한다.
- aria-expanded와 aria-controls를 통해 메뉴 상태와 제어 대상을 전달한다.
- 의미 있는 HTML 구조를 통해 접근성과 유지보수성을 개선한다.

### 08. CSS 사용자 정의 변수

- :root에 공통 색상과 폰트 변수를 정의한다.
- --font-family-base로 기본 글꼴을 관리한다.
- --font-size-base로 기본 글자 크기를 관리한다.
- var()를 통해 공통 설정을 재사용한다.
- 디자인 설정을 중앙에서 관리하여 일관성을 확보한다.

### 09. 이벤트 리스너 선택 근거

- addEventListener()를 사용하여 HTML 구조와 JS 동작을 분리한다.
- 고정된 버튼과 메뉴에는 직접 이벤트 리스너를 적용한다.
- 이벤트 위임은 부모 요소에서 하위 요소의 이벤트를 처리하는 방식이다.
- 동적으로 생성되는 요소가 많을 때 이벤트 위임이 유리하다.
- 현재 프로젝트에서는 고정된 UI 요소가 주요 이벤트 대상이므로 직접 등록 방식을 선택하였다.

### 10. 이벤트, 상태, UI의 관계

사용자 이벤트 발생 -> STATE 변경 -> DOM 및 UI 갱신

- 메뉴 버튼 클릭 시 menuOpen 상태를 변경한다.
- 상태에 따라 메뉴 클래스와 접근성 속성을 갱신한다.
- 테마 버튼 클릭 시 theme 상태를 변경한다.
- 변경된 상태를 CSS 클래스와 화면에 반영한다.

### 11. 비동기 API 처리

- async/await와 fetch()를 사용한다.
- API 응답의 정상 여부를 확인한다.
- JSON 응답을 읽고 데이터 구조를 검사한다.
- try/catch로 예외 상황을 처리한다.
- AbortController를 통해 응답 지연에 대응한다.
- 비동기 처리를 통해 API 응답을 기다리는 동안에도 화면을 이용할 수 있도록 한다.

### 12. filter() 및 map() 데이터 처리

GitHub API -> filter() -> map() -> STATE -> 화면 렌더링

- filter(): 허용된 공개 저장소만 선별한다.
- map(): 저장소 이름, 언어, 별 개수 등 화면에 필요한 데이터로 변환한다.
- 변환된 배열을 STATE.repositories에 저장한다.
- 저장된 데이터를 기반으로 프로젝트 카드를 생성한다.

### 13. Flexbox와 Grid 비교

| 구분 | Flexbox | Grid |
|---|---|---|
| 배치 차원 | 1차원 | 2차원 |
| 주요 특징 | 한 방향 정렬 | 행과 열 배치 |
| 적용 대상 | 메뉴, 버튼, 기술 태그 | 소개, 연구, 기술, 프로젝트 카드 |
| 선택 이유 | 요소 간 정렬에 적합 | 다열 콘텐츠 배치에 적합 |

콘텐츠의 배치 특성에 따라 두 레이아웃 방식을 구분하여 적용하였다.

### 14. 중앙 STATE 객체

중앙 STATE 객체의 구성은 다음과 같다.

    const STATE = {
        theme: "dark",
        menuOpen: false,
        githubStatus: "idle",
        repositories: []
    };

- theme: 현재 테마
- menuOpen: 모바일 메뉴 열림 여부
- githubStatus: API 처리 상태
- repositories: 화면에 표시할 저장소 데이터

상태를 한곳에서 관리하여 이벤트 처리와 UI 갱신의 관계를 명확하게 하였다.

### 15. 모바일 퍼스트 설계

- 주요 Grid 영역은 모바일 1열 배치를 기본으로 정의한다.
- min-width: 601px에서 태블릿 레이아웃으로 확장한다.
- min-width: 901px에서 데스크톱 레이아웃으로 확장한다.
- 좁은 화면에서 콘텐츠 가독성을 먼저 확보하기 위해 모바일 퍼스트 방식을 선택하였다.
- 기존 모바일 메뉴 및 세부 여백에 대한 max-width 규칙은 호환성을 위해 유지한다.

<!-- ZETA_NEITO_R06_END -->

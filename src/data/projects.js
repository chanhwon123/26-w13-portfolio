// 📁 포트폴리오 데이터 — 1교시에 직접 채웁니다.
// 화면(App.jsx)은 이 데이터를 읽어서 그립니다. 내용은 여기서, 모양은 화면 코드에서!
//
// - url:     내 배포 사이트 주소 (GitHub Pages 또는 Netlify) — 직접 접속해서 열리는지 확인한 주소만!
// - code:    내 Fork 저장소 주소 (https://github.com/<내아이디>/<저장소이름>)
// - summary: 이 결과물이 무엇인지 한 줄
// - learned: 이 결과물로 배운 점 한 줄 (그 주차 README 회고를 참고하세요)
// - image:   public/screenshots/ 에 넣은 스크린샷 파일 이름 (예: 'w04-calculator.png')

export const profile = {
  name: '노찬훤',      // 이름 (또는 닉네임)
  intro: '프론트엔드 개발자',     // 한 줄 소개
  github: 'https://github.com/chanhwon123',    // https://github.com/chanhwon123
}

export const projects = [
  {
    week: 4, title: '계산기', repo: '26-w04-calculator',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://chanhwon123.github.io/calculator/',
    code: 'https://github.com/chanhwon123/calculator',
    summary: '기본 사칙연산 기능을 제공하는 웹 계산기입니다.',
    learned: '프롬프트 기반으로 UI와 연산 로직을 구성하고 GitHub Pages로 배포하는 흐름을 익혔습니다.',
    image: 'w04-calculator.png',
  },
  {
    week: 4, title: '반응형 프로필 카드', repo: '26-w04-profilecard',
    tools: ['Gemini', 'GitHub Pages'],
    url: 'https://chanhwon123.github.io/26-w04-profilecard/',
    code: 'https://github.com/chanhwon123/26-w04-profilecard',
    summary: '화면 크기에 맞춰 레이아웃이 반응하는 개인 프로필 카드 페이지입니다.',
    learned: '반응형 스타일링과 웹 페이지 구조를 깔끔하게 분리해 배포하는 방법을 배웠습니다.',
    image: 'w04-profilecard.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (인라인 생성)', repo: '26-w05-web-inline',
    tools: ['Copilot 인라인', 'GitHub Pages'],
    url: 'https://chanhwon123.github.io/26-w05-web-inline/',
    code: 'https://github.com/chanhwon123/26-w05-web-inline',
    summary: 'Copilot 인라인 생성 기능을 활용해 만든 보안회사 소개 웹사이트입니다.',
    learned: '코드 작성 중 인라인 제안을 활용해 섹션별 마크업과 스타일을 빠르게 다듬는 법을 익혔습니다.',
    image: 'w05-web-inline.png',
  },
  {
    week: 5, title: '보안회사 웹사이트 (Plan 모드)', repo: '26-w05-web-plan',
    tools: ['Copilot Plan 모드', 'GitHub Pages'],
    url: 'https://chanhwon123.github.io/26-w05-web-plan/',
    code: 'https://github.com/chanhwon123/26-w05-web-plan',
    summary: '구현 계획을 먼저 세운 뒤 Plan 모드로 제작한 보안회사 웹사이트입니다.',
    learned: '무작정 코드를 생성하기보다 구조를 먼저 계획한 뒤 구현할 때 결과물이 더 일관된다는 점을 배웠습니다.',
    image: 'w05-web-plan.png',
  },
  {
    week: 6, title: '사과게임', repo: '26-w06-apple',
    tools: ['Copilot Agent', 'PRD', 'GitHub Pages'],
    url: 'https://chanhwon123.github.io/26-w06-apple/',
    code: 'https://github.com/chanhwon123/26-w06-apple',
    summary: '합이 10이 되도록 숫자를 조합해 없애는 브라우저 기반 사과게임입니다.',
    learned: 'PRD로 규칙을 먼저 정리하고 에이전트와 협업하며 게임 상태와 판정 로직을 구현하는 과정을 경험했습니다.',
    image: 'w06-apple.png',
  },
  {
    week: 7, title: '지뢰찾기', repo: '26-w06-minesweeper',
    tools: ['PRD', 'GitHub Pages'],
    url: 'https://chanhwon123.github.io/26-w06-minesweeper/',
    code: 'https://github.com/chanhwon123/26-w06-minesweeper',
    summary: '지뢰를 피하며 칸을 열어 나가는 웹 기반 지뢰찾기 게임입니다.',
    learned: '브랜치 병합과 GitHub Pages 배포 경로를 맞추는 과정에서 저장소 관리와 배포 설정의 중요성을 체감했습니다.',
    image: 'w06-minesweeper.png',
  },
  {
    week: 8, title: '투두리스트', repo: '26-w08-todo',
    tools: ['Codespaces', 'Tailwind', 'GitHub Pages'],
    url: 'https://chanhwon123.github.io/26-w08-todo/',
    code: 'https://github.com/chanhwon123/26-w08-todo',
    summary: '할 일 추가, 완료 체크, 관리가 가능한 투두리스트 웹앱입니다.',
    learned: 'Tailwind CSS로 빠르게 UI를 구성하고 클라우드 개발 환경과 GitHub Pages로 배포하는 흐름을 익혔습니다.',
    image: 'w08-todo.png',
  },
  {
    week: 9, title: '감정 일기', repo: '26-w09-diary',
    tools: ['React', 'Supabase', 'Netlify'],
    url: 'https://chanhwon123.github.io/26-w09-diary/',
    code: 'https://github.com/chanhwon123/26-w09-diary',
    summary: '오늘의 감정과 기록을 남기고 관리할 수 있는 감정 일기 서비스입니다.',
    learned: 'React 컴포넌트 구조와 외부 서비스 연동을 다루며 상태 관리와 배포 흐름을 정리했습니다.',
    image: 'w09-diary.png',
  },
  {
    week: 10, title: '날씨·미세먼지 대시보드', repo: '26-w10-weather',
    tools: ['Antigravity', 'Open-Meteo API', 'React'],
    url: 'https://chanhwon123.github.io/26-w10-weather/',
    code: 'https://github.com/chanhwon123/26-w10-weather',
    summary: '외부 API 데이터를 불러와 날씨와 미세먼지 정보를 보여주는 대시보드입니다.',
    learned: 'Open-Meteo API 응답 데이터를 가공해 화면에 시각화하고 비동기 상태를 다루는 법을 배웠습니다.',
    image: 'w10-weather.png',
  },
  {
    week: 11, title: '모바일 OTP', repo: '26-w11-mobile-otp',
    tools: ['Web Crypto API', 'React'],
    url: 'https://chanhwon123.github.io/26-w11-mobile-otp/',
    code: 'https://github.com/chanhwon123/26-w11-mobile-otp',
    summary: '시간 기반 일회용 비밀번호(TOTP) 인증 흐름을 구현한 웹 도구입니다.',
    learned: 'Web Crypto API와 OTP 생성 원리를 다뤄보며 인증 코드가 만들어지는 보안 메커니즘을 이해했습니다.',
    image: 'w11-mobile-otp.png',
  },
  {
    week: 12, title: '비밀번호 보안 도구', repo: '26-w12-password',
    tools: ['Vite 직접 구성', 'Web Crypto API', 'HIBP API'],
    url: 'https://chanhwon123.github.io/26-w12-password/',
    code: 'https://github.com/chanhwon123/26-w12-password',
    summary: '비밀번호 강도 확인과 유출 여부 조회 등을 지원하는 보안 도구입니다.',
    learned: 'Vite 환경을 직접 구성하고 암호화 API 및 외부 조회 API를 연동하며 보안 도구의 동작 방식을 익혔습니다.',
    image: 'w12-password.png',
  },
]
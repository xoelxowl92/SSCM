---
paths:
  - "frontend/**"
---

# Frontend 규칙 (React)

> 상태: 제안. 구현 착수 전에 사용자 검토로 확정한다. (`docs/07-conventions.md`)

- Vite + TypeScript(strict), React Router.
- 폴더: `src/pages/`(화면), `src/components/`(공용 UI), `src/api/`(API 호출), `src/lib/`(유틸).
- API 호출은 `src/api/`에만 둔다. 화면 컴포넌트에서 `fetch`를 직접 쓰지 않는다.
- `any` 금지. API 응답 타입을 정의한다.
- 상태 관리 라이브러리는 필요해질 때 도입한다 (MVP는 React 기본 기능).
- UI 문구는 한국어.
- 권한에 따라 버튼을 숨기는 것은 편의일 뿐이다. 권한 검사는 서버가 한다.

미정: UI 컴포넌트 라이브러리, ESLint/Prettier 규칙, 프론트엔드 테스트 범위

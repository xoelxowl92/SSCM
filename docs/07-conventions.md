# 07. 코딩 컨벤션

상태: 초안 — 규칙 본문은 `.claude/rules/`에 있고, 대부분 **제안** 상태다. 구현 착수 전에 사용자 검토로 확정한다.

## 규칙 파일

Claude Code는 `.claude/rules/`의 규칙을 자동으로 읽는다. `paths`가 있는 규칙은 해당 경로의 파일을 다룰 때만 읽는다. 사람도 같은 파일을 기준으로 삼는다.

| 파일 | 적용 경로 | 내용 | 상태 |
|---|---|---|---|
| [backend-java.md](../.claude/rules/backend-java.md) | `backend/**` | 패키지 구조, 작성 규칙, 테스트 | 제안 |
| [frontend.md](../.claude/rules/frontend.md) | `frontend/**` | 폴더 구조, API 호출, 타입 | 제안 |
| [security.md](../.claude/rules/security.md) | `backend/**`, `frontend/**` | 결재 통제, 인증·권한, 입력 검증, 민감정보 | 초안 |
| [docs.md](../.claude/rules/docs.md) | `docs/**`, `specs/**` | 문서 작성, 승인 상태, ID 규칙 | 초안 |
| [git-workflow.md](../.claude/rules/git-workflow.md) | 항상 | main 단일 브랜치(확정), 커밋 메시지(제안) | 초안 |

## 확정된 공통 규칙

- 코드 식별자·커밋 메시지는 영어, 문서·UI 문구는 한국어
- 회사명을 쓰지 않는다. 루트 패키지 `com.scomp.sscm`
- UTF-8, LF (`.editorconfig`, `.gitattributes`)
- 비밀번호·토큰·서버 주소 하드코딩 금지

## 빌드·실행 명령

구현 착수 시(로드맵 P-01) 확정해 `CLAUDE.md`에 적는다. 에이전트는 이 명령으로 자기 작업을 검증한다.

| 목적 | 명령 | 상태 |
|---|---|---|
| Backend 테스트 | 미정 (예: `mvn -f backend/pom.xml test`) | 미정 |
| Backend 실행 | 미정 | 미정 |
| Frontend 빌드·테스트 | 미정 (예: `npm --prefix frontend run build`) | 미정 |
| Frontend 실행 | 미정 | 미정 |

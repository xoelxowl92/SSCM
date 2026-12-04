# ADR-0004: Claude 자동 리뷰를 push 단위로 실행한다

- 상태: 승인
- 날짜: 2026-12-04

## 배경
사용자는 Claude가 GitHub에서 변경을 자동 리뷰하기를 원했다. 일반적인 방식은 PR 리뷰지만, SSCM은 `main` 단일 브랜치로 운영해 PR이 없다 (ADR-0003).

## 결정
- `main`에 push될 때 push된 커밋 범위를 한 번에 리뷰하고, 결과를 커밋 코멘트로 남긴다. 커밋마다 리뷰하지 않는다 (사용자 판단: push 단위가 낫다).
- 자동 실행은 코드(`backend/`, `frontend/`)가 바뀐 push로 한정한다. 문서 리뷰는 수동 실행으로 한다.
- 이슈에서 `@claude`로 Claude를 호출할 수 있게 한다 (`anthropics/claude-code-action@v1`).
- 인증은 구독 토큰(`CLAUDE_CODE_OAUTH_TOKEN`) 우선, 없으면 API 키(`ANTHROPIC_API_KEY`). Secret이 없으면 건너뛴다.

## 대안
- `claude-code-action`의 자동화 모드를 push 이벤트에 쓰는 방식: 공식 문서의 지원 이벤트 목록에 push가 없어 제외하고, push 리뷰는 Claude Code CLI(`claude -p`)를 직접 실행하는 방식으로 구현했다.
- 커밋마다 리뷰: 비용이 커지고, 커밋 직전 리뷰는 로컬 `/review-changes`로 충분해 제외.

## 결과
- 설정 방법과 보안·비용은 `docs/github-actions.md`.
- Secret 등록은 사용자가 GitHub에서 직접 해야 한다.

# GitHub Actions: Claude 리뷰와 @claude

## 워크플로

| 파일 | 언제 | 하는 일 |
|---|---|---|
| `.github/workflows/claude-review.yml` | `main`에 push될 때, **코드(`backend/`, `frontend/`)가 바뀐 경우만** | push된 커밋 범위를 리뷰하고 결과를 마지막 커밋의 커밋 코멘트로 남긴다 |
| | Actions 탭에서 수동 실행 | 입력한 커밋 범위(문서 포함)를 리뷰한다. 설계 단계 문서 리뷰에 쓴다 |
| `.github/workflows/claude.yml` | 이슈 제목·본문·코멘트에 `@claude` | Claude가 이슈에 답하거나 작업한다 |

리뷰 기준은 저장소의 `.claude/agents/code-reviewer.md`, `security-reviewer.md`, `spec-reviewer.md`와 `docs/constitution.md`다. 로컬 `/review-changes`와 같은 기준을 쓴다.

### 왜 PR이 아니라 push인가
1인 프로젝트로 `main` 하나만 쓰기 때문에 PR이 생기지 않는다 (ADR-0003). 커밋마다 리뷰하는 대신 push 단위로 묶어서 리뷰한다. 커밋 직전 리뷰는 로컬에서 `/review-changes`로 한다 (추가 비용 없음).

## 처음 설정 (사용자가 GitHub에서 직접)

인증 Secret을 **하나만** 등록한다. 등록하기 전에는 워크플로가 실행되어도 아무것도 하지 않고 건너뛴다.

**A. Claude 구독(Pro/Max) 사용 — 추천**
1. 로컬 터미널에서 `claude setup-token` 실행 → 출력된 토큰 복사
2. GitHub 저장소 → Settings → Secrets and variables → Actions → New repository secret
3. 이름 `CLAUDE_CODE_OAUTH_TOKEN`, 값에 토큰 붙여넣기

**B. Anthropic API 키 사용 (사용량만큼 과금)**
1. console.anthropic.com에서 API 키 발급
2. 같은 위치에 이름 `ANTHROPIC_API_KEY`로 등록

둘 다 등록하면 `CLAUDE_CODE_OAUTH_TOKEN`을 우선 쓴다.

Claude GitHub App 설치는 필요 없다. 워크플로가 기본 `GITHUB_TOKEN`으로 동작한다 (코멘트 작성자는 `github-actions` 봇으로 표시).

## 보안

- 공개 저장소지만 **쓰기 권한이 있는 사용자만** `@claude`를 호출할 수 있다 (액션 기본 동작). 외부인이 코멘트로 호출해 사용량을 쓰는 일은 없다.
- 봇은 호출할 수 없다.
- push 리뷰는 저장소에 push할 수 있는 사람(본인)만 일으킬 수 있다.
- 리뷰 단계의 Claude는 읽기 도구와 `git diff/log/show`만 쓸 수 있고, 파일을 고치지 않는다.
- 수동 실행의 커밋 범위 입력은 형식을 검증한 뒤 사용한다.
- Secret 값은 로그에 출력하지 않는다. 액션의 `show_full_output`은 켜지 않는다.

## 비용

- 설계 단계에는 문서만 바뀌므로 push 리뷰가 실행되지 않는다.
- 구현 단계에서는 코드가 바뀐 push마다 한 번 실행된다 (최대 30턴). 구독 토큰이면 구독 사용량에서, API 키면 토큰 사용량만큼 과금된다.
- 비용을 줄이려면 여러 커밋을 모아서 push한다.

## 끄기

GitHub 저장소 → Actions → 워크플로 선택 → `...` → Disable workflow. 또는 Secret을 삭제하면 실행되어도 건너뛴다.

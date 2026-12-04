# Git 작업 규칙

## 브랜치 (확정)
- 1인 프로젝트이므로 `main` 브랜치 하나만 쓴다. 기능 브랜치와 PR 흐름은 쓰지 않는다.
- 원격: `origin` (https://github.com/xoelxowl92/SSCM)

## 커밋
- 커밋·push는 사용자가 요청할 때만 한다.
- 커밋 메시지는 영어, Conventional Commits 형식: `feat:`, `fix:`, `docs:`, `test:`, `refactor:`, `chore:` (제안)
  - 스펙 작업이면 범위에 기능 ID를 쓴다. 예: `feat(005): add approval submission API`
  - 본문에 관련 요구사항·작업 ID를 적는다. 예: `Refs: R-003, T004`
- 커밋 하나에 서로 다른 작업을 섞지 않는다. `main`에 바로 쌓이므로 작업 단위로 작게 커밋해 되돌리기 쉽게 한다.
- `.env`, 비밀번호, 토큰, `data/`(로컬 저장소·DB)는 커밋하지 않는다.

## 되돌리기 어려운 명령
- force push, `git reset --hard`, `git clean`, 커밋 기록 재작성(rebase 등), 재귀 삭제는 사용자의 명시적 지시 없이 하지 않는다.
- 이 명령들은 훅(`.claude/hooks/guard-dangerous-commands.mjs`)이 실행 전에 사용자 확인을 받는다. force push는 권한 설정에서도 차단되어 있어, 꼭 필요하면 사용자가 터미널에서 직접 실행한다.

---
paths:
  - "docs/**"
  - "specs/**"
---

# 문서 작성 규칙

- 한국어로 쓴다. 코드 식별자, 경로, 명령은 백틱으로 감싼다.
- 확정된 내용과 Claude의 제안을 구분한다. 사용자가 확정하지 않은 내용은 "제안"이라고 표시한다.
- frontmatter가 있는 문서(`docs/constitution.md`, `specs/**`)의 `status`를 `approved`로 바꾸지 않는다. 승인은 사용자가 `/approve`로만 한다.
- 승인된 문서를 고쳐야 하면 고치기 전에 사용자에게 알리고, `status`를 `draft`로 되돌린다.
- 요구사항은 EARS 형식, 요구사항 ID는 `R-NNN`, 작업 ID는 `T-NNN`(tasks.md에서는 `T001`). ID는 재사용하지 않는다. 삭제한 요구사항은 지우지 말고 "삭제됨"으로 표시한다.
- 결정이 생기면 `CLAUDE.md`의 확정된 결정 표, 관련 ADR, `docs/open-questions.md`를 함께 갱신한다.
- 문서 사이의 참조는 상대 경로 링크로 건다.
- 문서 상태를 바꾸면 `docs/README.md`, `specs/README.md`의 상태 표도 함께 고친다.

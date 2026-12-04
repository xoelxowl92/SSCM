---
name: progress
description: SSCM 프로젝트의 현재 진행 상황을 요약한다. 사용자가 "어디까지 했지", "현황", "다음에 뭐 해"라고 묻거나 새 세션을 시작해 맥락을 잡을 때 사용한다.
---

# 진행 상황 요약

다음을 읽고 짧게 요약한다. 파일을 고치지 않는다.

1. `CLAUDE.md`: 현재 단계
2. `docs/roadmap.md`: 단계별 작업 상태
3. `docs/README.md`: 설계 문서 상태, `docs/constitution.md`의 승인 상태
4. `specs/README.md` 기능 목록과 각 `specs/NNN-*/*.md`의 frontmatter `status`. 둘이 다르면 불일치를 알린다.
5. 진행 중인 tasks.md의 체크되지 않은 작업 수와 다음 작업
6. `docs/open-questions.md`의 남은 질문 수와 가장 먼저 정해야 할 것
7. `git status`, `git log --oneline -5`, 원격과의 차이 (`git status -sb`)

## 보고 형식
- 현재 단계와 한 줄 요약
- 완료된 것 / 진행 중 / 다음 할 일 (최대 3개, 추천 순서)
- 사용자가 결정하거나 승인해야 할 것
- 커밋되지 않은 변경이 있으면 알림

---
name: spec-new
description: SSCM 기능 하나의 스펙(spec.md)을 새로 만든다. 사용자가 새 기능의 스펙 작성을 요청하거나 "/spec-new 로그인"처럼 기능 이름을 줄 때 사용한다. 구현이나 기술 설계가 아니라 요구사항(무엇을, 왜)만 다룬다.
argument-hint: <기능 이름 또는 specs/README.md의 기능 ID>
---

# 새 기능 스펙 작성

대상: $ARGUMENTS

## 순서
1. `specs/README.md`의 기능 목록에서 대상 기능을 찾는다. 없으면 다음 번호를 정하고, 목록에 추가할지 사용자에게 묻는다.
2. 폴더 `specs/NNN-영문-kebab-이름/`을 만들고 `specs/_templates/spec.md`를 복사해 `spec.md`로 둔다. frontmatter의 `feature`를 채우고 `status: draft`로 둔다.
3. 먼저 읽는다: `docs/constitution.md`, `docs/adr/0002-mvp-scope-and-stack.md`, `docs/open-questions.md`, 관련 `docs/0N-*.md`, 이미 승인된 다른 스펙.
4. 확정되지 않은 동작은 정하지 말고 사용자에게 묻는다. 질문은 한 번에 모아서, 선택지와 추천을 붙여 묻는다. `docs/open-questions.md`에 이미 있는 질문이면 그 항목을 이용한다.
5. 답을 바탕으로 시나리오 → 요구사항(EARS, R-NNN) → 수용 기준 순서로 쓴다. 권한·결재 요구사항에는 거부 케이스를 넣는다.
6. `spec-reviewer` 서브에이전트로 검토하고, `[차단]`·`[중요]` 지적을 반영한다. 반영하지 않은 지적은 이유를 적는다.
7. `specs/README.md` 기능 목록의 spec 열을 `draft`로 고친다. 해소된 질문은 `docs/open-questions.md`에서 지운다.
8. 사용자에게 보고한다: 요구사항 요약, 검토 결과, 남은 미결 사항. 승인은 사용자가 `/approve specs/NNN-.../spec.md`로 한다고 안내한다.

## 하지 않는 것
- `status`를 `approved`로 바꾸지 않는다.
- plan.md, tasks.md, 코드를 만들지 않는다.
- 클래스·테이블·라이브러리 같은 구현 세부를 요구사항에 쓰지 않는다.

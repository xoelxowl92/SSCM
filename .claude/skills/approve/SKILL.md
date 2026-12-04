---
name: approve
description: 사용자가 SSCM 설계 문서(constitution, spec.md, plan.md, tasks.md)를 승인한다. 사용자가 직접 "/approve <경로>"로 실행할 때만 쓴다.
argument-hint: <승인할 문서 경로>
disable-model-invocation: true
---

# 문서 승인

대상: $ARGUMENTS

이 스킬은 사용자가 직접 실행했다. 실행 자체가 사용자의 승인 의사다.

## 순서
1. 대상 파일이 frontmatter에 `status` 필드가 있는 승인 대상 문서인지 확인한다 (`docs/constitution.md`, `specs/NNN-*/spec.md|plan.md|tasks.md`). 아니면 멈추고 알린다.
2. 앞 단계 문서가 승인되었는지 확인한다. plan이면 spec, tasks면 spec·plan이 `approved`여야 한다. 아니면 멈추고 알린다.
3. 문서 안에 남은 미결 사항(`- [ ]`로 된 "미결 사항" 절 항목)이나 `[차단]` 수준의 알려진 문제가 있으면 목록을 보여주고, 그래도 승인할지 사용자에게 한 번 확인한다.
4. frontmatter를 고친다: `status: approved`, `approved_at: 오늘 날짜(YYYY-MM-DD)`. 본문은 고치지 않는다.
5. 상태 표를 갱신한다: 스펙이면 `specs/README.md` 기능 목록, constitution이면 `docs/README.md`와 `docs/roadmap.md`.
6. 다음 단계를 안내한다: spec → `/spec-plan`, plan → `/spec-tasks`, tasks → 구현은 프로젝트가 구현 단계일 때 `/implement`.
7. 커밋은 하지 않는다. 커밋할지 사용자에게 묻는다.

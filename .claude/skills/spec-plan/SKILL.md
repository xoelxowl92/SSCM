---
name: spec-plan
description: 승인된 SSCM 기능 스펙(spec.md)으로부터 구현 계획(plan.md)을 만든다. 사용자가 "/spec-plan 001"처럼 기능의 계획 작성을 요청할 때 사용한다.
argument-hint: <기능 ID 또는 specs/NNN-... 경로>
---

# 구현 계획 작성

대상: $ARGUMENTS

## 시작 조건
- `specs/NNN-*/spec.md`의 frontmatter `status`가 `approved`여야 한다. 아니면 멈추고 사용자에게 알린다. 승인을 대신 하지 않는다.

## 순서
1. 읽는다: 해당 spec.md, `docs/constitution.md`, `docs/02-architecture.md`, `docs/03-domain-model.md`, 관련 ADR, `.claude/rules/` 중 관련 규칙, 이미 승인된 다른 기능의 plan.md (일관성).
2. `specs/_templates/plan.md`를 복사해 `plan.md`로 두고 `status: draft`로 시작한다.
3. 요구사항마다 어떻게 구현하고 어떻게 테스트할지 정한다. 기술 선택이 여러 개면 대안과 추천을 적고, 중요한 것은 사용자에게 묻는다.
4. 원칙 점검 표의 모든 조항을 근거와 함께 채운다. 지킬 수 없는 조항이 있으면 멈추고 사용자에게 알린다.
5. 새 의존성은 이유와 함께 적는다. 버전은 실제로 확인한 최신 안정 버전을 쓴다.
6. 중요한 기술 결정은 `/new-adr`로 ADR 초안(상태: 제안)을 만든다.
7. `spec-reviewer`로 검토하고 `[차단]`·`[중요]` 지적을 반영한다.
8. `specs/README.md`의 plan 열을 `draft`로 고친다.
9. 보고: 핵심 설계 결정, 새 의존성, 검토 결과, 사용자가 정해야 할 것. 승인은 `/approve`로 한다고 안내한다.

## 하지 않는 것
- tasks.md나 코드를 만들지 않는다.
- 스펙에 없는 기능을 계획에 넣지 않는다. 필요하면 스펙 변경을 제안한다.

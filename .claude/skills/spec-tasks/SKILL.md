---
name: spec-tasks
description: 승인된 SSCM 구현 계획(plan.md)을 테스트 우선 순서의 작업 목록(tasks.md)으로 나눈다. 사용자가 "/spec-tasks 001"처럼 작업 분해를 요청할 때 사용한다.
argument-hint: <기능 ID 또는 specs/NNN-... 경로>
---

# 작업 목록 작성

대상: $ARGUMENTS

## 시작 조건
- 같은 폴더의 `spec.md`와 `plan.md`가 모두 `status: approved`여야 한다. 아니면 멈추고 알린다.

## 순서
1. 읽는다: spec.md, plan.md, `specs/_templates/tasks.md`의 작성 규칙.
2. `tasks.md`를 만들고 `status: draft`로 시작한다.
3. 작업을 나눈다.
   - 한 세션에서 구현·테스트까지 끝낼 수 있는 크기
   - 순서: 준비 → 테스트 작성(실패 확인) → 구현 → 문서 갱신
   - 작업마다 요구사항 ID, 경계(고칠 수 있는 파일·패키지), 의존, 검증 가능한 완료 조건
   - 경계가 겹치지 않고 의존이 없는 작업에만 `[P]`
4. 요구사항 추적표를 채운다. 모든 R-NNN이 작업에 연결되어야 한다. 빠진 요구사항이 있으면 작업을 추가한다.
5. plan.md §9의 문서 갱신을 마지막 단계 작업으로 넣는다.
6. `spec-reviewer`로 검토하고 반영한다.
7. `specs/README.md`의 tasks 열을 `draft`로 고친다.
8. 보고: 작업 수, 단계별 개요, 병렬 가능한 작업, 검토 결과. 승인은 `/approve`로 한다고 안내한다.

## 하지 않는 것
- 코드를 만들지 않는다.
- plan.md에 없는 기술 선택을 작업에서 새로 하지 않는다.

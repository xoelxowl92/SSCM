# 기능별 스펙 (Specs)

기능 하나 = 폴더 하나. 기능은 세 단계 문서를 거쳐 구현되고, **단계마다 사용자 승인**을 받는다.

```
specs/
├── _templates/            spec.md, plan.md, tasks.md 템플릿
└── NNN-feature-name/
    ├── spec.md            무엇을, 왜 — 요구사항(EARS 형식)과 수용 기준
    ├── plan.md            어떻게 — 기술 설계, 데이터, API, 테스트 전략, 원칙 점검
    └── tasks.md           작업 순서 — 테스트 우선, 요구사항 추적
```

시스템 전체에 걸친 설계(아키텍처, 도메인 모델, 결재 흐름)는 `docs/`에 두고, 각 스펙은 그 문서를 참조한다.

## 흐름과 승인 게이트

| 단계 | 스킬 | 시작 조건 | 끝 |
|---|---|---|---|
| 1. 스펙 | `/spec-new <기능>` | 없음 | 사용자가 `/approve`로 spec.md 승인 |
| 2. 계획 | `/spec-plan <NNN>` | spec.md `approved` | 사용자가 plan.md 승인 |
| 3. 작업 | `/spec-tasks <NNN>` | plan.md `approved` | 사용자가 tasks.md 승인 |
| 4. 구현 | `/implement <NNN>` | tasks.md `approved` + 프로젝트가 구현 단계 | 모든 작업 완료 |

- 각 단계 문서를 쓴 뒤 `spec-reviewer` 서브에이전트로 검토하고, 지적 사항을 반영한 다음 사용자 승인을 요청한다.
- 승인은 사용자만 한다. Claude는 문서의 `status`를 `approved`로 바꾸지 않는다. `/approve` 스킬은 사용자만 실행할 수 있다.
- 승인된 문서를 고쳐야 하면 `status`를 `draft`로 되돌리고 다시 승인받는다. 다음 단계 문서도 영향이 있으면 함께 되돌린다.

## 문서 상태 (frontmatter)

모든 스펙 문서 맨 위에 다음 frontmatter를 둔다. 훅과 스킬이 이 값을 읽는다.

```yaml
---
feature: 001-auth
document: spec        # spec | plan | tasks
status: draft         # draft | approved
approved_at:          # 승인 시 YYYY-MM-DD (approve 스킬이 기록)
---
```

`tasks.md`는 승인 후 작업별 체크박스로 진행 상황을 기록한다.

## 기능 목록

MVP 기능을 스펙 단위로 나눈 안이다. **제안** 상태이며, 첫 스펙을 만들 때 확정한다.

| ID | 기능 | spec | plan | tasks |
|---|---|---|---|---|
| 001 | 로그인·인증 | - | - | - |
| 002 | 사용자·권한 관리 | - | - | - |
| 003 | 저장소 생성·조회 | - | - | - |
| 004 | Git clone/push | - | - | - |
| 005 | 결재 | - | - | - |
| 006 | 웹 커밋 (개발서버 파일 선택) | - | - | - |

`-` 없음, `draft` 작성 중, `approved` 승인됨

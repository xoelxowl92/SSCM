# SSCM 설계 문서

## 기준 문서

| 문서 | 내용 | 상태 |
|---|---|---|
| [constitution.md](constitution.md) | 프로젝트 원칙 | 승인 (2026-12-15) |
| [roadmap.md](roadmap.md) | 전체 진행 상황 | 진행 중 |
| [open-questions.md](open-questions.md) | 미결 사항 | 진행 중 |
| [adr/](adr/) | 결정 기록 | 진행 중 |
| [github-actions.md](github-actions.md) | Claude 자동 리뷰, @claude 설정 | 완료 |

## 시스템 전체 설계

기능에 걸쳐 공통인 설계다. 기능별 상세는 [specs/](../specs/README.md)에 있다.

| 문서 | 내용 | 상태 |
|---|---|---|
| [01-requirements.md](01-requirements.md) | 요구사항, MVP 범위 | 초안 |
| [02-architecture.md](02-architecture.md) | 시스템 구성, 파일 흐름(개발서버 ⇄ SSCM → 운영서버) | 초안 |
| [03-domain-model.md](03-domain-model.md) | 권한 모델, 데이터 모델(ERD) | 초안 |
| [04-approval-workflow.md](04-approval-workflow.md) | 결재 흐름, 상태 전이 | 초안 |
| [05-api.md](05-api.md) | API 공통 규약, 엔드포인트 목록 | 미작성 |
| [06-ui.md](06-ui.md) | 화면 목록, 화면 흐름 | 미작성 |
| [07-conventions.md](07-conventions.md) | 코딩 규칙 목차, 빌드·테스트 명령 | 초안 |

상태: `미작성` → `초안` → `검토 중` → `승인`

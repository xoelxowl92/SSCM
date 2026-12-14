# 로드맵

프로젝트 전체 진행 상황. 기능별 세부 작업은 각 `specs/NNN-*/tasks.md`에 있다.

## 현재 단계: 설계

## 0단계: 워크스페이스 세팅

| ID | 작업 | 상태 |
|---|---|---|
| S-01 | Claude 프로젝트 기본 구조 (CLAUDE.md, docs/, ADR) | 완료 |
| S-02 | 줄바꿈·인코딩 고정, 권한 설정 | 완료 |
| S-03 | 프로젝트 원칙, 기능별 스펙 체계, 규칙 분리, 서브에이전트, 워크플로 스킬, GitHub 템플릿 | 완료 |
| S-04 | 훅: 설계 단계 코드 차단(D1), 위험 명령 확인(D3), 세션 시작 상태 주입(D4). main 보호(D2)는 main 단일 브랜치 운영으로 제외 | 완료 |
| S-05 | Claude 자동 리뷰(push 단위)와 @claude 호출 (GitHub Actions, `docs/github-actions.md`) | 완료 — Secret 등록 대기 |

## 1단계: 설계

| 작업 | 상태 |
|---|---|
| 프로젝트 원칙(`docs/constitution.md`) 승인 | 완료 (2026-12-15) |
| 코딩·Git 규칙(`.claude/rules/`) 확정 | 대기 |
| 미결 사항(`docs/open-questions.md`) 해소 | 진행 중 |
| 시스템 설계 문서 02~06 작성 | 진행 중 (02~04 초안, 05·06 미작성) |
| 기능 스펙 001~006: spec → plan → tasks 승인 (`specs/README.md`) | 대기 |

## 2단계: 구현 착수 준비 (구현 시작 시점)

| ID | 작업 | 상태 |
|---|---|---|
| P-01 | Backend/Frontend 프로젝트 생성, 빌드·테스트 명령을 `CLAUDE.md`에 기록 | 대기 |
| P-02 | 구현 단계 훅: 작업 종료 시 테스트 확인, 자동 포맷 | 대기 |
| P-03 | GitHub Actions CI (빌드·테스트) | 대기 |
| P-04 | 프로젝트 단계를 "구현"으로 전환 (`.claude/phase` → implementation, CLAUDE.md 현재 단계) | 대기 |

## 운영 시작 조건

| 작업 | 상태 |
|---|---|
| 정식 인증서를 받아 HTTPS로 전환, HTTP 허용 설정 끄기 (ADR-0013) | 대기 |
| SSCM 서버 → 개발서버 SSH(SFTP) 방화벽 개방 (ADR-0013) | 대기 |

## 3단계: 기능 구현

`specs/README.md`의 기능 목록 순서대로 `/implement` 진행.

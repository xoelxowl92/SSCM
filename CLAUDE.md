# SSCM — Scomp Source Control Management

GitLab과 유사한 사내 Git 소스 관리 시스템. 저장소 호스팅(clone/push), 사용자·권한, **결재(승인) 기반 변경 통제**가 핵심이다.

## 현재 단계: 설계 (Design)

- **설계 문서가 사용자 승인을 받기 전에는 애플리케이션 코드(`backend/`, `frontend/`)를 작성하지 않는다.** 구현 착수는 사용자의 명시적 지시가 있을 때만 한다.
- 단계는 `.claude/phase`(`design` | `implementation`)에 기록되고, 설계 단계에서는 훅이 코드 수정을 막는다. 이 파일은 사용자가 구현 착수를 지시했을 때만 바꾼다.
- 설계 단계에서 하는 일: `docs/`·`specs/` 문서 작성, ADR 기록, 미결 사항 정리.
- 확정되지 않은 사항은 임의로 정하지 말고 사용자에게 묻는다. Claude의 제안은 "제안"으로 표시한다.
- 진행 상황은 `/progress`로 확인한다.

## 확정된 결정

| 항목 | 결정 |
|---|---|
| 목표 | 동작하는 MVP / 프로토타입 |
| 기술 스택 | Backend: Java 21 + Spring Boot, Frontend: React, DB: PostgreSQL (로컬 개발·테스트도 설치형), 스키마 관리: Flyway |
| 로그인 | 자체 계정 (추후 LDAP/SSO로 교체 가능하게). 계정은 시스템 관리자가 생성, 자가 가입 없음. Git도 같은 아이디·비밀번호 (확인 부분은 그룹웨어 연동으로 교체 가능하게) |
| MVP 기능 | 로그인, 사용자/권한, 저장소 + clone/push, 결재 |
| 결재 대상 | 보호 브랜치 반영, 저장소 접근권한 신청, 저장소 생성 |
| 결재선 | 단일 결재자. 요청자가 자격 있는 후보 중 1명 지정, 본인 결재 금지 |
| 역할 | 시스템: 시스템 관리자, 일반 사용자. 저장소(하나씩): 조회자, 개발자, 결재자(push 불가, 승인만), 책임자(개발자+결재자) |
| 결재자 자격 | 저장소 생성: 시스템 관리자. 접근권한·보호 브랜치 반영: 그 저장소의 결재자·책임자 또는 시스템 관리자 (책임자 역할 신청은 책임자·시스템 관리자만) |
| 멤버 관리 | 추가·승격은 모두 신청→결재 (책임자도 직접 불가). 축소·제거만 책임자가 바로 |
| 결재 흐름 | 보호 브랜치는 승인 시 서버가 상신 당시 커밋을 머지(충돌 시 재상신). 상태 대기→승인/반려/회수/종결(자동·시스템 관리자), 재상신은 이전 문서를 연결한 새 문서. 기한 만료 없음. 알림은 화면 안 결재함만 |
| 관리자 직접 처리 | 결재 세 유형 모두 가능 (전용 경로, 사유·기록 필수). 보호 브랜치 직접 push도 가능 (자동 기록, `git push -o reason=` 사유 필수, force push는 설정값·기본 차단) |
| 시스템 관리자 저장소 권한 | 역할 없이 모든 저장소 clone·push |
| 데이터 구조 | 결재 공통 테이블 + 유형별 상세 테이블. 관리자 직접 처리도 같은 테이블·같은 번호(APR-n). 바꿀 수 없는 기록은 앱 코드에서 막음. 저장소는 삭제 없이 사용 여부로 보관(시스템 관리자) |
| 저장소 접속 | Git은 HTTPS만, 그룹 구조 없음. 권한 없는 사용자는 이름·설명만 보고 신청 가능 |
| Fork | 고려하지 않음 (범위 밖). 사용자는 권한 있는 저장소에만 접근 |
| 보호 브랜치 | 기본 브랜치 자동 보호(생성 승인 때 서버가 README 초기 커밋 생성). 추가는 책임자, 해제는 시스템 관리자만(사유·기록), 해제 중 push는 별도 기록 |
| 개발 방식 | 기능별 스펙 주도 개발 (spec → plan → tasks → 구현, 단계별 사용자 승인) |
| 브랜치 | `main` 하나만 사용 (1인 프로젝트) |
| 이름 | SSCM = Scomp Source Control Management. 회사명 사용 금지, 패키지 `com.scomp.sscm` |

근거와 이력은 `docs/adr/`. 새 결정이 생기면 이 표와 ADR을 함께 갱신한다.

## 지켜야 할 원칙

`docs/constitution.md`가 모든 작업의 기준이다 (현재 초안). 요약: 결재 우회 경로 금지(관리자 직접 처리는 예외, 사유·기록 필수), 보안 기본값(기본 거부·서버 측 권한 검사), 스펙 우선, TDD(RED→GREEN→REFACTOR, 예외 없음), 요구사항 추적성, 단순함, 문서와 코드의 일치.

## 프로젝트 구조

```
CLAUDE.md                 이 파일 (항상 로드, 짧게 유지)
docs/
├── constitution.md       프로젝트 원칙
├── roadmap.md            전체 진행 상황
├── 01~06-*.md            시스템 전체 설계 (요구사항, 아키텍처, 도메인, 결재 흐름, API, 화면)
├── 07-conventions.md     코딩 규칙 목차, 빌드·테스트 명령
├── open-questions.md     미결 사항
└── adr/                  결정 기록
specs/
├── README.md             스펙 흐름, 승인 게이트, 기능 목록
├── _templates/           spec.md, plan.md, tasks.md 템플릿
└── NNN-feature/          기능별 spec.md → plan.md → tasks.md
.claude/
├── rules/                경로별 규칙 (해당 파일을 다룰 때 자동 로드)
├── agents/               spec-reviewer, code-reviewer, security-reviewer, test-writer
├── skills/               워크플로 스킬 (아래 표)
├── hooks/                훅 스크립트 (Node): 설계 단계 코드 차단, 위험 명령 확인, 세션 시작 상태 주입
├── phase                 현재 단계 (design | implementation)
└── settings.json         권한, 훅 연결 (팀 공용)
.github/                  이슈·PR 템플릿, Claude 리뷰·@claude 워크플로 (docs/github-actions.md)
backend/, frontend/       구현 단계에서 생성
```

## 워크플로

| 단계 | 스킬 | 비고 |
|---|---|---|
| 기능 스펙 | `/spec-new <기능>` | 요구사항(EARS), spec-reviewer 검토 |
| 구현 계획 | `/spec-plan <NNN>` | spec 승인 후. 원칙 점검 포함 |
| 작업 분해 | `/spec-tasks <NNN>` | plan 승인 후. 테스트 우선 순서 |
| 승인 | `/approve <문서>` | **사용자만 실행**. Claude는 status를 approved로 바꾸지 않는다 |
| 구현 | `/implement <NNN>` | tasks 승인 + 구현 단계일 때. 작업 하나씩 |
| 검토 | `/review-changes` | 서브에이전트 병렬 검토 |
| 결정 기록 | `/new-adr` | |
| 현황 | `/progress` | |

## 완료 기준 (Definition of Done)

작업을 "완료"라고 보고하기 전에 모두 확인한다. 하나라도 못 지켰으면 완료라고 하지 말고 무엇이 남았는지 보고한다.

1. tasks.md 작업의 완료 조건을 모두 충족했다.
2. 빌드와 전체 테스트가 통과한다 (명령은 `docs/07-conventions.md`). 실패를 건너뛰거나 테스트를 지워서 통과시키지 않는다.
3. 새 동작에는 테스트가 있다. 권한·결재 규칙은 허용과 거부 케이스를 모두 테스트한다.
4. 작업 경계 밖의 파일을 고치지 않았다. 필요했다면 사유를 보고한다.
5. 설계가 바뀌었으면 관련 `docs/`·`specs/` 문서와 ADR을 같은 변경에서 고쳤다.
6. tasks.md 체크박스와 구현 메모, 상태 표를 갱신했다.
7. 민감정보가 코드·문서·로그에 들어가지 않았다.

## 규칙

- 대화와 문서는 한국어, 코드 식별자·커밋 메시지는 영어.
- git 커밋·push는 사용자가 요청할 때만 한다. 상세는 `.claude/rules/git-workflow.md`.
- 비밀번호, 토큰, 사내 서버 주소 등 민감정보를 하드코딩하지 않는다.

## 개발 환경 (확인됨)

- Windows 10, PowerShell / Git Bash
- JDK 21, Maven 3.9, Node 22, npm 10, Git 2.47, Python 3.10
- Docker, Gradle, GitHub CLI(`gh`) 없음
- 원격 저장소: https://github.com/xoelxowl92/SSCM (public)

## 빌드·테스트 명령

구현 착수 시 확정해 여기에 적는다 (로드맵 P-01).

# SSCM — Scomp Source Control Management

GitLab과 유사한 사내 Git 소스 관리 시스템. 저장소 호스팅(clone/push), 사용자·권한, **결재(승인) 기반 변경 통제**가 핵심이다.

## 현재 단계: 설계 (Design)

- **설계 문서가 사용자 승인을 받기 전에는 애플리케이션 코드를 작성하지 않는다.** 구현 착수는 사용자의 명시적 지시가 있을 때만 한다.
- 설계 단계에서 하는 일: `docs/` 문서 작성·수정, 결정 사항 ADR 기록, 미결 사항 정리.
- 범위나 동작이 확정되지 않은 사항은 임의로 정하지 말고 사용자에게 묻는다. 제안은 "제안"으로 표시한다.

## 확정된 결정

| 항목 | 결정 |
|---|---|
| 목표 | 동작하는 MVP / 프로토타입 |
| 기술 스택 | Backend: Java 21 + Spring Boot, Frontend: React |
| 로그인 | 자체 계정 (추후 LDAP/SSO로 교체 가능하게) |
| MVP 기능 | 로그인, 사용자/권한, 저장소 + clone/push, 결재 |
| 결재 대상 | 보호 브랜치 반영, 저장소 접근권한 신청, 저장소 생성 |
| 결재선 | 단일 결재자 |

세부 근거와 변경 이력은 `docs/adr/`에 있다. 새 결정이 생기면 이 표와 ADR을 함께 갱신한다.

## 문서 구조

```
docs/
├── README.md                 문서 목차와 상태
├── 01-requirements.md        요구사항 (기능/비기능, MVP 범위)
├── 02-architecture.md        시스템 구성, 기술 선택
├── 03-domain-model.md        엔티티, 권한 모델
├── 04-approval-workflow.md   결재 유형별 흐름, 상태 전이
├── 05-api.md                 REST API / Git HTTP 엔드포인트
├── 06-ui.md                  화면 목록, 화면 흐름
├── open-questions.md         미결 사항
└── adr/                      Architecture Decision Records
```

## 작업 방식

1. 설계: 관련 `docs/` 문서를 먼저 갱신하고 사용자 검토를 받는다.
2. 결정: 중요한 기술·정책 결정은 `/new-adr` 스킬로 ADR을 남긴다.
3. 구현 (설계 승인 후): 문서에 정의된 범위만 구현하고, 테스트를 함께 작성한다.
4. 동기화: 구현 중 설계가 바뀌면 코드와 같은 변경에서 문서를 고친다.

## 규칙

- 사용자와의 대화와 문서는 한국어로 작성한다. 코드 식별자·커밋 메시지는 영어.
- 제품명은 SSCM(Scomp Source Control Management)이다. 문서·코드·패키지명(예: `com.scomp.sscm`)에 특정 회사명을 쓰지 않는다.
- git 커밋·push는 사용자가 요청할 때만 한다.
- 비밀번호, 토큰, 사내 서버 주소 등 민감정보를 문서나 코드에 하드코딩하지 않는다.

## 개발 환경 (확인됨)

- Windows 10, PowerShell / Git Bash
- JDK 21, Maven 3.9, Node 22, npm 10, Git 2.47
- Docker 없음, Gradle 없음

## 디렉터리 (예정, 구현 단계에서 생성)

```
backend/    Spring Boot 애플리케이션
frontend/   React 애플리케이션
```

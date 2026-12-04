# 03. 도메인 모델

상태: 초안

## 1. 권한 모델

사용자가 정한 역할 체계다 (2026-12-04, [ADR-0006](adr/0006-role-model.md)). "(제안)" 표시는 Claude가 채운 세부다.

### 1.1 시스템 역할 (사이트 전체)
| 역할 | 할 수 있는 일 |
|---|---|
| 시스템 관리자 | 저장소 생성 결재, 모든 저장소의 결재자 자격, 관리자 직접 처리(결재 세 유형), 보호 브랜치 해제. 저장소 역할 없이 모든 저장소에 clone·push 가능, 보호 브랜치 직접 push 가능(자동 기록). 사용자 계정 생성 (자가 가입 없음) |
| 일반 사용자 | 로그인, 접근권한 신청. 저장소 생성 신청 (제안) |

### 1.2 저장소 역할 (저장소마다 하나)
한 사용자는 저장소마다 역할을 하나만 가진다. 역할이 없으면 목록에서 이름·설명만 보고 접근권한을 신청할 수 있고, 내용에는 접근할 수 없다 (제2조 기본 거부, ADR-0009).

| 역할 | 할 수 있는 일 |
|---|---|
| 조회자 | clone·fetch, 웹 조회 |
| 개발자 | 조회자 + push(보호 브랜치 제외), 보호 브랜치 반영 상신 |
| 결재자 | 조회자 + 그 저장소의 결재(보호 브랜치 반영 승인, 접근권한 신청 승인). **push 불가** |
| 책임자 | 개발자 + 결재자 + 보호 브랜치 추가, 멤버 권한 축소·제거 |

결재자는 승인할 코드를 확인해야 하므로 조회자 권한을 포함한다. 코드를 쓰는 사람(개발자)과 승인만 하는 사람(결재자)을 나눠 직무를 분리할 수 있다.

### 1.3 권한 매트릭스
○ 가능, — 불가. 결재 승인에는 공통으로 "본인 요청 제외"가 붙는다.

| 행위 | 조회자 | 개발자 | 결재자 | 책임자 | 시스템 관리자 |
|---|---|---|---|---|---|
| 목록에서 이름·설명 보기, 접근권한 신청 (역할 없는 일반 사용자도 가능, 보관된 저장소 제외) | ○ | ○ | ○ | ○ | ○ |
| clone·fetch, 웹 조회 | ○ | ○ | ○ | ○ | ○ (역할 없이) |
| push (보호 브랜치 제외, `dev`·다른 브랜치 force push 포함) | — | ○ | — | ○ | ○ (역할 없이) |
| 태그 push | — | — | — | — | — (MVP에서 거부) |
| 보호 브랜치에 직접 push | — | — | — | — | ○ (관리자 직접 처리로 자동 기록) |
| 보호 브랜치 반영 상신 (`dev`→`prd`, 웹에서도) | — | ○ | — | ○ | ○ (제안) |
| 개발서버 변경 파일 보기·웹 커밋 (`dev`만) | — | ○ | — | ○ | ○ (제안) |
| 개발서버 반영 수동 재시도 | — | ○ (제안) | — | ○ (제안) | ○ (제안) |
| "개발서버 적용" (`dev`에서 지운 파일을 개발서버에서 지움, ADR-0011 결정 12) | — | ○ (제안) | — | ○ (제안) | ○ (제안) |
| 개발서버 등록, 허용 디렉터리 지정 | — | — | — | — | ○ |
| 저장소에 개발서버·디렉터리 연결 (허용 디렉터리 안, 다른 저장소와 겹치지 않게) | — | — | — | ○ | ○ |
| 보호 브랜치 반영 승인 | — | — | ○ | ○ | ○ |
| 접근권한 신청 승인 (책임자 역할 신청은 책임자·시스템 관리자만) | — | — | ○ | ○ | ○ |
| 저장소 생성 승인 | — | — | — | — | ○ |
| 멤버 직접 추가·승격 | — | — | — | — | 관리자 직접 처리로만 |
| 멤버 권한 축소·제거 | — | — | — | ○ | ○ (제안) |
| 보호 브랜치 추가 | — | — | — | ○ | ○ (제안) |
| 보호 브랜치 해제 | — | — | — | — | ○ (사유·기록) |

- 웹 커밋은 push와 같은 권한이다. 결재자는 push를 못 하므로 웹 커밋도 못 한다 (ADR-0006에서 도출).
- 멤버 추가·승격은 결재를 거친 접근권한 신청으로만 한다. 책임자도 직접 추가할 수 없다 (constitution 제1조).

## 2. 데이터 모델 (DB)

DB는 PostgreSQL이다 ([ADR-0007](adr/0007-database.md)).

- **확정**: 테이블 구성 방향 (결재 공통 테이블 + 유형별 상세 테이블, 관리자 직접 처리는 결재 문서와 같은 테이블)
- **제안**: 컬럼 이름·타입·제약 등 아래 세부 전부. ERD 검토 후 확정한다
- 로그인 방식(Git용 토큰 등)이 정해지면 테이블이 추가된다

### 2.1 공통 규칙
- 스키마 변경은 Flyway로 관리한다 (확정, ADR-0007). 번호 붙은 SQL 파일(`V1__create_users.sql` 등)을 순서대로 실행하고, 이미 실행된 파일은 고치지 않는다. JPA 자동 테이블 생성은 쓰지 않는다 (제안).
- 데이터는 지우지 않고 사용 여부(`active`)로 처리하는 것을 기본으로 한다 (제안, 저장소 보관 결정에서 확장).

아래는 제안이다.
- 테이블·컬럼 이름은 영어 `snake_case`, 테이블은 복수형.
- 기본 키는 `id bigint generated always as identity`.
- 시각은 `timestamptz`(UTC 저장), 컬럼 이름은 `*_at`.
- 코드값(역할, 상태 등)은 `varchar` + `CHECK` 제약. PostgreSQL `enum` 타입은 값 추가·변경이 번거로워 쓰지 않는다.
- 이름(로그인 ID, 저장소 이름)은 대소문자를 구분하지 않고 유일하다: `lower(...)`에 유일 인덱스.
- Git 커밋 ID는 `char(40)` (SHA-1).

### 2.2 ERD (제안)

```mermaid
erDiagram
    users ||--o{ repository_members : "멤버"
    repositories ||--o{ repository_members : "멤버"
    repositories ||--o{ protected_branches : "보호"
    users ||--o{ approval_requests : "요청자"
    users |o--o{ approval_requests : "결재자"
    approval_requests |o--o| approval_requests : "이전 문서"
    repositories |o--o{ approval_requests : "대상 저장소"
    approval_requests ||--o| approval_repo_creations : "상세"
    approval_requests ||--o| approval_access_requests : "상세"
    approval_requests ||--o| approval_protected_merges : "상세"
    approval_requests ||--o{ approval_status_history : "상태 이력"
    repositories ||--o{ protection_releases : "보호 해제"
    protection_releases ||--o{ unprotected_pushes : "해제 중 push"
    system_settings ||--o{ setting_changes : "변경 기록"
```

### 2.3 테이블 (제안)

#### 계정

**users** — 사용자 계정
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| id | bigint | PK |
| login_id | varchar(50) | 유일 (대소문자 무시) |
| name | varchar(100) | 표시 이름 |
| password_hash | varchar(100) | 단방향 해시 (제2조) |
| system_role | varchar(20) | `SYSTEM_ADMIN` \| `USER` |
| active | boolean | 비활성화되면 로그인 불가, 대기 문서 자동 종결 |
| failed_login_count | integer | 연속 실패 횟수. 성공하면 0. Git 인증 실패도 센다 (제안) |
| locked_at | timestamptz | 5회 연속 실패로 잠긴 시각. 시스템 관리자가 풀면 null |
| must_change_password | boolean | 시스템 관리자가 만든 임시 비밀번호면 `true`. 첫 로그인 때 변경 강제 |
| created_by | bigint | FK → users. 계정을 만든 시스템 관리자. 첫 관리자는 null |
| created_at, updated_at | timestamptz | |

#### 저장소

**repositories** — 저장소
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| id | bigint | PK |
| name | varchar(100) | 유일 (대소문자 무시) |
| description | text | |
| created_by_request_id | bigint | FK → approval_requests. 생성 근거(결재 또는 관리자 직접 처리) |
| active | boolean | 사용 여부. `false`면 보관된 저장소 (확정: 삭제 대신 사용 여부로 처리) |
| archived_by | bigint | FK → users. 보관한 시스템 관리자 (제안) |
| archive_reason | text | 보관 사유, 보관할 때 필수 (제안) |
| archived_at | timestamptz | (제안) |
| created_at | timestamptz | |

브랜치 이름은 모든 저장소에서 `prd`(운영)·`dev`(작업)로 고정이라 저장소 테이블에 브랜치 칸을 두지 않는다 (ADR-0010).

저장소는 지우지 않는다. 시스템 관리자가 보관(`active = false`)하면 (확정, ADR-0007):
- 저장소 목록·검색에서 빠지고, clone·push·상신을 거부한다 (제안)
- 그 저장소의 대기 결재 문서는 자동 종결한다 (`04-approval-workflow.md` 4.1)
- 데이터와 결재 기록은 그대로 남는다. 이름은 재사용할 수 없다 (제안)
- 시스템 관리자가 다시 사용으로 되돌릴 수 있다 (제안)

**repository_members** — 저장소 역할 (사용자당 저장소마다 하나)
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| repository_id | bigint | PK, FK → repositories |
| user_id | bigint | PK, FK → users |
| role | varchar(20) | `VIEWER`(조회자) \| `DEVELOPER`(개발자) \| `APPROVER`(결재자) \| `MAINTAINER`(책임자) |
| granted_by_request_id | bigint | FK → approval_requests. 부여·승격 근거 |
| created_at, updated_at | timestamptz | |

**protected_branches** — 현재 보호 중인 브랜치
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| id | bigint | PK |
| repository_id | bigint | FK → repositories |
| branch_name | varchar(255) | (repository_id, branch_name) 유일 |
| protected_by | bigint | FK → users. 저장소 생성 때 자동 보호면 null (시스템) |
| protected_at | timestamptz | |

보호를 해제하면 이 행을 지우고 protection_releases에 기록한다. 다시 보호하면 새 행을 만든다.

#### 개발서버 (ADR-0011)

**dev_servers** — 개발서버 접속 정보
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| id | bigint | PK |
| name | varchar(100) | 표시 이름, 유일 |
| host | varchar(255) | |
| port | integer | 기본 22 |
| username | varchar(100) | SFTP 계정 |
| private_key_encrypted | text | SSCM이 만든 SSH 개인키. 암호화해 저장, 암호화 키는 환경변수 |
| public_key | text | 개발서버 `authorized_keys`에 등록할 공개키 |
| host_key_fingerprint | varchar(200) | 처음 접속 때 등록, 이후 다르면 거부 |
| active | boolean | |
| created_by | bigint | FK → users. 등록한 시스템 관리자 |
| created_at, updated_at | timestamptz | |

**dev_server_roots** — 개발서버마다 저장소에 쓸 수 있는 허용 디렉터리 (ADR-0011 결정 7)
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| id | bigint | PK |
| dev_server_id | bigint | FK → dev_servers |
| path | varchar(500) | 정규화한 절대경로. (dev_server_id, path) 유일 |
| created_by | bigint | FK → users. 시스템 관리자 |
| created_at | timestamptz | |

repositories에 추가: `dev_server_id`(FK → dev_servers), `dev_server_path`(그 개발서버의 디렉터리), `last_synced_commit`(개발서버에 마지막으로 내려준 `dev` 커밋, `char(40)`), `dev_sync_status`, `dev_sync_error`(마지막 실패 원인), `dev_sync_attempted_at`, `last_cleanup_commit`(마지막으로 "개발서버 적용"을 누른 때 또는 처음 연결한 때의 `dev` 커밋, 삭제 대상 계산용, 제안). 반영 상태 칸은 바꿀 수 있는 현재 상태다 (제안).

`dev_sync_status` 값 (제안)
| 값 | 뜻 | push | 웹 커밋 |
|---|---|---|---|
| `NOT_CONNECTED` | 개발서버를 연결하지 않음 (생성 직후 등) | 받고 개발서버 반영은 건너뜀 | 불가 |
| `SYNCED` | 개발서버가 `dev` 최신과 같음 | 받고 개발서버에 반영 | 가능 |
| `PENDING` | 반영 대기 (실패 후 자동 재시도 중) | 받음 | 불가 |

ADR-0011 결정 9의 "반영 대기"가 `PENDING`이다. 자동 재시도 간격·한도는 plan.md에서 정한다. 보관된 저장소, 비활성 개발서버에는 반영하지 않는다.

추가 기록 테이블 (제안)
- **branch_updates**: 브랜치가 바뀐 모든 경우(Git push, 웹 커밋, 결재 머지, 관리자 직접 처리)의 저장소·브랜치·이전/이후 커밋·force push 여부·한 사람(ID)·경로. PC push 커밋의 작성자가 로그인 ID와 달라도 "누가 넣었는지"를 남긴다 (ADR-0010 결과). 추가만 한다.
- **dev_server_cleanups**: "개발서버 적용"으로 지운 파일 기록 (누가, 언제, 저장소, 기준 커밋, 지운 경로 목록). 추가만 한다.
- **dev_server_link_changes**: 저장소의 개발서버·디렉터리 연결 변경 기록 (누가, 언제, 이전/이후). 추가만 한다. 기록하는 것은 확정(ADR-0011 결정 7), 테이블 모양은 제안.

연결 검사 (확정, ADR-0011 결정 7): 저장소에 연결하는 `dev_server_path`는 그 개발서버의 허용 디렉터리 안이어야 하고, 같은 개발서버에 연결된 다른 저장소의 경로와 같거나 서로 포함하면 안 된다. 보관된 저장소의 경로도 겹침 검사에 넣는다 (제안).

#### 결재

**approval_requests** — 결재 문서와 관리자 직접 처리 (공통)
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| id | bigint | PK. 화면 번호는 `APR-{id}` |
| type | varchar(30) | `REPO_CREATION` \| `ACCESS_REQUEST` \| `PROTECTED_MERGE` |
| method | varchar(20) | `APPROVAL`(결재) \| `ADMIN_DIRECT`(관리자 직접 처리) |
| status | varchar(20) | `PENDING` \| `APPROVED` \| `REJECTED` \| `WITHDRAWN` \| `FAILED`(반영 실패) \| `CLOSED`(종결). 관리자 직접 처리는 바로 `APPROVED` 또는 `FAILED` |
| requester_id | bigint | FK → users. 관리자 직접 처리면 처리한 시스템 관리자 |
| approver_id | bigint | FK → users. `APPROVAL`이면 필수, `ADMIN_DIRECT`면 null. `CHECK (approver_id <> requester_id)` |
| repository_id | bigint | FK → repositories. 저장소 생성은 승인 후 만들어진 저장소 |
| reason | text | 요청 사유. `ADMIN_DIRECT`면 필수 (`CHECK`) |
| decision_comment | text | 반려 사유 |
| result_message | text | 반영 실패 원인, 종결 이유 |
| previous_request_id | bigint | FK → approval_requests. 재상신 원본 |
| created_at | timestamptz | 상신 시각 |
| decided_at | timestamptz | 승인·반려·회수·종결 시각 |
| version | integer | 동시 처리 방지 (낙관적 잠금) |

**approval_repo_creations** — 저장소 생성 상세
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| request_id | bigint | PK, FK → approval_requests |
| repo_name | varchar(100) | 만들 저장소 이름 |
| description | text | README 초기 커밋 내용에도 쓴다 |

**approval_access_requests** — 접근권한 신청 상세
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| request_id | bigint | PK, FK → approval_requests |
| target_user_id | bigint | FK → users. 결재면 요청자 본인, 관리자 직접 처리면 권한을 받을 사용자 |
| requested_role | varchar(20) | 저장소 역할 4개 중 하나 |

**approval_protected_merges** — 보호 브랜치 반영 상세 (관리자 직접 push 포함)
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| request_id | bigint | PK, FK → approval_requests |
| target_branch | varchar(255) | 대상 보호 브랜치 |
| source_branch | varchar(255) | 원본 브랜치. 관리자 직접 push면 null |
| source_commit | char(40) | 상신 때 고정한 커밋. 관리자 직접 push면 null |
| before_commit | char(40) | 반영 직전 대상 브랜치 커밋 |
| after_commit | char(40) | 반영 결과 커밋 (머지 커밋 또는 push된 커밋) |
| forced | boolean | 관리자 force push 여부 |

**approval_status_history** — 상태 변경 이력
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| id | bigint | PK |
| request_id | bigint | FK → approval_requests |
| from_status | varchar(20) | 상신이면 null |
| to_status | varchar(20) | |
| actor_id | bigint | FK → users. 자동 종결이면 null (시스템) |
| comment | text | |
| created_at | timestamptz | |

#### 보호 해제·설정 기록

**protection_releases** — 보호 해제 기록
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| id | bigint | PK |
| repository_id | bigint | FK → repositories |
| branch_name | varchar(255) | |
| released_by | bigint | FK → users (시스템 관리자) |
| reason | text | 필수 |
| released_at | timestamptz | |

**unprotected_pushes** — 보호 해제 중 그 브랜치에 들어간 push
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| id | bigint | PK |
| release_id | bigint | FK → protection_releases. 그 브랜치의 가장 최근 해제 |
| pusher_id | bigint | FK → users |
| before_commit, after_commit | char(40) | |
| forced | boolean | |
| pushed_at | timestamptz | |

**system_settings** — 시스템 설정 (현재 값)
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| key | varchar(100) | PK. 예: `git.admin-force-push.enabled` |
| value | varchar(500) | |
| updated_by | bigint | FK → users |
| updated_at | timestamptz | |

**setting_changes** — 설정 변경 기록
| 컬럼 | 타입 | 제약·설명 |
|---|---|---|
| id | bigint | PK |
| key | varchar(100) | FK → system_settings |
| old_value, new_value | varchar(500) | |
| changed_by | bigint | FK → users |
| reason | text | 필수 |
| changed_at | timestamptz | |

### 2.4 바꿀 수 없는 기록 (확정: 앱 코드에서 막는다)
constitution 제1조의 "결재 기록은 수정·삭제할 수 없다"를 앱 코드에서 지킨다 ([ADR-0007](adr/0007-database.md) 결정 5). DB 권한·트리거는 쓰지 않는다.

| 대상 | 규칙 |
|---|---|
| approval_requests | 종료 상태(승인·반려·회수·반영 실패·종결)가 되면 바꾸지 않는다. 대기 중에는 상태 전이에 필요한 컬럼만 바꾼다. 삭제하지 않는다 |
| approval_repo_creations, approval_access_requests, approval_protected_merges | 상신 때 쓴 내용은 바꾸지 않는다. 반영 결과(`after_commit` 등)만 한 번 채운다 (제안) |
| approval_status_history, protection_releases, unprotected_pushes, setting_changes | 추가만 한다 |

바꿔도 되는 것: users, repositories(설명), repository_members, protected_branches, system_settings의 현재 값.

구현 방법 (제안)
- 기록 테이블의 엔티티는 읽기 전용(Hibernate `@Immutable`)으로 두고, 저장소(repository) 인터페이스에 수정·삭제 메서드를 만들지 않는다.
- 결재 문서의 상태 전이는 한 곳(도메인 메서드)에서만 하고, 종료 상태면 예외를 던진다.
- 바꾸거나 지우려는 시도가 거부되는 것을 테스트로 확인한다 (제4조 거부 케이스).
- 한계: 앱 DB 계정으로 DB에 직접 접속하면 바꿀 수 있다. 사용자가 이 위험을 받아들였다.

### 2.5 DB에 두지 않는 것
- 저장소 내용(커밋, 파일, 브랜치)은 디스크의 Git 저장소에 있다. DB는 Git 데이터를 복제하지 않는다.
- 상신 때 고정한 커밋을 보존하는 참조, force push로 덮어쓴 커밋을 보존하는 참조도 Git 쪽에 둔다 (`04-approval-workflow.md` 3.4, 7.1).

### 2.6 미결
- 책임자의 권한 축소·제거를 기록할지 (감사 로그 범위)

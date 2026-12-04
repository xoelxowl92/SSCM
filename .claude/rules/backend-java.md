---
paths:
  - "backend/**"
---

# Backend 규칙 (Java 21 + Spring Boot)

> 상태: 제안. 구현 착수 전에 사용자 검토로 확정한다. (`docs/07-conventions.md`)

## 패키지 구조
루트 패키지는 `com.scomp.sscm`. 기능(도메인) 단위로 나눈다.

```
com.scomp.sscm
├── auth/        로그인, 세션, 토큰
├── user/        사용자
├── repo/        저장소, 멤버, 보호 브랜치
├── git/         Git 프로토콜 처리, 저장소 조회
├── approval/    결재
└── common/      예외, 설정, 공용 유틸
```
기능 패키지 안: `XxxController`, `XxxService`, `Xxx`(엔티티), `XxxRepository`, `dto/`

## 작성 규칙
- DTO는 `record`. 엔티티를 API 응답으로 직접 반환하지 않는다.
- 권한 검사는 서비스 계층에서 한다. 컨트롤러는 입력 검증·변환만 한다.
- 비즈니스 오류는 공용 예외 하나(예: `ApiException(HttpStatus, message)`)로 던지고 `@RestControllerAdvice`에서 공통 오류 응답으로 바꾼다.
- 서비스 메서드에 `@Transactional`, 조회 전용은 `readOnly = true`.
- 생성자 주입만 쓴다. 필드 주입(`@Autowired` 필드) 금지. Lombok 쓰지 않는다.
- 사용자에게 보이는 오류 메시지는 한국어.
- 설정값은 `@ConfigurationProperties` record로 묶는다. 하드코딩 금지.

## 테스트
- JUnit 5 + Spring Boot Test.
- 서비스 로직은 단위 테스트, API·권한은 `@SpringBootTest` + MockMvc 통합 테스트.
- Git clone/push는 실제 서버를 띄우고 JGit 클라이언트로 검증하는 E2E 테스트.
- `@DisplayName`은 한국어로, 요구사항 ID를 앞에 붙인다. 예: `@DisplayName("R-003 결재자가 아니면 승인할 수 없다")`
- 권한·결재 규칙은 허용 케이스와 거부 케이스를 모두 테스트한다.
- 테스트용 임시 디렉터리·DB를 쓰고, 개발용 `data/`를 건드리지 않는다.

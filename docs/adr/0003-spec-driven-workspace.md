# ADR-0003: 스펙 주도 개발과 Claude Code 워크스페이스 구성

- 상태: 승인
- 날짜: 2026-12-04

## 배경
SSCM은 Claude Code로 agentic coding 방식으로 개발한다. 사용자는 개발 속도보다 기본 세팅을 더 중요하게 보고, 많이 쓰이는 공개 세팅을 참고하라고 요청했다. 참고한 것: github/spec-kit, affaan-m/ECC, shanraisshan/claude-code-best-practice, ChrisWiles/claude-code-showcase, gotalab/cc-sdd.

## 결정
- 외부 키트는 설치하지 않고 패턴만 반영한다.
- 기능별 스펙 폴더(`specs/NNN-*/`)에서 spec → plan → tasks → 구현 순서로 진행하고, 단계마다 사용자가 `/approve`로 승인한다. 요구사항은 EARS 형식.
- 프로젝트 원칙은 `docs/constitution.md`에 두고, 모든 plan에서 원칙 점검을 한다.
- 규칙은 `.claude/rules/`에 경로별로 나누고 `CLAUDE.md`는 짧게 유지한다.
- 검토는 구현과 분리된 서브에이전트(spec-reviewer, code-reviewer, security-reviewer, test-writer)가 맡는다.
- 훅으로 규칙을 강제한다: 설계 단계 코드 차단, 되돌리기 어려운 명령은 실행 전 확인, 세션 시작 시 상태 주입.
- 1인 프로젝트이므로 `main` 브랜치 하나만 쓴다.

## 대안
- Spec Kit 설치: Python 3.11+와 uv가 필요하고(작업 PC는 3.10), 결재·문서 규칙에 맞춘 커스터마이징이 어차피 필요해 제외.
- 기능 브랜치 + PR: 1인 프로젝트에서는 절차 비용이 이득보다 커서 제외. main 보호 훅도 만들지 않음.

## 결과
- 사용자 승인 없이 다음 단계로 넘어갈 수 없다. 승인 스킬은 사용자만 실행할 수 있다.
- force push는 권한 설정에서 차단된 상태로 남았다 (훅에서는 "확인"으로 설계했으나, 차단 완화는 자동 모드 안전 검사가 막아 사용자가 직접 결정하도록 남김).
- Claude PR 자동 리뷰(GitHub Actions)는 별도로 논의한다.

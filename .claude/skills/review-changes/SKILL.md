---
name: review-changes
description: SSCM의 현재 변경(작업 트리 또는 브랜치)을 서브에이전트로 검토하고 결과를 정리한다. 사용자가 변경 검토, 커밋·PR 전 점검을 요청할 때 사용한다. 문서 변경은 spec-reviewer, 코드 변경은 code-reviewer와 security-reviewer가 맡는다.
argument-hint: [기준 브랜치, 기본 main]
---

# 변경 검토

기준: $ARGUMENTS (비어 있으면 작업 트리의 미커밋 변경, 커밋 범위가 주어지면 그 범위. 예: `HEAD~3..HEAD`, `origin/main..HEAD`)

## 순서
1. `git status`와 `git diff --stat`(범위가 있으면 `git diff --stat <범위>`)로 변경 파일을 분류한다.
   - 문서: `docs/**`, `specs/**`, `CLAUDE.md`, `.claude/**`
   - 코드: `backend/**`, `frontend/**`
2. 해당하는 검토자를 **병렬로** 실행한다.
   - 문서 변경 → `spec-reviewer` (변경된 문서 경로 전달)
   - 코드 변경 → `code-reviewer`
   - 인증·권한·결재·Git 프로토콜·파일시스템 관련 코드 → `security-reviewer`
3. 결과를 합쳐 심각도 순으로 정리한다. 같은 문제를 여러 검토자가 지적했으면 하나로 합친다.
4. 각 지적을 직접 코드·문서에서 확인한다. 근거가 약하거나 틀린 지적은 "확인 결과 문제 아님"으로 따로 표시한다.
5. 보고: 고쳐야 할 것(차단·치명·높음), 고려할 것, 문제 아님으로 판단한 것. 수정은 사용자가 요청하면 한다.

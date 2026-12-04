// D1. 설계 단계 코드 차단 (PreToolUse: Edit|Write|NotebookEdit)
// .claude/phase 가 design 이면 backend/, frontend/ 아래 파일 생성·수정을 거부한다.
// 문서(docs/, specs/ 등)는 막지 않는다. 구현 단계로 전환하려면 .claude/phase 를 implementation 으로 바꾼다.
import { readInput, currentPhase, toProjectPath, preToolDecision } from "./lib.mjs";

const CODE_DIRS = ["backend/", "frontend/"];

try {
  const input = await readInput();
  const toolInput = input.tool_input || {};
  const path = toProjectPath(toolInput.file_path || toolInput.notebook_path);

  if (path && currentPhase() === "design" && CODE_DIRS.some((dir) => path.startsWith(dir))) {
    preToolDecision(
      "deny",
      `현재 SSCM은 설계 단계라 애플리케이션 코드(${path})를 만들거나 고칠 수 없습니다. ` +
        "설계 문서(docs/, specs/)를 먼저 승인받으세요. 구현 단계 전환은 사용자가 결정하며, " +
        "전환 시 .claude/phase 를 implementation 으로 바꿉니다.",
    );
  }
} catch {
  // 훅 오류로 작업을 막지 않는다.
}
process.exit(0);

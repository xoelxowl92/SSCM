// SSCM Claude Code 훅 공용 함수.
// 훅은 실패해도 작업을 막지 않도록, 예외는 호출하는 쪽에서 잡고 exit 0 한다.
import { readFileSync, existsSync } from "node:fs";
import { join, resolve, relative, isAbsolute } from "node:path";

export const projectDir = resolve(process.env.CLAUDE_PROJECT_DIR || process.cwd());

/** stdin 전체를 JSON으로 읽는다. 비어 있거나 깨졌으면 {}. */
export async function readInput() {
  let raw = "";
  for await (const chunk of process.stdin) raw += chunk;
  try {
    return raw.trim() ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

/** 현재 프로젝트 단계: .claude/phase 의 첫 줄 (design | implementation). 없으면 design. */
export function currentPhase() {
  const file = join(projectDir, ".claude", "phase");
  if (!existsSync(file)) return "design";
  const value = readFileSync(file, "utf8").split(/\r?\n/)[0].trim().toLowerCase();
  return value || "design";
}

/** 파일 경로를 프로젝트 기준 상대 경로(슬래시 구분)로 바꾼다. 프로젝트 밖이면 null. */
export function toProjectPath(filePath) {
  if (!filePath) return null;
  const abs = isAbsolute(filePath) ? resolve(filePath) : resolve(projectDir, filePath);
  const rel = relative(projectDir, abs);
  if (!rel || rel.startsWith("..") || isAbsolute(rel)) return null;
  return rel.split("\\").join("/");
}

/** PreToolUse 결정을 출력한다. decision: "allow" | "deny" | "ask" */
export function preToolDecision(decision, reason) {
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: decision,
        permissionDecisionReason: reason,
      },
    }),
  );
}

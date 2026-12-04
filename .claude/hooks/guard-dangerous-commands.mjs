// D3. 위험 명령 확인 (PreToolUse: Bash|PowerShell)
// 되돌리기 어려운 명령은 막지 않고 실행 전에 사용자 확인을 받는다 ("ask").
// 권한 규칙(접두어 비교)과 달리 명령 전체를 검사하므로 "cd x && git push -f" 같은 연결 명령도 잡는다.
import { readInput, preToolDecision } from "./lib.mjs";

// 한 명령 조각 안에서만 찾도록 구분자(; & | 줄바꿈)를 넘지 않는다.
const SEG = "[^;&|\\n]*";

const RULES = [
  { name: "force push", re: new RegExp(`\\bgit\\s+push\\b${SEG}(\\s--force(-with-lease)?\\b|\\s-[a-zA-Z]*f\\b|\\s\\+\\S)`) },
  { name: "git reset --hard", re: new RegExp(`\\bgit\\s+reset\\b${SEG}\\s--hard\\b`) },
  { name: "git clean (추적하지 않는 파일 삭제)", re: new RegExp(`\\bgit\\s+clean\\b${SEG}\\s-[a-zA-Z]*f`) },
  { name: "git checkout/restore 로 변경 버리기", re: new RegExp(`\\bgit\\s+(checkout\\s+(--\\s+)?\\.(\\s|$)|checkout\\s+--\\s|restore\\s+(?!--staged)${SEG}\\S)`) },
  { name: "git branch 강제 삭제", re: new RegExp(`\\bgit\\s+branch\\b${SEG}\\s-D\\b`) },
  { name: "git stash 삭제", re: new RegExp(`\\bgit\\s+stash\\s+(drop|clear)\\b`) },
  { name: "커밋 기록 재작성", re: new RegExp(`\\bgit\\s+(filter-branch|filter-repo|rebase)\\b`) },
  { name: "rm 재귀 삭제", re: new RegExp(`(^|[\\s;&|(])rm\\s+${SEG}(-[a-zA-Z]*[rR][a-zA-Z]*|--recursive)\\b`) },
  { name: "Remove-Item 재귀 삭제", re: new RegExp(`\\b(Remove-Item|ri|rd|rmdir|del|erase|rm)\\b${SEG}\\s-Recurse\\b`, "i") },
  { name: "rmdir /s", re: new RegExp(`\\b(rmdir|rd)\\s+${SEG}/s\\b`, "i") },
];

try {
  const input = await readInput();
  const command = String((input.tool_input || {}).command || "");
  const hits = RULES.filter((rule) => rule.re.test(command)).map((rule) => rule.name);

  if (hits.length > 0) {
    preToolDecision(
      "ask",
      `되돌리기 어려운 명령이 포함되어 있습니다: ${hits.join(", ")}. 정말 실행할지 확인해 주세요.`,
    );
  }
} catch {
  // 훅 오류로 작업을 막지 않는다.
}
process.exit(0);

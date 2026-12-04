// D4. 세션 시작 시 상태 주입 (SessionStart)
// 현재 단계, 원칙·스펙 승인 상태, 미결 사항, git 상태를 Claude 맥락에 넣는다.
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { execFileSync } from "node:child_process";
import { projectDir, currentPhase, readInput } from "./lib.mjs";

const PHASE_LABEL = { design: "설계 (애플리케이션 코드 작성 금지, 훅으로 차단됨)", implementation: "구현" };

function read(rel) {
  const file = join(projectDir, rel);
  return existsSync(file) ? readFileSync(file, "utf8") : null;
}

function frontmatterStatus(text) {
  const m = text && text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  const s = m[1].match(/^status:\s*(\S+)/m);
  return s ? s[1] : null;
}

function specStatuses() {
  const dir = join(projectDir, "specs");
  if (!existsSync(dir)) return [];
  return readdirSync(dir)
    .filter((name) => /^\d{3}-/.test(name) && statSync(join(dir, name)).isDirectory())
    .sort()
    .map((name) => {
      const parts = ["spec", "plan", "tasks"].map((doc) => {
        const status = frontmatterStatus(read(`specs/${name}/${doc}.md`));
        return `${doc}=${status || "-"}`;
      });
      const tasks = read(`specs/${name}/tasks.md`);
      const open = tasks ? (tasks.match(/^\s*- \[ \] \*\*T\d+/gm) || []).length : 0;
      const done = tasks ? (tasks.match(/^\s*- \[x\] \*\*T\d+/gim) || []).length : 0;
      const progress = open + done > 0 ? `, 작업 ${done}/${open + done}` : "";
      return `  - ${name}: ${parts.join(", ")}${progress}`;
    });
}

function openQuestions() {
  const text = read("docs/open-questions.md");
  return text ? (text.match(/^\s*- \[ \]/gm) || []).length : 0;
}

function git(args) {
  try {
    return execFileSync("git", args, { cwd: projectDir, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
}

try {
  await readInput();
  const phase = currentPhase();
  const lines = [];
  lines.push("[SSCM 세션 상태 — SessionStart 훅이 자동 생성]");
  lines.push(`- 현재 단계: ${PHASE_LABEL[phase] || phase}`);
  lines.push(`- 프로젝트 원칙(docs/constitution.md): ${frontmatterStatus(read("docs/constitution.md")) || "없음"}`);

  const specs = specStatuses();
  lines.push(specs.length ? "- 기능 스펙:" : "- 기능 스펙: 아직 없음 (specs/README.md 기능 목록 참고, /spec-new 로 시작)");
  lines.push(...specs);

  lines.push(`- 미결 사항(docs/open-questions.md): ${openQuestions()}개`);

  const branch = git(["status", "-sb"]);
  if (branch !== null) {
    const [head, ...changes] = branch.split(/\r?\n/);
    lines.push(`- git: ${head.replace(/^## /, "")}, 미커밋 변경 ${changes.length}개`);
    const log = git(["log", "--oneline", "-3"]);
    if (log) lines.push("- 최근 커밋:", ...log.split(/\r?\n/).map((l) => `  - ${l}`));
  }
  lines.push("자세한 현황은 /progress, 로드맵은 docs/roadmap.md.");

  process.stdout.write(
    JSON.stringify({ hookSpecificOutput: { hookEventName: "SessionStart", additionalContext: lines.join("\n") } }),
  );
} catch {
  // 상태를 못 읽어도 세션 시작을 막지 않는다.
}
process.exit(0);

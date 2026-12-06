#!/usr/bin/env node
// One-time (and safe to re-run) global setup for HQ. macOS, Linux, Windows.
// Run from anywhere: node <hq>/setup/install.mjs [--retro-schedule]
// --retro-schedule also sets up the weekly /retro run (launchd on macOS, a printed cron line elsewhere).
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync, lstatSync, readlinkSync, symlinkSync, realpathSync } from "node:fs";
import { homedir, platform } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { execSync } from "node:child_process";

const HQ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CLAUDE_DIR = join(homedir(), ".claude");
const log = (m) => console.log(m);
const warn = (m) => console.log(`WARN  ${m}`);
const problems = [];

process.env.HQ_ROOT = HQ; // hq-lib reads it at import, so point it at this checkout
const { loadEnvFile, memoryDirFor } = await import(join(HQ, "system", "scripts", "hq-lib.mjs"));
loadEnvFile();

const [major] = process.versions.node.split(".").map(Number);
if (major < 18) { console.error(`Node ${process.versions.node} is too old; need >=18.`); process.exit(1); }

// 0. Validate ~/.claude/settings.json before touching anything
const settingsPath = join(CLAUDE_DIR, "settings.json");
let settings = {};
if (existsSync(settingsPath)) {
  try { settings = JSON.parse(readFileSync(settingsPath, "utf8")); }
  catch { console.error(`${settingsPath} is not valid JSON; fix it and re-run. Nothing changed.`); process.exit(1); }
  copyFileSync(settingsPath, `${settingsPath}.bak-${Date.now()}`);
}
// 2. Local state file
const statePath = join(HQ, "system", "sync-state.json");
if (!existsSync(statePath)) writeFileSync(statePath, JSON.stringify({ repos: {} }, null, 2) + "\n");

// 2b. Repo registry (gitignored, machine paths). /sync-hq adds linked repos later.
const reposPath = join(HQ, "system", "repos.json");
if (!existsSync(reposPath)) {
  const hqEntry = { name: "hq", path: ".", role: "operating system, source of truth for tasks, goals, rules", venture: null, remote: null, linkFile: null, memory: memoryDirFor(HQ) };
  writeFileSync(reposPath, JSON.stringify({ _doc: "Your AI repos. Shape in repos.example.json. Checked by hq-audit.mjs.", repos: [hqEntry] }, null, 2) + "\n");
  log(`ok    ${reposPath} (created)`);
} else log(`ok    ${reposPath} (already present)`);

// 3. Share core agents + global skills with every project (symlinks; junctions on Windows)
const links = [
  [join(HQ, ".claude", "agents", "core"), join(CLAUDE_DIR, "agents", "hq-core")],
  [join(HQ, ".claude", "skills", "sync-hq"), join(CLAUDE_DIR, "skills", "sync-hq")],
  [join(HQ, ".claude", "skills", "hq-help"), join(CLAUDE_DIR, "skills", "hq-help")],
];
for (const [target, link] of links) {
  mkdirSync(dirname(link), { recursive: true });
  let st = null;
  try { st = lstatSync(link); } catch {}
  if (st) {
    let same = false;
    try { same = realpathSync(link) === realpathSync(target); } catch {}
    if (same) { log(`ok    ${link} (already linked)`); continue; }
    problems.push(`${link} already exists and points elsewhere; left untouched. Remove it and re-run.`);
    continue;
  }
  try {
    symlinkSync(target, link, platform() === "win32" ? "junction" : "dir");
    log(`link  ${link} -> ${target}`);
  } catch (e) {
    problems.push(`could not link ${link}: ${e.message}`);
  }
}

// 4. Merge ~/.claude/settings.json (parsed and backed up at start)
settings.env = { ...(settings.env || {}), HQ_ROOT: HQ };
settings.permissions = settings.permissions || {};
const dirs = new Set(settings.permissions.additionalDirectories || []);
dirs.add(HQ);
settings.permissions.additionalDirectories = [...dirs];

const hookCmd = `node "${join(HQ, ".claude", "hooks", "sync-reminder.mjs")}"`;
settings.hooks = settings.hooks || {};
settings.hooks.Stop = settings.hooks.Stop || [];
const already = JSON.stringify(settings.hooks.Stop).includes("sync-reminder.mjs");
if (!already) settings.hooks.Stop.push({ hooks: [{ type: "command", command: hookCmd, timeout: 10 }] });
writeFileSync(settingsPath, JSON.stringify(settings, null, 2) + "\n");
log(`ok    ${settingsPath} (HQ_ROOT, additionalDirectories, Stop hook${already ? " already present" : ""})`);

// 5. Local transcription tools (distiller, /learn, system/scripts/media-grab.sh). Optional.
const has = (bin) => { try { execSync(platform() === "win32" ? `where ${bin}` : `command -v ${bin}`, { stdio: "ignore", shell: true }); return true; } catch { return false; } };
const missing = ["yt-dlp", "ffmpeg", "whisper-cli"].filter((b) => !has(b));
if (missing.length) {
  const how = platform() === "darwin" ? "brew install yt-dlp ffmpeg whisper-cpp"
    : "install yt-dlp and ffmpeg from your package manager, and build whisper.cpp (github.com/ggml-org/whisper.cpp) so whisper-cli is on PATH";
  problems.push(`missing ${missing.join(", ")} (optional, needed only by the distiller and /learn). ${how}`);
}
const whisperModel = process.env.WHISPER_MODEL || join(homedir(), ".cache", "whisper", "ggml-base.en.bin");
if (!existsSync(whisperModel)) problems.push(`whisper model missing at ${whisperModel} (optional, about 150 MB). Download ggml-base.en.bin from huggingface.co/ggerganov/whisper.cpp into that folder, or set WHISPER_MODEL`);

// 6. Weekly /retro schedule (opt-in). Sunday 07:00, read-only, writes only system/state/.
// Runs headless `claude -p` with your login. On a subscription that is $0 extra; with an API key it bills the key.
if (process.argv.includes("--retro-schedule")) {
  let claudeBin = null;
  try { claudeBin = execSync(platform() === "win32" ? "where claude" : "command -v claude", { encoding: "utf8", shell: true }).split("\n")[0].trim(); } catch {}
  const logPath = join(HQ, "system", "state", "retro.log");
  const mcpPath = join(HQ, "system", "state", "retro-mcp.json");
  mkdirSync(dirname(logPath), { recursive: true });
  writeFileSync(mcpPath, '{"mcpServers":{}}\n');
  const q = (x) => `'${x.replace(/'/g, `'\\''`)}'`;
  // Edit rules cover Write too. Absolute-path variants are added only when the HQ path has no spaces,
  // because --allowedTools splits on spaces.
  const scripts = ["hq-audit.mjs", "transcript-mine.mjs"];
  const allowed = ["Read Glob Grep Skill Edit(system/state/**)", ...scripts.map((s) => `Bash(node system/scripts/${s}:*)`),
    ...(/\s/.test(HQ) ? [] : scripts.map((s) => `Bash(node ${join(HQ, "system", "scripts", s)}:*)`))].join(" ");
  const denied = "WebFetch WebSearch Agent RemoteTrigger CronCreate CronDelete ScheduleWakeup SendMessage PushNotification EnterWorktree NotebookEdit";
  const cmd = claudeBin && [
    `cd ${q(HQ)}`,
    `echo "=== heartbeat $(date -u +%Y-%m-%dT%H:%M:%SZ) ==="`,
    `${q(claudeBin)} -p "/retro" --strict-mcp-config --mcp-config ${q(mcpPath)} --permission-mode dontAsk --add-dir ${q(join(homedir(), ".claude", "projects"))} --disallowedTools ${q(denied)} --allowedTools ${q(allowed)} --max-turns 40 </dev/null`,
  ].join(" && ") + `; echo "exit $?"`;
  if (!claudeBin) problems.push("--retro-schedule: claude CLI not found on PATH; schedule not created.");
  else if (platform() === "darwin") {
    const esc = (x) => x.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const pathEnv = [dirname(claudeBin), dirname(process.execPath), "/opt/homebrew/bin", "/usr/local/bin", "/usr/bin", "/bin"].join(":");
    const plist = `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <!-- Weekly /retro, generated by setup/install.mjs --retro-schedule. Re-run the installer after moving HQ or upgrading node. -->
  <key>Label</key><string>com.hq.retro</string>
  <key>ProgramArguments</key>
  <array><string>/bin/sh</string><string>-c</string><string>${esc(cmd)}</string></array>
  <key>StartCalendarInterval</key>
  <dict><key>Weekday</key><integer>0</integer><key>Hour</key><integer>7</integer><key>Minute</key><integer>0</integer></dict>
  <key>EnvironmentVariables</key>
  <dict>
    <key>HQ_ROOT</key><string>${esc(HQ)}</string>
    <key>PATH</key><string>${esc(pathEnv)}</string>
  </dict>
  <key>StandardOutPath</key><string>${esc(logPath)}</string>
  <key>StandardErrorPath</key><string>${esc(logPath)}</string>
  <key>RunAtLoad</key><false/>
</dict>
</plist>
`;
    const plistPath = join(homedir(), "Library", "LaunchAgents", "com.hq.retro.plist");
    mkdirSync(dirname(plistPath), { recursive: true });
    writeFileSync(plistPath, plist);
    log(`ok    ${plistPath} (written). Load it with:`);
    log(`      launchctl bootout gui/$(id -u)/com.hq.retro 2>/dev/null; launchctl bootstrap gui/$(id -u) "${plistPath}"`);
  } else {
    log("note  add this line with `crontab -e` to run /retro every Sunday at 07:00:");
    log(`      0 7 * * 0 HQ_ROOT=${q(HQ)} PATH=${q(`${dirname(claudeBin)}:${dirname(process.execPath)}:/usr/local/bin:/usr/bin:/bin`)} /bin/sh -c ${q(cmd)} >> ${q(logPath)} 2>&1`);
  }
}

log("");
if (problems.length) { log("Needs attention:"); problems.forEach((p) => warn(p)); }
else log("Setup complete.");
log("Restart any open Claude Code sessions so they pick up the new settings, agents, and skills.");

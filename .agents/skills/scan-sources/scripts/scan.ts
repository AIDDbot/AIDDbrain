import { execFileSync } from "node:child_process";
import { lstatSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import { isAbsolute, relative, resolve, sep } from "node:path";

type Status = "Draft" | "Active" | "Closed";
type Request = { folder: string; baseline: string };
type Report = { newSources: string[]; changedSources: string[]; withoutBaseline: string[] };

function mapping(value: unknown): Record<string, unknown> {
  const valid = value !== null && typeof value === "object" && !Array.isArray(value);
  if (!valid) throw new Error("Expected a mapping in the source register.");
  return value as Record<string, unknown>;
}

function pathKey(path: string) {
  return sep === "\\" ? path.toLowerCase() : path;
}

function readStatuses(root: string) {
  const statuses = new Map<string, Status>();
  const path = resolve(root, "aiddbrain", "sources.yaml");
  const file = lstatSync(path, { throwIfNoEntry: false });
  if (!file) return statuses;
  const validFile = file.isFile() && pathKey(realpathSync(path)) === pathKey(path);
  if (!validFile) throw new Error("Expected a local source register.");
  const { sources } = mapping(Bun.YAML.parse(readFileSync(path, "utf8")));
  for (const [source, entry] of Object.entries(mapping(sources))) {
    const { status } = mapping(entry);
    const validStatus = status === "Draft" || status === "Active" || status === "Closed";
    if (!validStatus) throw new Error("Invalid status in the source register.");
    const key = pathKey(source);
    const duplicate = statuses.has(key);
    if (duplicate) throw new Error("Duplicate path in the source register.");
    statuses.set(key, status);
  }
  return statuses;
}

function projectFolder(root: string, folder: string) {
  const path = resolve(root, folder);
  const offset = relative(root, path);
  const invalid = !folder || isAbsolute(folder) || /^[a-z]:/i.test(folder) ||
    isAbsolute(offset) || offset === ".." || offset.startsWith(".." + sep);
  if (invalid) throw new Error("Use a folder relative to the project root.");
  const reserved = /^(aiddbrain|\.git)$/i.test(offset.split(sep)[0]);
  if (reserved) throw new Error("Select a folder outside the project data and Git directories.");
  const validFolder = lstatSync(path).isDirectory() && pathKey(realpathSync(path)) === pathKey(path);
  if (!validFolder) throw new Error("Expected a local project folder without links.");
  return { path, prefix: offset ? offset.split(sep).join("/") + "/" : "" };
}

function git(root: string, args: string[]) {
  return execFileSync("git", args, { cwd: root, stdio: ["ignore", "pipe", "pipe"] });
}

function blobs(root: string, request: Request) {
  let commit: string;
  try {
    commit = git(root, ["rev-parse", "--verify", "--end-of-options", request.baseline + "^{commit}"])
      .toString().trim();
  } catch {
    throw new Error("Use a valid local Git commit or ref as the baseline.");
  }
  const tree = git(root, ["--literal-pathspecs", "ls-tree", "-r", "-z", "--full-tree", commit,
    ...(request.folder ? ["--", request.folder] : [])]);
  const result = new Map<string, string>();
  for (const entry of tree.toString().split("\0")) {
    const match = /^100(?:644|755) blob ([a-f0-9]+)\t([\s\S]+)$/.exec(entry);
    const regularBlob = match !== null;
    if (regularBlob) result.set(match[2], match[1]);
  }
  return result;
}

function documentFiles(path: string) {
  return readdirSync(path, { withFileTypes: true })
    .filter(entry => entry.isFile() && /\.(md|markdown|txt)$/i.test(entry.name))
    .map(entry => entry.name)
    .sort();
}

function normalized(content: Buffer) {
  return content.toString("latin1").replace(/\r\n/g, "\n");
}

function changed(root: string, source: string, blob: string) {
  const path = resolve(root, source);
  const safe = pathKey(realpathSync(path)) === pathKey(path) && lstatSync(path).isFile();
  if (!safe) throw new Error("A document path changed during the scan.");
  return normalized(readFileSync(path)) !== normalized(git(root, ["cat-file", "blob", blob]));
}

export function scan(project: string, request: Request): Report {
  const root = realpathSync(project);
  const folder = projectFolder(root, request.folder);
  const gitRoot = git(root, ["rev-parse", "--show-toplevel"]).toString().trim();
  const correctRoot = pathKey(realpathSync(gitRoot)) === pathKey(root);
  if (!correctRoot) throw new Error("Run the scan from the Git project root.");
  const baseline = blobs(root, { baseline: request.baseline, folder: folder.prefix.slice(0, -1) });
  const statuses = readStatuses(root);
  const report: Report = { newSources: [], changedSources: [], withoutBaseline: [] };
  for (const name of documentFiles(folder.path)) {
    const source = folder.prefix + name;
    const status = statuses.get(pathKey(source));
    const closed = status === "Closed";
    if (closed) continue;
    const active = status === "Active";
    const blob = baseline.get(source);
    const missingBlob = !blob;
    if (!active) report.newSources.push(source);
    else if (missingBlob) report.withoutBaseline.push(source);
    else {
      const differs = changed(root, source, blob);
      if (differs) report.changedSources.push(source);
    }
  }
  return report;
}

const directRun = import.meta.main;
if (directRun) {
  try {
    const [folder, baseline, ...extra] = Bun.argv.slice(2);
    const valid = Boolean(folder && baseline && extra.length === 0);
    if (!valid) throw new Error("Use scan.ts <folder> <baseline commit or ref>.");
    console.log(JSON.stringify(scan(process.cwd(), { folder, baseline })));
  } catch (error) {
    console.error(JSON.stringify({ error: error instanceof Error ? error.message : String(error) }));
    process.exitCode = 1;
  }
}

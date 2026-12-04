import { readFileSync, realpathSync, statSync } from "node:fs";
import { basename, dirname, isAbsolute, relative, resolve, sep } from "node:path";

type Command = "index" | "page" | "source";
type Query = { command: Command; link?: string; page?: string };

function inside(base: string, path: string) {
  const offset = relative(base, path);
  return offset !== ".." && !offset.startsWith(".." + sep) && !isAbsolute(offset);
}

function decodeLink(link: string) {
  const invalidLink = !link || /^(?:[\\/]|[a-z][a-z0-9+.-]*:)/i.test(link) || /[?#]/.test(link);
  if (invalidLink) throw new Error("Expected a relative Markdown link.");

  return link.split("/").map(decodeSegment);
}

function decodeSegment(segment: string) {
  const decoded = decodeURIComponent(segment);
  const invalidSegment = !decoded || /[\\/\x00-\x1f]/.test(decoded);
  const dotSegment = decoded === "." || decoded === "..";
  const windowsInvalid = sep === "\\" && (/[:<>|"*?]/.test(decoded) || (/[. ]$/.test(decoded) && !dotSegment));
  if (invalidSegment || windowsInvalid) throw new Error("Invalid link segment.");
  return decoded;
}

function containedPath(base: string, candidate: string) {
  const outsideBase = !inside(base, candidate);
  if (outsideBase) throw new Error("The path is outside the permitted directory.");

  const path = realpathSync(candidate);
  const resolvesOutsideBase = !inside(base, path);
  if (resolvesOutsideBase) throw new Error("The path resolves outside the permitted directory.");
  return path;
}

function readDocument(path: string) {
  const regularFile = statSync(path).isFile();
  if (!regularFile) throw new Error("Expected a regular file.");
  return { path, name: basename(path), text: readFileSync(path, "utf8") };
}

function wikiPage(wiki: string, link: string) {
  const candidate = resolve(wiki, ...decodeLink(link));
  const path = containedPath(wiki, candidate);
  const markdown = path.toLowerCase().endsWith(".md");
  if (!markdown) throw new Error("Expected a Markdown wiki page.");
  return { candidate, path };
}

export function query(root: string, request: Query) {
  const project = realpathSync(root);
  const wiki = containedPath(project, resolve(project, "aiddbrain", "wiki"));
  const wikiIsProject = wiki === project;
  if (wikiIsProject) throw new Error("Expected a separate wiki directory.");

  const isCitation = request.command === "source";
  const isIndex = request.command === "index";
  const pageLink = isIndex ? "index.md" : (isCitation ? request.page : request.link);
  const page = wikiPage(wiki, pageLink ?? "");
  const isWikiRead = !isCitation;
  if (isWikiRead) return readDocument(page.path);

  const candidate = resolve(dirname(page.candidate), ...decodeLink(request.link ?? ""));
  return readDocument(containedPath(project, candidate));
}

function parseArgs([command, ...args]: string[]): Query {
  const index = command === "index" && args.length === 0;
  const page = command === "page" && args.length === 1;
  const source = command === "source" && args.length === 2;
  if (index) return { command };
  if (page) return { command, link: args[0] };
  if (source) return { command, page: args[0], link: args[1] };
  throw new Error("Use index, page <index link>, or source <index link> <citation link>.");
}

const directRun = import.meta.main;
if (directRun) {
  try {
    console.log(JSON.stringify(query(process.cwd(), parseArgs(Bun.argv.slice(2)))));
  } catch (error) {
    console.error(JSON.stringify({ error: error instanceof Error ? error.message : String(error) }));
    process.exitCode = 1;
  }
}

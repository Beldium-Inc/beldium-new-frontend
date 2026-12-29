// Lint rule: hub, compliance and money code may not import each other. Who owns
// which folder is read from src/lib/deployment/map.ts, so it is not repeated here.
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import ts from "typescript";

const ROOT = path.resolve(import.meta.dirname, "..");

// The map is TypeScript with no imports, so it can be compiled on its own.
const source = readFileSync(path.join(ROOT, "src/lib/deployment/map.ts"), "utf8");
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
});
const map = await import(`data:text/javascript,${encodeURIComponent(outputText)}`);

const owners = Object.entries(map.CODE_OWNERS).sort(([a], [b]) => b.length - a.length);

/** The one group that owns a file under src/verticals, or null for shared code. */
function ownerOf(file) {
  const found = owners.find(
    ([prefix]) => file === prefix || file.startsWith(`${prefix}/`) || file.startsWith(`${prefix}.`),
  );
  return found ? found[1] : null;
}

/** Every group whose build can contain a file. Shared code is in all of them. */
function groupsOf(file) {
  const owner = ownerOf(file);
  if (owner) return [owner];
  if (file.startsWith("src/routes/")) {
    const page = map.pathOfRouteFile(file.slice("src/routes/".length));
    const section = page === null ? null : map.sectionFor(page);
    if (section) return map.groupsFor(section);
  }
  return map.GROUPS;
}

function resolveImport(specifier, fromFile) {
  if (specifier.startsWith("@/")) return `src/${specifier.slice(2)}`;
  if (!specifier.startsWith(".")) return null;
  return path.posix.normalize(path.posix.join(path.posix.dirname(fromFile), specifier));
}

const rule = {
  meta: {
    type: "problem",
    docs: { description: "Block imports between hub, compliance and money code" },
    schema: [],
    messages: {
      crossed:
        "This is {{importer}} code and may not import {{owner}} code ({{target}}). Move what both need to src/shared.",
      unowned:
        "{{file}} has no owner. Add its folder to CODE_OWNERS in src/lib/deployment/map.ts, or move it to src/shared.",
    },
  },
  create(context) {
    const file = path.relative(ROOT, context.filename).split(path.sep).join("/");
    if (map.COMPOSITION_FILES.includes(file)) return {};
    const groups = groupsOf(file);

    const check = (node) => {
      if (node?.type !== "Literal" || typeof node.value !== "string") return;
      const target = resolveImport(node.value, file);
      const owner = target && ownerOf(target);
      if (!owner || (groups.length === 1 && groups[0] === owner)) return;
      const importer = groups.length === 1 ? groups[0] : "shared";
      context.report({ node, messageId: "crossed", data: { importer, owner, target } });
    };

    return {
      Program(node) {
        if (file.startsWith("src/verticals/") && !ownerOf(file) && existsSync(context.filename)) {
          context.report({ node, messageId: "unowned", data: { file } });
        }
      },
      ImportDeclaration: (node) => check(node.source),
      ExportNamedDeclaration: (node) => check(node.source),
      ExportAllDeclaration: (node) => check(node.source),
      ImportExpression: (node) => check(node.source),
    };
  },
};

export default { rules: { "no-cross-group-imports": rule } };

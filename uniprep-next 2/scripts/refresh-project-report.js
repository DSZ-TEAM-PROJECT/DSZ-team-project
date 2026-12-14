const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const packageJson = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
const reportPath = path.join(root, "project report.md");
const startMarker = "<!-- BEGIN GENERATED REPORT -->";
const endMarker = "<!-- END GENERATED REPORT -->";

function listFiles(directory) {
  if (!fs.existsSync(directory)) return [];
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const absolutePath = path.join(directory, entry.name);
    return entry.isDirectory() ? listFiles(absolutePath) : [absolutePath];
  });
}

function markdownCell(value) {
  return String(value).replace(/\|/g, "\\|").replace(/\r?\n/g, " ");
}

function routeForPage(filePath) {
  const relativeDirectory = path.relative(path.join(root, "app"), path.dirname(filePath));
  const segments = relativeDirectory === "" ? [] : relativeDirectory.split(path.sep);
  const routeSegments = segments
    .filter((segment) => !/^\([^/]+\)$/.test(segment))
    .map((segment) => segment.replace(/^\[\[\.\.\.(.+)\]\]$/, ":$1?").replace(/^\[\.\.\.(.+)\]$/, ":$1*").replace(/^\[(.+)\]$/, ":$1"));
  return routeSegments.length ? `/${routeSegments.join("/")}` : "/";
}

const appFiles = listFiles(path.join(root, "app"));
const componentFiles = listFiles(path.join(root, "components"));
const pages = appFiles
  .filter((filePath) => /[/\\]page\.(js|jsx|ts|tsx)$/.test(filePath))
  .map((filePath) => ({ route: routeForPage(filePath), file: path.relative(root, filePath).split(path.sep).join("/") }))
  .sort((a, b) => a.route.localeCompare(b.route));
const components = componentFiles
  .filter((filePath) => /\.(js|jsx|ts|tsx)$/.test(filePath))
  .map((filePath) => path.relative(root, filePath).split(path.sep).join("/"))
  .sort();

const renderTable = (headers, rows) => [
  `| ${headers.join(" | ")} |`,
  `| ${headers.map(() => "---").join(" | ")} |`,
  ...rows.map((row) => `| ${row.map(markdownCell).join(" | ")} |`),
].join("\n");

const generatedReport = [
  `## Snapshot`,
  ``,
  `- **Generated:** ${new Date().toISOString()}`,
  `- **Project:** ${packageJson.name} ${packageJson.version}`,
  `- **Private package:** ${packageJson.private ? "yes" : "no"}`,
  `- **App Router pages found:** ${pages.length}`,
  `- **React components found:** ${components.length}`,
  ``,
  `## Runtime dependencies`,
  ``,
  renderTable(
    ["Package", "Declared version"],
    Object.entries(packageJson.dependencies || {}).sort(([a], [b]) => a.localeCompare(b)),
  ),
  ``,
  `## Development dependencies`,
  ``,
  renderTable(
    ["Package", "Declared version"],
    Object.entries(packageJson.devDependencies || {}).sort(([a], [b]) => a.localeCompare(b)),
  ),
  ``,
  `## NPM scripts`,
  ``,
  renderTable(
    ["Script", "Command"],
    Object.entries(packageJson.scripts || {}).map(([name, command]) => [`\`npm run ${name}\``, `\`${command}\``]),
  ),
  ``,
  `## App routes`,
  ``,
  renderTable(["Route", "Page file"], pages.map(({ route, file }) => [`\`${route}\``, `\`${file}\``])),
  ``,
  `## Component inventory`,
  ``,
  ...components.map((filePath) => `- \`${filePath}\``),
  ``,
  `## Scope and limitations`,
  ``,
  `- This report is refreshed on demand; it does not watch files or run automatically on every save.`,
  `- The inventory is discovered from the current package manifest and \`app/\` and \`components/\` trees.`,
  `- The prototype's authentication and user data are browser-local; this report does not imply server-side security.`,
  `- Use \`design.md\`, \`architecture.md\`, and \`roadmap.md\` for curated behavior, rationale, and planned work.`,
].join("\n");

const current = fs.readFileSync(reportPath, "utf8");
const start = current.indexOf(startMarker);
const end = current.indexOf(endMarker);
if (start < 0 || end < start) {
  throw new Error(`Could not find generated report markers in ${path.relative(root, reportPath)}`);
}

const updated = `${current.slice(0, start + startMarker.length)}\n${generatedReport}\n${current.slice(end)}`;
fs.writeFileSync(reportPath, updated);
console.log(`Updated ${path.relative(root, reportPath)}.`);

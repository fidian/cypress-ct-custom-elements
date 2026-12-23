// Installs the packed package in a temporary project made from the README's
// examples, checks the types and runs the component test.
import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const project = mkdtempSync(join(tmpdir(), "cypress-ct-"));
const run = (command, args, cwd = project) =>
  execFileSync(command, args, { cwd, stdio: "inherit" });

try {
  const { devDependencies } = JSON.parse(readFileSync(join(root, "package.json")));
  const readme = readFileSync(join(root, "README.md"), "utf8");
  const files = {
    "package.json": JSON.stringify({ private: true, devDependencies }),
    "tsconfig.json": JSON.stringify({
      compilerOptions: {
        lib: ["DOM", "ES2022"],
        module: "ESNext",
        moduleResolution: "bundler",
        noEmit: true,
        strict: true,
        target: "ES2022",
        types: ["cypress", "node"],
      },
      include: ["cypress.config.ts", "cypress"],
    }),
  };

  for (const [, name, code] of readme.matchAll(
    /```\w+\n(?:\/\/|<!--) (\S+).*\n([^]*?)```/g
  )) {
    files[name] = code;
  }

  for (const [name, content] of Object.entries(files)) {
    mkdirSync(dirname(join(project, name)), { recursive: true });
    writeFileSync(join(project, name), content);
  }

  run("npm", ["pack", "--silent", "--pack-destination", project], root);
  run("npm", ["install", "--no-audit", "--no-fund", "@types/node"]);
  run("sh", ["-c", "npm install --no-audit --no-fund ./cypress-ct-*.tgz"]);
  run("npx", ["tsc"]);
  run("npx", ["tsc", "--module", "NodeNext", "--moduleResolution", "NodeNext"]);
  run("npx", ["cypress", "run", "--component"]);
} finally {
  rmSync(project, { recursive: true, force: true });
}

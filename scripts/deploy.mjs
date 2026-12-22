// Builds the site and publishes it to https://diaa-altereh.github.io
// That repository only ever holds the finished build, so its history is replaced each time.
import { execSync } from "node:child_process";
import { rmSync } from "node:fs";

const repo = process.argv[2] ?? "https://github.com/diaa-altereh/diaa-altereh.github.io.git";
const run = (cmd, cwd = ".") => execSync(cmd, { cwd, stdio: "inherit" });
const read = (cmd) => execSync(cmd).toString().trim();

run("npm run build");
rmSync("out/.git", { recursive: true, force: true });
run("git init -q -b main", "out");
run(`git config user.name "${read("git config user.name")}"`, "out");
run(`git config user.email "${read("git config user.email")}"`, "out");
run("git config core.autocrlf false", "out");
run("git add -A", "out");
run(`git commit -q -m "Publish ${read("git rev-parse --short HEAD")}"`, "out");
run(`git push -f ${repo} main`, "out");

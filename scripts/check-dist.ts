import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const targets = [
  {
    output: "dist/backend.js",
    generatedName: "backend.js",
    command: (tempDir: string) => [
      "bun",
      "build",
      "src/backend.ts",
      "--outfile",
      join(tempDir, "backend.js"),
      "--target",
      "bun",
    ],
  },
  {
    output: "dist/frontend.js",
    generatedName: "frontend.js",
    command: (tempDir: string) => [
      "bun",
      "build",
      "src/frontend.ts",
      "--outfile",
      join(tempDir, "frontend.js"),
      "--target",
      "browser",
    ],
  },
] as const;

function sameBytes(left: Uint8Array, right: Uint8Array): boolean {
  if (left.length !== right.length) return false;
  for (let i = 0; i < left.length; i += 1) {
    if (left[i] !== right[i]) return false;
  }
  return true;
}

const tempDir = await mkdtemp(join(tmpdir(), "lumi-random-dist-"));
let hasDrift = false;

try {
  for (const target of targets) {
    const generatedPath = join(tempDir, target.generatedName);
    const child = Bun.spawn(target.command(tempDir), {
      stdout: "inherit",
      stderr: "inherit",
    });
    if ((await child.exited) !== 0) {
      throw new Error(`Bundle build failed: ${target.output}`);
    }

    const [generated, committed] = await Promise.all([
      readFile(generatedPath),
      readFile(target.output).catch(() => null),
    ]);

    if (!committed || !sameBytes(generated, committed)) {
      console.error(`Generated bundle drift detected: ${target.output}`);
      hasDrift = true;
    }
  }
} finally {
  await rm(tempDir, { recursive: true, force: true });
}

if (hasDrift) {
  throw new Error("Generated bundle drift detected. Run `bun run build`.");
}

console.log("dist/backend.js and dist/frontend.js are up to date.");

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

interface ShotSpec {
  name: string;
  query: string;
  description: string;
}

interface ShotsManifest {
  viewport: { width: number; height: number };
  entry: string;
  shots: ShotSpec[];
}

interface PackageMeta {
  name: string;
  version: string;
  description: string;
}

const ROOT_DIR = path.dirname(fileURLToPath(import.meta.url));

const REQUIRED_FILES = [
  "package.json",
  "shots.json",
  "serve.ts",
  "LICENSE",
  "README.md",
  "game/index.html",
  "game/styles.css",
  "game/app.js",
  "game/scenes.js",
  "game/audio.js",
];

const REQUIRED_SHOTS = ["title", "play", "platform", "complete"];

function readJson<T>(relativePath: string): T {
  const fullPath = path.join(ROOT_DIR, relativePath);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing required manifest file: ${relativePath}`);
  }
  const raw = fs.readFileSync(fullPath, "utf8");
  return JSON.parse(raw) as T;
}

function validateEntryIntegrity(shots: ShotsManifest): void {
  for (const rel of REQUIRED_FILES) {
    const full = path.join(ROOT_DIR, rel);
    if (!fs.existsSync(full)) {
      throw new Error(`Entry integrity check failed — missing file: ${rel}`);
    }
    const stat = fs.statSync(full);
    if (!stat.isFile() || stat.size === 0) {
      throw new Error(`Entry integrity check failed — empty or invalid file: ${rel}`);
    }
  }

  if (
    !shots.viewport ||
    shots.viewport.width !== 1280 ||
    shots.viewport.height !== 760
  ) {
    throw new Error("shots.json viewport must be 1280x760.");
  }

  const shotNames = new Set((shots.shots || []).map((s) => s.name));
  for (const reqShot of REQUIRED_SHOTS) {
    if (!shotNames.has(reqShot)) {
      throw new Error(`shots.json missing required deterministic shot: ${reqShot}`);
    }
  }
}

function resolvePort(): number {
  const rawPort = process.env.PORT;
  if (!rawPort) return 4173;
  const parsed = Number(rawPort);
  if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) {
    throw new Error(`Invalid PORT environment value: "${rawPort}"`);
  }
  return parsed;
}

function main(): void {
  const pkg = readJson<PackageMeta>("package.json");
  const shots = readJson<ShotsManifest>("shots.json");
  validateEntryIntegrity(shots);

  const host = process.env.HOST || "127.0.0.1";
  const port = resolvePort();
  const baseUrl = `http://${host}:${port}/`;

  const summary = {
    status: "ok",
    game: "Odd One In",
    package: pkg.name,
    version: pkg.version,
    description: pkg.description,
    scenes: 4,
    differencesPerScene: 8,
    totalDifferences: 32,
    entryHtml: shots.entry,
    verifiedFiles: REQUIRED_FILES.length,
    playCommand: "npm run play",
    endpoint: baseUrl,
    shots: shots.shots.map((s) => ({
      name: s.name,
      url: `${baseUrl}${s.query}`,
    })),
  };

  console.log(JSON.stringify(summary, null, 2));
}

try {
  main();
} catch (err) {
  const message = err instanceof Error ? err.message : String(err);
  console.error(`[odd-one-in] verification failed: ${message}`);
  process.exit(1);
}

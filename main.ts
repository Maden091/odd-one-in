import { accessSync, constants, cpSync, existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readGameTree, buildDossier, htmlFacts, isRelativeRef } from './vendor/makefun-game.ts';

const ENTRY_DIR = dirname(fileURLToPath(import.meta.url));

const REQUIRED_FILES = [
  'package.json',
  'shots.json',
  'README.md',
  'LICENSE',
  'serve.ts',
  'game/index.html',
  'game/styles.css',
  'game/app.js',
  'game/scenes.js',
  'game/audio.js',
];

const REQUIRED_SHOTS = ['play', 'title', 'platform', 'complete'];

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

interface ShotSpec {
  name: string;
  file: string;
  query: string;
}

interface ShotsManifest {
  viewport: { width: number; height: number };
  entry: string;
  shots: ShotSpec[];
}

function validateManifest(manifest: ShotsManifest): void {
  if (manifest.viewport?.width !== 1280 || manifest.viewport?.height !== 760) {
    throw new Error('Invalid shots.json viewport: expected 1280x760');
  }
  if (manifest.entry !== 'game/index.html') {
    throw new Error('Invalid shots.json entry: expected game/index.html');
  }
  if (!Array.isArray(manifest.shots) || manifest.shots.length < REQUIRED_SHOTS.length) {
    throw new Error('Invalid shots.json: expected at least 4 shot definitions');
  }
  const names = new Set(manifest.shots.map((s) => s.name));
  for (const reqName of REQUIRED_SHOTS) {
    if (!names.has(reqName)) {
      throw new Error(`Invalid shots.json: missing required shot "${reqName}"`);
    }
  }
  for (const shot of manifest.shots) {
    if (!shot.query || !shot.query.includes(`shot=${shot.name}`)) {
      throw new Error(`Invalid shots.json query for "${shot.name}": expected ?shot=${shot.name}`);
    }
    if (!shot.file || !shot.file.startsWith('screenshots/')) {
      throw new Error(`Invalid shots.json file path for "${shot.name}": expected screenshots/...`);
    }
    const shotPath = join(ENTRY_DIR, shot.file);
    if (!existsSync(shotPath) || !statSync(shotPath).isFile()) {
      throw new Error(`Missing screenshot file referenced by shots.json: ${shot.file}`);
    }
    const bytes = statSync(shotPath).size;
    if (bytes === 0 || bytes > DOSSIER_CAPS.screenshots.max_bytes) {
      throw new Error(`Screenshot ${shot.file} size ${bytes} bytes exceeds 256 KiB cap`);
    }
  }
}

function isWritableDir(dir: string): boolean {
  try {
    if (!existsSync(dir) || !statSync(dir).isDirectory()) return false;
    accessSync(dir, constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

function main(): void {
  const missing: string[] = [];
  for (const rel of REQUIRED_FILES) {
    const full = join(ENTRY_DIR, rel);
    if (!existsSync(full) || !statSync(full).isFile()) {
      missing.push(rel);
    }
  }
  if (missing.length > 0) {
    console.error(`Missing required entry files: ${missing.join(', ')}`);
    process.exit(1);
  }

  const shotsRaw = readFileSync(join(ENTRY_DIR, 'shots.json'), 'utf8');
  const manifest = JSON.parse(shotsRaw) as ShotsManifest;
  validateManifest(manifest);

  // Verify index.html uses only local relative references (zero external assets)
  const indexHtml = readFileSync(join(ENTRY_DIR, 'game/index.html'), 'utf8');
  const facts = htmlFacts(indexHtml);
  for (const script of facts.scripts) {
    if (script.src !== null && !isRelativeRef(script.src)) {
      throw new Error(`External script reference not allowed: ${script.src}`);
    }
  }
  for (const link of facts.links) {
    if (link.href !== null && !isRelativeRef(link.href)) {
      throw new Error(`External link reference not allowed: ${link.href}`);
    }
  }

  const gameTree = readGameTree(join(ENTRY_DIR, 'game'), {
    game_max_files: DOSSIER_CAPS.game_max_files,
    game_max_bytes: DOSSIER_CAPS.game_max_bytes,
  });

  // Strictly validate complete dossier (game/ + screenshots/) against make.fun caps
  const dossier = buildDossier(ENTRY_DIR, DOSSIER_CAPS);

  // If invoked inside a grader sandbox with a writable /output directory, stage dossier output
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  let stagedToOutput = false;
  if (isWritableDir(outputDir)) {
    cpSync(join(ENTRY_DIR, 'game'), join(outputDir, 'game'), { recursive: true });
    cpSync(join(ENTRY_DIR, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });
    const outDossier = buildDossier(outputDir, DOSSIER_CAPS);
    writeFileSync(join(outputDir, 'dossier.json'), outDossier);
    stagedToOutput = true;
  }

  const summary = {
    entry: 'odd-one-in-v2',
    ok: true,
    viewport: manifest.viewport,
    shots: manifest.shots.map((s) => ({
      name: s.name,
      file: s.file,
      bytes: statSync(join(ENTRY_DIR, s.file)).size,
    })),
    gameFiles: gameTree.files.length,
    gameBytes: gameTree.totalBytes,
    screenshotsReady: true,
    dossierBytes: dossier.byteLength,
    stagedToOutput,
  };

  console.log(JSON.stringify(summary, null, 2));
}

main();

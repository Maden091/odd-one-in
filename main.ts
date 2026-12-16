import {
  accessSync,
  constants as fsConstants,
  cpSync,
  existsSync,
  readdirSync,
  readFileSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, htmlFacts, isRelativeRef } from './vendor/makefun-game.ts';

const ROOT_DIR = dirname(fileURLToPath(import.meta.url));

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

const REQUIRED_GAME_FILES = [
  'index.html',
  'styles.css',
  'app.js',
  'scenes.js',
  'audio.js',
];

const EXPECTED_SHOTS = [
  '1-play.jpg',
  '2-title.jpg',
  '3-platform.jpg',
  '4-complete.jpg',
];

function readJpegDimensions(buf: Buffer): { width: number; height: number } | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let i = 2;
  while (i + 9 < buf.length) {
    if (buf[i] !== 0xff) {
      i++;
      continue;
    }
    const marker = buf[i + 1];
    if (marker === 0xd9 || marker === 0xda) break;
    const len = buf.readUInt16BE(i + 2);
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      return {
        height: buf.readUInt16BE(i + 5),
        width: buf.readUInt16BE(i + 7),
      };
    }
    if (len < 2) break;
    i += 2 + len;
  }
  return null;
}

function assertOfflineHtml(htmlText: string) {
  const facts = htmlFacts(htmlText);
  for (const s of facts.scripts) {
    if (s.src !== null && !isRelativeRef(s.src)) {
      throw new Error(`Non-relative script src found in game/index.html: ${s.src}`);
    }
  }
  for (const l of facts.links) {
    if (!isRelativeRef(l.href)) {
      throw new Error(`Non-relative link href found in game/index.html: ${l.href}`);
    }
  }
  for (const r of facts.resources) {
    if (!isRelativeRef(r.src)) {
      throw new Error(`Non-relative resource src found in game/index.html: ${r.src}`);
    }
  }
}

function isWritableDir(dir: string): boolean {
  try {
    if (!existsSync(dir) || !statSync(dir).isDirectory()) return false;
    accessSync(dir, fsConstants.W_OK);
    return true;
  } catch {
    return false;
  }
}

function validateEntry(rootDir: string) {
  const gameDir = join(rootDir, 'game');
  const shotsDir = join(rootDir, 'screenshots');

  for (const rel of REQUIRED_GAME_FILES) {
    const full = join(gameDir, rel);
    if (!existsSync(full) || !statSync(full).isFile()) {
      throw new Error(`Missing required game file: game/${rel}`);
    }
  }

  for (const rootFile of ['serve.ts', 'package.json', 'shots.json', 'README.md', 'LICENSE']) {
    const full = join(rootDir, rootFile);
    if (!existsSync(full) || !statSync(full).isFile()) {
      throw new Error(`Missing required entry file: ${rootFile}`);
    }
  }

  const indexHtml = readFileSync(join(gameDir, 'index.html'), 'utf8');
  assertOfflineHtml(indexHtml);

  if (!existsSync(shotsDir) || !statSync(shotsDir).isDirectory()) {
    throw new Error('Missing screenshots/ directory');
  }

  const shotFiles = readdirSync(shotsDir)
    .filter((name) => !name.startsWith('.') && /\.(jpg|jpeg|png)$/i.test(name))
    .sort();

  for (const expected of EXPECTED_SHOTS) {
    if (!shotFiles.includes(expected)) {
      throw new Error(`Missing required screenshot: screenshots/${expected}`);
    }
  }

  const screenshotStats = shotFiles.map((name) => {
    const buf = readFileSync(join(shotsDir, name));
    if (buf.length > DOSSIER_CAPS.screenshots.max_bytes) {
      throw new Error(`Screenshot screenshots/${name} exceeds 256KiB (${buf.length} bytes)`);
    }
    const dims = readJpegDimensions(buf);
    if (!dims || dims.width !== 1280 || dims.height !== 760) {
      throw new Error(
        `Screenshot screenshots/${name} must be 1280x760 JPEG, got ${dims ? `${dims.width}x${dims.height}` : 'unknown'}`
      );
    }
    return { name, bytes: buf.length, width: dims.width, height: dims.height };
  });

  const dossierBytes = buildDossier(rootDir, DOSSIER_CAPS);

  // Grader mode: if /output (or MAKEFUN_OUTPUT_DIR) is mounted and writable, stage output there.
  // Never writes into the entry directory itself.
  const outDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
  let stagedOutput: string | null = null;
  if (outDir !== resolve(rootDir) && isWritableDir(outDir)) {
    cpSync(gameDir, join(outDir, 'game'), { recursive: true });
    cpSync(shotsDir, join(outDir, 'screenshots'), { recursive: true });
    const outDossier = buildDossier(outDir, DOSSIER_CAPS);
    writeFileSync(join(outDir, 'dossier.json'), outDossier);
    stagedOutput = outDir;
  }

  return {
    ok: true,
    game: 'Odd One In',
    worlds: 4,
    oddities: 32,
    gameFiles: REQUIRED_GAME_FILES,
    screenshots: screenshotStats,
    dossierBytes: dossierBytes.length,
    stagedOutput,
  };
}

const summary = validateEntry(ROOT_DIR);
process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);

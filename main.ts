import { accessSync, constants, cpSync, existsSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, htmlFacts, isRelativeRef, readGameTree } from './vendor/makefun-game.ts';

const ENTRY_DIR = dirname(fileURLToPath(import.meta.url));
const REQUIRED_GAME_FILES = ['index.html', 'styles.css', 'app.js', 'scenes.js', 'audio.js'] as const;
const REQUIRED_SHOTS = ['1-play.jpg', '2-title.jpg', '3-platform.jpg', '4-complete.jpg'] as const;
const EXPECTED_SHOT_WIDTH = 1280;
const EXPECTED_SHOT_HEIGHT = 760;
const MAX_SHOT_BYTES = 262144;

const DOSSIER_CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: MAX_SHOT_BYTES },
  game_max_files: 993,
  game_max_bytes: 50331648,
};

function parseJpegSize(buf: Buffer): { width: number; height: number } | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 8 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset++;
      continue;
    }
    const marker = buf[offset + 1]!;
    if (marker === 0xd9 || marker === 0xda) break;
    const segLen = buf.readUInt16BE(offset + 2);
    if (segLen < 2) break;
    // SOF0 / SOF1 / SOF2 markers carry image height and width
    if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
      return {
        height: buf.readUInt16BE(offset + 5),
        width: buf.readUInt16BE(offset + 7),
      };
    }
    offset += 2 + segLen;
  }
  return null;
}

function validateGameFiles(gameDir: string, paths: Set<string>): void {
  for (const rel of REQUIRED_GAME_FILES) {
    if (!paths.has(rel)) {
      throw new Error(`Missing required game file: game/${rel}`);
    }
  }
  const indexHtml = readFileSync(join(gameDir, 'index.html'), 'utf8');
  const facts = htmlFacts(indexHtml);
  for (const script of facts.scripts) {
    if (script.src && !isRelativeRef(script.src)) {
      throw new Error(`Non-relative external script in game/index.html: src="${script.src}"`);
    }
  }
  for (const link of facts.links) {
    if (link.href && !isRelativeRef(link.href)) {
      throw new Error(`Non-relative external link in game/index.html: href="${link.href}"`);
    }
  }
  for (const resource of facts.resources) {
    if (resource.src && !isRelativeRef(resource.src)) {
      throw new Error(`Non-relative external <${resource.tag}> in game/index.html: src="${resource.src}"`);
    }
  }
}

function validateScreenshots(shotsDir: string): Array<{ file: string; bytes: number; width: number; height: number }> {
  const report: Array<{ file: string; bytes: number; width: number; height: number }> = [];
  for (const name of REQUIRED_SHOTS) {
    const full = join(shotsDir, name);
    if (!existsSync(full) || !statSync(full).isFile()) {
      throw new Error(`Missing required screenshot: screenshots/${name}`);
    }
    const buf = readFileSync(full);
    if (buf.length === 0 || buf.length > MAX_SHOT_BYTES) {
      throw new Error(`Screenshot screenshots/${name} size ${buf.length} bytes exceeds cap ${MAX_SHOT_BYTES}`);
    }
    const dims = parseJpegSize(buf);
    if (!dims) {
      throw new Error(`Screenshot screenshots/${name} is not a valid JPEG`);
    }
    if (dims.width !== EXPECTED_SHOT_WIDTH || dims.height !== EXPECTED_SHOT_HEIGHT) {
      throw new Error(
        `Screenshot screenshots/${name} has dimensions ${dims.width}x${dims.height}, expected ${EXPECTED_SHOT_WIDTH}x${EXPECTED_SHOT_HEIGHT}`,
      );
    }
    report.push({ file: name, bytes: buf.length, width: dims.width, height: dims.height });
  }
  return report;
}

function isWritableDir(dir: string): boolean {
  if (!existsSync(dir) || !statSync(dir).isDirectory()) return false;
  try {
    accessSync(dir, constants.W_OK);
    return true;
  } catch {
    return false;
  }
}

function run(): void {
  const gameDir = join(ENTRY_DIR, 'game');
  const shotsDir = join(ENTRY_DIR, 'screenshots');

  const tree = readGameTree(gameDir, DOSSIER_CAPS);
  const pathSet = new Set(tree.files.map((f) => f.path));
  validateGameFiles(gameDir, pathSet);
  const screenshots = validateScreenshots(shotsDir);

  const dossierBytes = buildDossier(ENTRY_DIR, DOSSIER_CAPS);

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
  let wroteOutput = false;
  if (isWritableDir(outputDir)) {
    cpSync(gameDir, join(outputDir, 'game'), { recursive: true });
    cpSync(shotsDir, join(outputDir, 'screenshots'), { recursive: true });
    const outDossier = buildDossier(outputDir, DOSSIER_CAPS);
    writeFileSync(join(outputDir, 'dossier.json'), outDossier);
    wroteOutput = true;
  }

  console.log(
    JSON.stringify({
      ok: true,
      title: 'Odd One In!',
      worlds: 4,
      oddities: 32,
      gameFiles: tree.files.length,
      gameBytes: tree.totalBytes,
      screenshots,
      dossierBytes: dossierBytes.length,
      wroteOutput,
    }),
  );
}

run();

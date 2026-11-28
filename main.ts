import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = resolve(fileURLToPath(new URL('.', import.meta.url)));
const out = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');

// Ensure output directory exists
mkdirSync(out, { recursive: true });

// Copy app/ directory
const appSrc = join(here, 'app');
const appDest = join(out, 'app');
if (existsSync(appSrc)) {
  mkdirSync(appDest, { recursive: true });
  cpSync(appSrc, appDest, { recursive: true });
}

// Copy screenshots/ directory and validate
const screenshotsSrc = join(here, 'screenshots');
const screenshotsDest = join(out, 'screenshots');
mkdirSync(screenshotsDest, { recursive: true });

let screenshotCount = 0;
const maxScreenshots = 4;
const maxScreenshotBytes = 262144; // 256 KiB
const filenameRegex = /^[a-zA-Z0-9_\-\.]+$/;

if (existsSync(screenshotsSrc)) {
  const files = readdirSync(screenshotsSrc);
  for (const file of files) {
    if (!filenameRegex.test(file)) {
      console.error(`Error: Invalid screenshot filename "${file}". Only letters, digits, '.', '_', '-' allowed.`);
      process.exit(1);
    }
    const srcFilePath = join(screenshotsSrc, file);
    const stats = statSync(srcFilePath);
    if (stats.isFile()) {
      if (stats.size > maxScreenshotBytes) {
        console.error(`Error: Screenshot "${file}" exceeds 256 KiB limit (${stats.size} bytes).`);
        process.exit(1);
      }
      screenshotCount++;
    }
  }
  if (screenshotCount > maxScreenshots) {
    console.error(`Error: Too many screenshots (${screenshotCount}), maximum allowed is ${maxScreenshots}.`);
    process.exit(1);
  }
  cpSync(screenshotsSrc, screenshotsDest, { recursive: true });
}

// Validate app/ entry limits: <= 993 files/dirs and <= 16 MiB
let appFileCount = 0;
let appBytesTotal = 0;
const maxAppFiles = 993;
const maxAppBytes = 16777216; // 16 MiB

function countFiles(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    appFileCount++;
    if (appFileCount > maxAppFiles) {
      console.error(`Error: App exceeds maximum file/directory count of ${maxAppFiles}.`);
      process.exit(1);
    }
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      countFiles(fullPath);
    } else if (entry.isFile()) {
      const stats = statSync(fullPath);
      appBytesTotal += stats.size;
      if (appBytesTotal > maxAppBytes) {
        console.error(`Error: App exceeds maximum total size of 16 MiB.`);
        process.exit(1);
      }
    }
  }
}

if (existsSync(appDest)) {
  countFiles(appDest);
}

// Write dossier.json LAST after all validation and file copying is complete
const dossierPath = join(out, 'dossier.json');
const dossierContent = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: maxScreenshots, max_bytes: maxScreenshotBytes },
  app_max_files: maxAppFiles,
  app_max_bytes: maxAppBytes,
});

writeFileSync(dossierPath, dossierContent);
console.log('Build completed successfully. dossier.json written last.');

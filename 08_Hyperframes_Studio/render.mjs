#!/usr/bin/env node
/**
 * Hyperframes Studio — Headless Chromium + FFmpeg Render Pipeline
 *
 * Renders deterministic frame-by-frame MP4 videos from player.html using
 * Playwright Chromium and pipes PNG frames directly into FFmpeg.
 *
 * Usage:
 *   node render.mjs --scene HF-01 --aspect 9x16 --fps 30 --duration 8 --out output/HF-01_9x16.mp4
 *   node render.mjs --scene HF-01 --aspect 16x9 --fps 30 --duration 8 --audio narration.mp3 --out output/HF-01_16x9.mp4
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.gif': 'image/gif',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
};

const ASPECT_VIEWPORTS = {
  '9x16': { width: 1080, height: 1920 },
  '16x9': { width: 1920, height: 1080 },
};

function printUsage() {
  console.log(`
Hyperframes Studio Render Pipeline

Usage:
  node render.mjs [options]

Options:
  --scene <id>        Scene identifier passed to player.html (default: HF-01)
  --aspect <ratio>    Aspect ratio: 9x16 (1080x1920) or 16x9 (1920x1080) (default: 9x16)
  --fps <number>      Frames per second (default: 30)
  --duration <sec>    Duration in seconds (default: 8)
  --audio <path>      Optional audio file (.mp3, .wav, etc.) to mux with -c:a aac -shortest
  --out <path>        Output MP4 path (default: output/<scene>_<aspect>.mp4)
  -h, --help          Show this help message
`.trim());
}

function parseArgs(argv) {
  const args = {
    scene: 'HF-01',
    aspect: '9x16',
    fps: 30,
    duration: 8,
    audio: null,
    out: null,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const token = argv[i];
    if (token === '-h' || token === '--help') {
      printUsage();
      process.exit(0);
    }
    if (!token.startsWith('--')) {
      console.error(`[ERROR] Unexpected argument: ${token}`);
      printUsage();
      process.exit(1);
    }
    const key = token.slice(2);
    const value = argv[i + 1];
    if (value === undefined || value.startsWith('--')) {
      console.error(`[ERROR] Missing value for --${key}`);
      process.exit(1);
    }
    i += 1;

    switch (key) {
      case 'scene':
        args.scene = value;
        break;
      case 'aspect':
        args.aspect = value;
        break;
      case 'fps':
        args.fps = Number(value);
        break;
      case 'duration':
        args.duration = Number(value);
        break;
      case 'audio':
        args.audio = value;
        break;
      case 'out':
        args.out = value;
        break;
      default:
        console.error(`[ERROR] Unknown option: --${key}`);
        printUsage();
        process.exit(1);
    }
  }

  if (!ASPECT_VIEWPORTS[args.aspect]) {
    console.error(`[ERROR] Invalid --aspect "${args.aspect}". Supported values: 9x16, 16x9.`);
    process.exit(1);
  }
  if (!Number.isFinite(args.fps) || args.fps <= 0) {
    console.error(`[ERROR] Invalid --fps "${args.fps}". Must be a positive number.`);
    process.exit(1);
  }
  if (!Number.isFinite(args.duration) || args.duration <= 0) {
    console.error(`[ERROR] Invalid --duration "${args.duration}". Must be a positive number.`);
    process.exit(1);
  }

  if (!args.out) {
    args.out = path.join('output', `${args.scene}_${args.aspect}.mp4`);
  }

  return args;
}

async function resolveFfmpegBin() {
  const probe = spawnSync('ffmpeg', ['-version'], { stdio: 'ignore' });
  if (!probe.error && probe.status === 0) {
    return 'ffmpeg';
  }
  try {
    const mod = await import('ffmpeg-static');
    const bin = mod.default || mod;
    if (bin && fs.existsSync(bin)) {
      return bin;
    }
  } catch {
    // fallback failed
  }
  console.error(`
[ERROR] ffmpeg was not found on your PATH and ffmpeg-static is not installed.

Install locally in 08_Hyperframes_Studio:
  npm install ffmpeg-static
  node node_modules/ffmpeg-static/install.js
`.trim());
  process.exit(1);
}

async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch (err) {
    console.error(`
[ERROR] The "playwright" package is not installed or could not be resolved.

Install Playwright locally in 08_Hyperframes_Studio:
  npm init -y
  npm install playwright
  npx playwright install chromium

Underlying error: ${err?.message ?? err}
`.trim());
    process.exit(1);
  }
}

function startStaticServer(rootDir) {
  const resolvedRoot = path.resolve(rootDir);

  const server = http.createServer((req, res) => {
    try {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      let relPath = decodeURIComponent(reqUrl.pathname);
      if (relPath === '/') {
        relPath = '/player.html';
      }

      const fullPath = path.resolve(resolvedRoot, '.' + relPath);
      if (!fullPath.startsWith(resolvedRoot + path.sep) && fullPath !== resolvedRoot) {
        res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Forbidden');
        return;
      }

      if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end(`Not Found: ${relPath}`);
        return;
      }

      const ext = path.extname(fullPath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      res.writeHead(200, { 'Content-Type': contentType });
      fs.createReadStream(fullPath).pipe(res);
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(`Server error: ${err?.message ?? err}`);
    }
  });

  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const viewport = ASPECT_VIEWPORTS[opts.aspect];
  const totalFrames = Math.round(opts.duration * opts.fps);

  const outPath = path.isAbsolute(opts.out)
    ? opts.out
    : path.resolve(__dirname, opts.out);

  let audioPath = null;
  if (opts.audio) {
    audioPath = path.isAbsolute(opts.audio)
      ? opts.audio
      : path.resolve(process.cwd(), opts.audio);
    if (!fs.existsSync(audioPath)) {
      console.error(`[ERROR] Audio file not found: ${audioPath}`);
      process.exit(1);
    }
  }

  const ffmpegBin = await resolveFfmpegBin();
  const { chromium } = await loadPlaywright();

  fs.mkdirSync(path.dirname(outPath), { recursive: true });

  const { server, port } = await startStaticServer(__dirname);
  const url = `http://127.0.0.1:${port}/player.html?scene=${encodeURIComponent(opts.scene)}&aspect=${encodeURIComponent(opts.aspect)}`;

  let browser = null;
  let ffmpeg = null;

  try {
    console.log(`[Hyperframes] Scene: ${opts.scene} | Aspect: ${opts.aspect} (${viewport.width}x${viewport.height})`);
    console.log(`[Hyperframes] FPS: ${opts.fps} | Duration: ${opts.duration}s | Total frames: ${totalFrames}`);
    if (audioPath) {
      console.log(`[Hyperframes] Audio: ${audioPath}`);
    }
    console.log(`[Hyperframes] Output: ${outPath}`);

    try {
      browser = await chromium.launch({ headless: true });
    } catch (err) {
      console.error(`
[ERROR] Failed to launch Playwright Chromium.
If Chromium binaries are missing, run:
  npx playwright install chromium

Underlying error: ${err?.message ?? err}
`.trim());
      process.exit(1);
    }

    const page = await browser.newPage({
      viewport,
      deviceScaleFactor: 1,
    });

    page.on('pageerror', (err) => {
      console.error(`[Page Error] ${err.message}`);
    });

    await page.goto(url, { waitUntil: 'networkidle' });

    const hasSeek = await page.evaluate(() => typeof window.__seek === 'function');
    if (!hasSeek) {
      throw new Error(
        `window.__seek(t) was not found on ${url}. Ensure player.html exposes window.__seek(seconds).`
      );
    }

    const ffmpegArgs = [
      '-y',
      '-f', 'image2pipe',
      '-vcodec', 'png',
      '-r', String(opts.fps),
      '-i', '-',
    ];

    if (audioPath) {
      ffmpegArgs.push('-i', audioPath);
    }

    ffmpegArgs.push(
      '-c:v', 'libx264',
      '-pix_fmt', 'yuv420p',
      '-movflags', '+faststart'
    );

    if (audioPath) {
      ffmpegArgs.push('-c:a', 'aac', '-shortest');
    }

    ffmpegArgs.push(outPath);

    ffmpeg = spawn(ffmpegBin, ffmpegArgs, {
      stdio: ['pipe', 'ignore', 'pipe'],
    });

    let ffmpegStderr = '';
    ffmpeg.stderr.on('data', (chunk) => {
      ffmpegStderr += chunk.toString();
    });

    const ffmpegExit = new Promise((resolve, reject) => {
      ffmpeg.once('error', reject);
      ffmpeg.once('close', (code) => resolve(code));
    });

    const startTime = Date.now();
    for (let frame = 0; frame < totalFrames; frame += 1) {
      const t = frame / opts.fps;
      await page.evaluate((timeSec) => window.__seek(timeSec), t);
      const pngBuffer = await page.screenshot({ type: 'png' });

      if (!ffmpeg.stdin.write(pngBuffer)) {
        await new Promise((resolve) => ffmpeg.stdin.once('drain', resolve));
      }

      if ((frame + 1) % opts.fps === 0 || frame + 1 === totalFrames) {
        const pct = (((frame + 1) / totalFrames) * 100).toFixed(1);
        console.log(`[Hyperframes] Frame ${frame + 1}/${totalFrames} (${pct}%)`);
      }
    }

    ffmpeg.stdin.end();
    const exitCode = await ffmpegExit;
    if (exitCode !== 0) {
      throw new Error(`ffmpeg exited with code ${exitCode}:\n${ffmpegStderr}`);
    }

    const elapsedSec = ((Date.now() - startTime) / 1000).toFixed(2);
    console.log(`[Hyperframes] Done in ${elapsedSec}s -> ${outPath}`);
  } finally {
    if (browser) {
      await browser.close();
    }
    server.close();
  }
}

main().catch((err) => {
  console.error(`[ERROR] ${err?.message ?? err}`);
  process.exit(1);
});

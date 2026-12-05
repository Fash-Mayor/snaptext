import fs from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { chromium } from 'playwright';

const require = createRequire(import.meta.url);

const GRADIENTS = {
  'aurora': 'bg-aurora',
  'midnight-ocean': 'bg-midnight-ocean',
  'retro-sunset': 'bg-retro-sunset',
};

const FONTS = {
  'mono': 'font-mono',
  'sans': 'font-sans',
  'serif': 'font-serif',
};

const PADDINGS = {
  'compact': 'pad-compact',
  'standard': 'pad-standard',
  'cinematic': 'pad-cinematic',
};

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const key = argv[i];
    if (key.startsWith('--')) {
      const name = key.slice(2);
      const val = argv[i + 1] && !argv[i + 1].startsWith('--') ? argv[++i] : 'true';
      args[name] = val;
    }
  }
  return args;
}

function escapeHtml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function getInputText(args) {
  if (args.file) {
    return fs.readFile(path.resolve(args.file), 'utf8');
  }
  if (typeof args.text === 'string') {
    return args.text.replaceAll('\\n', '\n');
  }
  if (!process.stdin.isTTY) {
    const chunks = [];
    for await (const chunk of process.stdin) {
      chunks.push(chunk);
    }
    return Buffer.concat(chunks).toString('utf8');
  }
  return '';
}

async function main() {
  const args = parseArgs(process.argv);
  const rawText = await getInputText(args);
  const gradientClass = GRADIENTS[args.gradient] || GRADIENTS['aurora'];
  const fontClass = FONTS[args.font] || FONTS['mono'];
  const paddingClass = PADDINGS[args.padding] || PADDINGS['standard'];
  const outputPath = path.resolve(args.output || './snaptext-output.png');

  const htmlToImagePath = require.resolve('html-to-image/dist/html-to-image.js');
  const htmlToImageScript = await fs.readFile(htmlToImagePath, 'utf8');
  const safeScript = htmlToImageScript.replaceAll('</script>', '<\\/script>');
  const safeContent = escapeHtml(rawText || '// Your canvas is empty...');

  const html = `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      * { box-sizing: border-box; }
      body {
        margin: 0;
        background: #121212;
        display: inline-block;
      }
      #capture {
        width: 900px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        overflow: hidden;
      }
      .bg-aurora {
        background-image: linear-gradient(to top right, #FF9D72, #FFD700, #CCFFD9);
      }
      .bg-midnight-ocean {
        background-image: linear-gradient(to top left, #1A2980, #2193b0, #1A2980);
      }
      .bg-retro-sunset {
        background-image: radial-gradient(ellipse at top, #fde68a, #7c3aed, #0c4a6e);
      }
      .pad-compact { padding: 32px; }
      .pad-standard { padding: 64px; }
      .pad-cinematic { padding: 96px; }

      .window {
        width: 100%;
        background-color: rgba(30, 30, 30, 0.95);
        backdrop-filter: blur(4px);
        box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
        border-radius: 8px;
        overflow: hidden;
        border: 1px solid #333333;
      }
      .titlebar {
        height: 32px;
        background-color: #181818;
        padding: 0 16px;
        display: flex;
        align-items: center;
        gap: 8px;
        border-bottom: 1px solid #333333;
      }
      .dot { width: 12px; height: 12px; border-radius: 9999px; }
      .dot-red { background-color: #ff5f56; }
      .dot-yellow { background-color: #ffbd2e; }
      .dot-green { background-color: #27c93f; }

      .code-area {
        margin: 0;
        padding: 24px;
        font-size: 14px;
        line-height: 1.625;
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        color: #cccccc;
      }
      .font-mono {
        font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace;
      }
      .font-sans {
        font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      }
      .font-serif {
        font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
      }
    </style>
  </head>
  <body>
    <div id="capture" class="${gradientClass} ${paddingClass}">
      <div class="window">
        <div class="titlebar">
          <div class="dot dot-red"></div>
          <div class="dot dot-yellow"></div>
          <div class="dot dot-green"></div>
        </div>
        <pre class="code-area ${fontClass}">${safeContent}</pre>
      </div>
    </div>
    <script>${safeScript}</script>
  </body>
</html>`;

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
    await page.setContent(html, { waitUntil: 'domcontentloaded' });
    await page.evaluate(() => document.fonts.ready);

    const dataUrl = await page.evaluate(async () => {
      const node = document.getElementById('capture');
      return window.htmlToImage.toPng(node, {
        pixelRatio: 2,
        style: { transform: 'scale(1)' },
      });
    });

    const base64Data = dataUrl.replace(/^data:image\/png;base64,/, '');
    await fs.mkdir(path.dirname(outputPath), { recursive: true });
    await fs.writeFile(outputPath, Buffer.from(base64Data, 'base64'));
    console.log(outputPath);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
/**
 * Boda 360 — Cloudflare Tunnel & Unified Server Launcher
 *
 * 1. Automatically downloads the official Cloudflare Tunnel binary (`tools/cloudflared.exe`) if not present.
 * 2. Starts the Boda 360 backend + Customer Portal + Manufacturer Portal on port 3000 (if not already running).
 * 3. Launches a high-speed Cloudflare HTTPS Quick Tunnel (`https://*.trycloudflare.com`) with zero cold-start sleep,
 *    zero cross-domain popups, full WebSocket (`wss://`) streaming, and direct COM7 + HiveMQ Cellular MQTT support.
 * 4. Saves the active Cloudflare URLs to `CLOUDFLARE_LIVE_URLS.md` and `public/cloudflare-url.json`.
 */

const fs = require('fs');
const path = require('path');
const http = require('http');
const https = require('https');
const { spawn } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const TOOLS_DIR = path.join(ROOT, 'tools');
const CLOUDFLARED_EXE = path.join(TOOLS_DIR, 'cloudflared.exe');
const CLOUDFLARED_URL =
  'https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe';

function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    const request = (currentUrl) => {
      https
        .get(currentUrl, { headers: { 'User-Agent': 'Boda360-Cloudflare-Launcher' } }, (res) => {
          if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
            return request(res.headers.location);
          }
          if (res.statusCode !== 200) {
            return reject(new Error(`HTTP ${res.statusCode} downloading cloudflared`));
          }
          const file = fs.createWriteStream(dest);
          res.pipe(file);
          file.on('finish', () => file.close(resolve));
          file.on('error', reject);
        })
        .on('error', reject);
    };
    request(url);
  });
}

function isLocalServerRunning(port = 3000) {
  return new Promise((resolve) => {
    const req = http.get(`http://127.0.0.1:${port}/healthz`, { timeout: 1500 }, (res) => {
      resolve(res.statusCode === 200);
    });
    req.on('error', () => resolve(false));
    req.on('timeout', () => {
      req.destroy();
      resolve(false);
    });
  });
}

async function ensureCloudflaredBinary() {
  if (fs.existsSync(CLOUDFLARED_EXE) && fs.statSync(CLOUDFLARED_EXE).size > 5_000_000) {
    return CLOUDFLARED_EXE;
  }
  console.log('☁️  Downloading official Cloudflare Tunnel binary (cloudflared.exe)...');
  await downloadFile(CLOUDFLARED_URL, CLOUDFLARED_EXE);
  console.log('✅ Downloaded cloudflared.exe -> tools/cloudflared.exe');
  return CLOUDFLARED_EXE;
}

async function main() {
  const binPath = await ensureCloudflaredBinary();

  const alreadyUp = await isLocalServerRunning(3000);
  if (!alreadyUp) {
    console.log('🚀 Starting Boda 360 Unified Server on http://127.0.0.1:3000 ...');
    const backendServer = require('../backend/server');
    if (backendServer && typeof backendServer.start === 'function') {
      await backendServer.start();
    }
    await new Promise((r) => setTimeout(r, 1500));
  } else {
    console.log('✅ Boda 360 Server is already active on http://127.0.0.1:3000');
  }

  console.log('🌐 Launching Cloudflare Edge HTTPS Tunnel for http://127.0.0.1:3000 ...');
  const tunnelProc = spawn(
    binPath,
    ['tunnel', '--url', 'http://127.0.0.1:3000', '--no-autoupdate'],
    { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'] }
  );

  let recordedUrl = null;
  const handleOutput = (chunk) => {
    const text = chunk.toString();
    const match = text.match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/i);
    if (match && !recordedUrl) {
      recordedUrl = match[0];
      const info = {
        base_url: recordedUrl,
        landing_url: `${recordedUrl}/`,
        customer_portal_url: `${recordedUrl}/customer`,
        manufacturer_portal_url: `${recordedUrl}/manufacturer`,
        presentation_url: `${recordedUrl}/green-computing.html`,
        websocket_url: `${recordedUrl.replace(/^https:/i, 'wss:')}/ws/telemetry`,
        started_at: new Date().toISOString()
      };

      try {
        fs.writeFileSync(
          path.join(ROOT, 'public', 'cloudflare-url.json'),
          JSON.stringify(info, null, 2),
          'utf8'
        );
        fs.writeFileSync(
          path.join(ROOT, 'CLOUDFLARE_LIVE_URLS.md'),
          [
            '# ☁️ Boda 360 — Live Cloudflare Edge URLs',
            '',
            `- **Customer Tracking Portal:** ${info.customer_portal_url}`,
            `- **Landing & Login Gateway:** ${info.landing_url}`,
            `- **Manufacturer & OTA Portal:** ${info.manufacturer_portal_url}`,
            `- **Green Computing Presentation:** ${info.presentation_url}`,
            `- **Live WebSocket Stream:** \`${info.websocket_url}\``,
            '',
            `> Started at: \`${info.started_at}\` (Run \`npm run cloudflare\` anytime to launch)`
          ].join('\n'),
          'utf8'
        );
      } catch (_) {}

      console.log('\n================================================================');
      console.log('☁️  CLOUDFLARE HTTPS EDGE TUNNEL IS LIVE (ZERO SLEEP / INSTANT)');
      console.log(`🌟 Permanent Cloudflare App: https://boda360.akimronald.workers.dev/customer`);
      console.log(`🏍️  Customer Portal:         ${info.customer_portal_url}`);
      console.log(`🔐 Login Gateway:           ${info.landing_url}`);
      console.log(`🏭 Manufacturer Portal:     ${info.manufacturer_portal_url}`);
      console.log(`🌿 Green Presentation:      ${info.presentation_url}`);
      console.log('================================================================\n');

      // Sync active tunnel URL with permanent Cloudflare Worker (https://boda360.akimronald.workers.dev)
      fetch('https://boda360.akimronald.workers.dev/api/cloudflare/register-tunnel', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tunnel_url: recordedUrl })
      }).catch(() => {});
    }
  };

  tunnelProc.stdout.on('data', handleOutput);
  tunnelProc.stderr.on('data', handleOutput);
  tunnelProc.on('error', (err) => {
    console.error('❌ Cloudflare tunnel error:', err.message);
  });
}

main().catch((err) => {
  console.error('❌ Failed to start Cloudflare tunnel:', err.message);
  process.exit(1);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const app = fileURLToPath(new URL('../', import.meta.url));

async function withServer(run) {
  const child = spawn(process.execPath, ['server.mjs'], {cwd: app, env: {...process.env, PORT: '0', HOST: '127.0.0.1'}});
  try {
    const base = await new Promise((resolve, reject) => {
      child.stdout.on('data', chunk => { const match = String(chunk).match(/ready: (http:\/\/\S+)/); if (match) resolve(match[1]); });
      child.on('exit', code => reject(new Error('server exited ' + code)));
    });
    await run(base);
  } finally { child.kill(); }
}

test('the local server serves the app pages, privacy policy and support page, and nothing private', async () => {
  await withServer(async base => {
    for (const page of ['/', '/explore.html', '/saved.html', '/recent.html', '/privacy.html', '/support.html', '/src/legal.css']) {
      const response = await fetch(base + page);
      assert.equal(response.status, 200, page);
    }
    for (const page of ['/server.mjs', '/package.json', '/release/1.0/manifest.json', '/scripts/release-manifest.mjs']) {
      assert.equal((await fetch(base + page)).status, 404, page);
    }
  });
});

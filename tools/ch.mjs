// Shared Card Hedge client: paced under the key's rate limit, cached in /tmp/chcache (20 h), retries on 429/5xx.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
const HANDLE = process.env.CH_HANDLE || 'custom-cred:c1736a89-458a-47ee-b0ca-8f04b1eb8521@api.cardhedger.com';
const CACHE = '/tmp/chcache';
// 10 requests/minute on the current key tier. Set CH_GAP_MS lower once Card Hedge raises the limit.
const GAP_MS = Number(process.env.CH_GAP_MS || 6800), TTL_H = 20;
fs.mkdirSync(CACHE, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let last = 0;
export async function ch(p, body, method = 'POST') {
  const key = crypto.createHash('md5').update(p + JSON.stringify(body)).digest('hex');
  const f = path.join(CACHE, key + '.json');
  if (fs.existsSync(f) && Date.now() - fs.statSync(f).mtimeMs < TTL_H * 3600e3) return JSON.parse(fs.readFileSync(f, 'utf8'));
  for (let attempt = 0; attempt < 8; attempt++) {
    const wait = last + GAP_MS - Date.now(); if (wait > 0) await sleep(wait);
    last = Date.now();
    const url = 'https://api.cardhedger.com/v1/cards/' + p + (method === 'GET' && body ? '?' + new URLSearchParams(body) : '');
    const args = ['credentials', 'run', HANDLE, '--', 'curl', '-s', '-m', '40', '-w', '\n%{http_code}', '-X', method, url, '-H', 'Content-Type: application/json'];
    if (method === 'POST') args.push('-d', JSON.stringify(body));
    let out; try { out = execFileSync('pplx', args, { encoding: 'utf8', maxBuffer: 64e6 }); } catch (e) { out = '\n000'; }
    const i = out.lastIndexOf('\n'); const code = out.slice(i + 1).trim(), txt = out.slice(0, i);
    if (code === '429' || code === '000' || code.startsWith('5')) { await sleep(15000 * (attempt + 1)); continue; }
    let j = null; try { j = JSON.parse(txt); } catch (e) {}
    const res = { code: Number(code), body: j };
    fs.writeFileSync(f, JSON.stringify(res));
    return res;
  }
  throw new Error('Card Hedge kept refusing ' + p);
}


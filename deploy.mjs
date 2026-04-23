/**
 * deploy.mjs — Click Survivor GitHub + Vercel Deployment
 *
 * Usage:
 *   node deploy.mjs <GITHUB_TOKEN> [VERCEL_TOKEN]
 *
 * Vercel token is optional — if provided, triggers immediate deploy.
 * Get Vercel token: https://vercel.com/account/tokens
 */

const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const GITHUB_TOKEN = process.argv[2];
const VERCEL_TOKEN = process.argv[3];
const REPO_NAME = 'click-survivor';
const ORG = 'kukuxzhang'; // ← 改成你的 GitHub username

if (!GITHUB_TOKEN) {
  console.error('❌ Usage: node deploy.mjs <GITHUB_TOKEN> [VERCEL_TOKEN]');
  process.exit(1);
}

const WORKDIR = path.join(__dirname);

// Check git
try {
  execSync('git --version', { stdio: 'pipe' });
} catch {
  // Init git if not present
  execSync('git init', { cwd: WORKDIR, stdio: 'inherit' });
  console.log('✅ Git initialized');
}

// Configure git (anonymous until token is used)
execSync('git config user.email "deploy@lofp.io"', { cwd: WORKDIR, stdio: 'pipe' });
execSync('git config user.name "Deploy Bot"', { cwd: WORKDIR, stdio: 'pipe' });

// Add remote with token
const REMOTE_URL = `https://x-access-token:${GITHUB_TOKEN}@github.com/${ORG}/${REPO_NAME}.git`;
execSync(`git remote remove origin 2>nul; git remote add origin ${REMOTE_URL}`, { cwd: WORKDIR, stdio: 'pipe' });

console.log('🚀 Creating GitHub repo...');
// Create GitHub repo via API
const https = require('https');
const url = new URL(`https://api.github.com/user/repos`);
const payload = JSON.stringify({
  name: REPO_NAME,
  description: 'Click Survivor — H5 Survival Clicker Game',
  homepage: 'https://click-survivor.vercel.app',
  private: false,
  has_wiki: false,
  auto_init: false,
});
const options = {
  hostname: url.hostname,
  path: url.pathname,
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${GITHUB_TOKEN}`,
    'Accept': 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'Content-Type': 'application/json',
    'User-Agent': 'click-survivor-deploy',
    'Content-Length': Buffer.byteLength(payload),
  }
};
function apiRequest(opts, body) {
  return new Promise((resolve, reject) => {
    const req = https.request(opts, (res) => {
      let data = '';
      res.on('data', c => data += c);
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(JSON.parse(data));
        } else {
          reject(new Error(`GitHub API ${res.statusCode}: ${data}`));
        }
      });
    });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

async function deploy() {
  try {
    await apiRequest(options, payload);
    console.log('✅ GitHub repo created');
  } catch (e) {
    if (e.message.includes('already exists')) {
      console.log('ℹ️  Repo already exists, continuing...');
    } else {
      console.error('❌ GitHub repo creation failed:', e.message);
      process.exit(1);
    }
  }

  // Push to GitHub
  console.log('📤 Pushing code to GitHub...');
  try {
    execSync('git add -A && git commit -m "feat: initial click-survivor game" --allow-empty', { cwd: WORKDIR, stdio: 'pipe' });
  } catch {
    // already committed
  }
  try {
    execSync('git branch -M main', { cwd: WORKDIR, stdio: 'pipe' });
    execSync('git push -u origin main --force', { cwd: WORKDIR, stdio: 'inherit' });
    console.log('✅ Code pushed to GitHub');
  } catch (e) {
    console.error('❌ Git push failed:', e.message);
    process.exit(1);
  }

  // Deploy to Vercel
  if (VERCEL_TOKEN) {
    console.log('🚀 Deploying to Vercel...');
    const vcOptions = {
      hostname: 'api.vercel.com',
      path: '/v13/deployments',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${VERCEL_TOKEN}`,
        'Content-Type': 'application/json',
      }
    };
    const vcPayload = JSON.stringify({
      name: 'click-survivor',
      gitSource: {
        type: 'github',
        repo: `${ORG}/${REPO_NAME}`,
        branch: 'main',
        ref: 'main',
      },
      target: 'production',
    });
    try {
      const result = await apiRequest(vcOptions, vcPayload);
      console.log(`✅ Vercel deployment started: https://${result.url}`);
      console.log(`   Deployment URL: https://click-survivor.vercel.app`);
    } catch (e) {
      console.error('⚠️  Vercel deploy failed (check token):', e.message);
      console.log('👉  Manually import https://github.com/' + ORG + '/' + REPO_NAME + ' at vercel.com');
    }
  } else {
    console.log('⏭️  Skipping Vercel (no token provided)');
    console.log('👉  Go to https://vercel.com and import: https://github.com/' + ORG + '/' + REPO_NAME);
  }

  console.log('🎉 Done!');
  console.log('   GitHub: https://github.com/' + ORG + '/' + REPO_NAME);
}

deploy().catch(e => {
  console.error('❌ Fatal:', e.message);
  process.exit(1);
});

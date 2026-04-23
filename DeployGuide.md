# 🚀 Deploy to Fly.io — Step by Step

## Prerequisites
- [Fly CLI installed](https://fly.io/docs/flyctl/install/)
- [Fly.io account](https://fly.io) (free tier is enough)

---

## Step 1: Install Fly CLI

**Windows (PowerShell):**
```powershell
powershell -Command "irm https://fly.io/install.ps1 | iex"
```

**Mac/Linux:**
```bash
curl -L https://fly.io/install.sh | sh
```

---

## Step 2: Login

```bash
fly auth login
```

---

## Step 3: Launch the App

Navigate to your project folder and run:

```bash
cd C:\Users\xianyue.zhang\lobsterai\project\click-survivor

fly launch --no-deploy
```

Answer the prompts:
- **App name**: `click-survivor` (or your choice, must be unique)
- **Region**: choose closest to you (e.g., `singapore`, `tokyo`, `amsterdam`)
- **Deploy now**: `N` (we'll deploy manually)

---

## Step 4: Deploy

```bash
fly deploy
```

Wait ~30 seconds for the build to complete.

---

## Step 5: Open Your App

```bash
fly apps open
```

This opens your live app URL. You'll also see it at:
```
https://click-survivor.fly.dev
```

---

## Step 6: Custom Domain (Optional)

```bash
# Add a custom domain
fly certs create yourdomain.com

# Point your DNS to Fly
fly certs show yourdomain.com
```

---

## 🔄 Updating the Game

Edit `index.html`, then run:

```bash
fly deploy
```

---

## 📊 Fly.io Free Tier Limits
- 3 shared VMs (160 shared CPU, 256MB RAM each)
- 160GB bandwidth/month
- Enough for ~10,000 monthly active users

---

# 📱 Google Play — PWA Wrapper (BubbleWrap)

## What You Need
- Google Play Developer Account ($25 one-time)
- Node.js 18+
- PWABuilder CLI

---

## Step 1: Install BubbleWrap

```bash
npm install -g @anthropic-ai/pwabuilder-api 2>/dev/null || true
npm install -g pwabuilder
```

Or use the web: [pwabuilder.com](https://www.pwabuilder.com)

---

## Step 2: Generate Android Package

```bash
cd C:\Users\xianyue.zhang\lobsterai\project\click-survivor
pwabuilder https://click-survivor.fly.dev --platform android --out output --generate manifest
```

This creates an Android project in the `output/android` folder.

---

## Step 3: Build AAB

Open `output/android` in Android Studio, then:
1. **Build → Generate Signed Bundle → Android App Bundle**
2. Choose **Play Console** as destination
3. Create new keystore (save it — you'll need it for updates)
4. Fill in keystore password, alias, alias password
5. Click **Next → Create**

---

## Step 4: Upload to Play Console

1. Go to [play.google.com/console](https://play.google.com/console)
2. Create app → fill in store listing (title, description, screenshots)
3. Go to **Production → Create Release**
4. Upload the `.aab` file
5. Complete content rating questionnaire ($25 fee if first time)
6. Submit for review (usually 1-7 days)

---

## 📋 Store Listing Copy

**App Name**: Click Survivor  
**Short Description**: Tap to survive. Upgrade. Dominate.  
**Full Description**:
```
TAP TO ATTACK — SURVIVE THE WAVES

Click Survivor is a fast-paced survival clicker where every tap counts.
Battle through increasingly dangerous waves of enemies, collect gold,
and upgrade your hero to survive as long as possible.

⚔️ Easy to play, hard to master
⚔️ 3 upgrades per wave
⚔️ Infinite replayability
⚔️ Works offline (PWA)

Can you survive past Wave 50? Prove it.
```

**Category**: Games → Action → Casual

**Screenshots** (1080×1920):
1. Gameplay screenshot (wave 5-10)
2. Gameplay screenshot (wave 20-30)
3. Upgrade panel
4. Game over screen

---

## 💰 Adsterra Setup in Game

1. Sign up at [adsterra.com](https://adsterra.com)
2. Create a new site/app: `Click Survivor`
3. Copy your **Banner Ad Code** and **Interstitial Ad Code**
4. Paste them into `index.html` replacing the placeholder divs

For banner, replace the `#adsterraBanner` div with your iframe code.
For interstitial, replace the `showInterstitialAd()` function with your actual ad call.

---

## 🔗 Link-in-Bio Recommendation

Use **beacons.io** (free) — supports:
- Fly.io game link
- Google Play store link
- TikTok/Instagram/YouTube links

Point all socials to your beacons page → maximizes conversion.
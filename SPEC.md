# 🎮 CLICK SURVIVOR — H5 Survival Clicker

## 1. Project Overview
- **Type**: H5 browser game (single HTML file)
- **Core Loop**: Tap to attack enemies, survive as long as possible, upgrade between waves
- **Monetization**: Adsterra banners + interstitial ads
- **Deploy**: Fly.io → playable URL for TikTok bio link

---

## 2. Visual & Rendering

### Scene Setup
- Canvas 2D, responsive (fills viewport, max 480px width centered)
- Dark fantasy theme — black background, neon red/amber accents
- Pixel-art inspired aesthetic (drawn with canvas primitives, no external sprites)

### UI Elements
- **HP Bar** (top left, red)
- **Wave Counter** (top center)
- **Score / Gold** (top right)
- **Tap Zone** (center — the enemy)
- **Upgrade Panel** (bottom, slides up between waves)
- **Start Screen** / **Game Over Screen** (overlay)

### Color Palette
```
Background:   #0a0a0f
HP Red:       #ff3344
Gold/Amber:   #ffcc00
Enemy Glow:   #ff6600
UI Text:      #ffffff
Panel BG:    rgba(20,20,30,0.95)
Button Gold: #e8b84b
```

---

## 3. Game Mechanics

### Core Loop
1. Wave starts → enemy appears in center
2. Player TAPs the enemy to deal damage (1 tap = 1 hit)
3. Enemy HP depletes → at 0, enemy dies, gold dropped
4. Wave clears → upgrade shop appears (3 upgrades)
5. Next wave: enemy has more HP, faster attack
6. If enemy HP reaches player → game over

### Enemy Behavior
- Enemy attacks player every X seconds (speed increases per wave)
- Enemy damage = 5 + wave * 2
- Enemy HP = 20 + wave * 15

### Player Stats
- Player HP: 100 (fixed)
- Player deals 1 damage per tap (upgradeable)
- No movement — pure clicker

### Upgrades (between waves)
| Upgrade | Cost | Effect |
|---------|------|--------|
| Sharper Blade | 10g | +1 tap damage |
| Second Wind | 15g | +20 max HP |
| Quick Hands | 20g | -0.2s enemy attack interval |

### Scoring
- Gold per kill = wave number
- High score saved to localStorage

---

## 4. Ad Integration (Adsterra)

### Placement
- **Banner ad**: bottom of screen (320×50), always visible during gameplay
- **Interstitial ad**: shown every 3 waves (after upgrade shop closes)
- **Retry ad**: shown on game over screen before "Play Again" button

### Implementation
- Use Adsterra direct ad code (placeholder banner + interstitial tags)
- Wrap in try/catch so game works even if ads fail to load

---

## 5. Deployment (Fly.io)

### Files
- `index.html` — the complete game (single file)
- `Dockerfile` — serve static file
- `fly.toml` — Fly.io config

### Build Steps (for user)
```bash
# 1. Install Fly CLI
curl -L https://fly.io/install.sh | sh

# 2. Login
fly auth login

# 3. Launch (from project directory)
fly launch --no-deploy
fly deploy
fly apps open
```

---

## 6. TikTok Content Strategy

### Viral Hook (15-30s video)
- Start: show the game running, "Can you survive wave 50?"
- Middle: fast cuts of clicking, enemies dying, gold piling up
- End: show game over, "Link in bio — beat my score!"

### Video Specs
- 1080×1920 (9:16 vertical)
- Export as MP4, H.264
- Caption: "🔥 Tap to survive. Beat my wave 47 score!"

---

## 7. Google Play (PWA Wrapper)

### Approach
- Package as **Progressive Web App (PWA)**
- Use **Google Play App Signing** via Play Console
- Upload as **AAB** (Android App Bundle) using BubbleWrap or PWABuilder

### Steps
1. `npx pwabuilder` to generate Android package
2. Sign in Play Console, create app
3. Upload AAB, publish (takes 1-7 days)

---

## 8. Acceptance Criteria
- [x] Game loads and runs in browser
- [x] Tap/click deals damage to enemy
- [x] Wave system works
- [x] Upgrade shop functional (3 upgrades)
- [x] Game over + retry flow
- [x] Adsterra banner placeholder visible
- [x] Interstitial triggers every 3 waves + on game over
- [x] Mobile responsive (fills viewport, no zoom)
- [x] High score saved to localStorage
- [x] PWA-ready (single HTML file, works offline after first load)
- [ ] Fly.io deploy + working URL (needs user to run flyctl)
- [ ] Google Play PWA wrapper (needs BubbleWrap/PWABuilder step)

## 9. Adsterra Setup Instructions

Replace the `initAds()` function in index.html with your real Adsterra publisher code:

```javascript
// Get your ad code from: adsterra.com → Publisher → Get Code
function initAds() {
  // Example: replace innerHTML with your actual ad tag
  document.getElementById('adsterraBanner').innerHTML = 
    '<iframe src="YOUR_BANNER_URL_HERE" ...></iframe>';
}
```
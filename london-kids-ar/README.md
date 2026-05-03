# London Kids AR Preschool v2 — Realistic 3D AR

## 🔑 WHERE TO ADD YOUR API KEY

### Step 1 — Copy the env file
cp .env.example .env.local

### Step 2 — Edit .env.local
REACT_APP_OPENAI_API_KEY=sk-your-openai-key-here

### Step 3 — Restart
npm start

> Get a key at: https://platform.openai.com/api-keys
> Without a key: built-in lesson templates work automatically.

## Quick Start
npm install && npm start
# → http://localhost:3000

## HTTPS for phone AR (camera requires HTTPS)
npx ngrok http 3000
# Open the https:// URL on your phone

## Build & Deploy
npm run build
# → deploy build/ to Vercel / Netlify / GitHub Pages

## How the 3D AR works
- Layer 0: Live <video> camera feed (full screen)
- Layer 1: <model-viewer> transparent (Google's 3D engine, PBR rendering)
- Layer 2: UI controls
The 3D model floats over the camera — no surface needed.
Same models + same engine as Google Search "View in 3D".

## Gestures in AR camera
- Drag → rotate model
- Pinch → scale model
- Shutter → take AR photo
- Flip → switch camera
- Sound → play animal sound
- Info → show fun facts

## Content: 150+ items
Animals (16) ✓ 3D · Birds (5) ✓ 3D · Sea Life (5) ✓ 3D
Insects (4) ✓ 3D · Fruits (10) ✓ 3D · Vegetables (8) ✓ 3D
Space (6) · Vehicles (8) · Dinosaurs (4)
Numbers 1-10 · Shapes (8) · Alphabet A-Z (26)

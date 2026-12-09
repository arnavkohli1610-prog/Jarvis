# J.A.R.V.I.S. — your personal AI assistant

A holographic AI assistant web app. It installs on your iPad like a real app, with its own icon, full screen and offline loading.

## What's in this folder

| File | What it is |
|---|---|
| `index.html` | The whole app: HUD, chat, voice, vision, hand control, protocols, fabrication bay |
| `manifest.webmanifest` | Makes it installable (name, icon, full screen) |
| `sw.js` | Lets it open offline and load fast |
| `icons/` | App icons |


## Features at a glance

- **Grid workspace:** tap **+** to add widgets. Drag a widget by its title bar to move it, drag its corner (or use − / +) to resize, and × removes it. The layout is saved on the device.
- **The figure:** a particle bust of JARVIS that flows, follows your finger and pulses while speaking.
- **Document scanner:** live camera with auto document detection, auto-capture when held steady, perspective crop, Enhance / B&W, and multi-page PDF export.
- **Photo editor** (crop, rotate, filters, add to PDF, ask JARVIS), **3D model viewer** (GLB/OBJ/STL/PLY, e.g. LiDAR scans exported from Polycam, Scaniverse or 3D Scanner App), notes, music, Gmail.
- **Gmail:** needs a one-time Google Cloud OAuth Client ID (steps in Settings → Gmail).


- **Brains:** Claude (inside the Claude app), your Anthropic API key, or the **offline brain** (⚙ → Offline Brain), which runs free on the iPad after a one-time download. The offline brain needs iPadOS 26+ and is much less capable than Claude.
- **Knowledge Core** (KNOWLEDGE tab): an About-me box, standing rules, expert modes and project files. The most relevant files are sent with each question.
- **Conversations** (💬): multiple saved chats with search. Replies support formatting, tables and code blocks, plus Copy, Read aloud, Retry and STOP.
- **Live data:** weather (Open-Meteo, free), Wikipedia lookups (free), Apple Music search with 30-second previews and an Open button for the full song, and web search through your Anthropic API key (each search adds a small cost). These only work in your own app, not inside Claude.
- Fabrication Bay, Scan, Protocols, Systems, hand control, wake word, holographic keyboard, ElevenLabs voice, startup song.

## Put it online (free, about 5 minutes)

1. Sign in at **github.com** and tap **+ → New repository**. Name it `jarvis`, set it to **Public**, and create it.
2. Tap **Add file → Upload files**, then upload *everything in this folder*, including the `icons` folder. Commit.
3. Go to **Settings → Pages**, set **Source: Deploy from a branch**, set **Branch: main / (root)**, and save.
4. Wait about a minute. Your app is live at `https://YOUR-USERNAME.github.io/jarvis/`.

## Install it on your iPad

1. Open that link in **Safari**.
2. Tap **Share → Add to Home Screen → Add**.
3. Open **JARVIS** from your Home Screen. It runs full screen, like an app.
4. Tap **⚙** and paste your **Anthropic API key** (get one at console.anthropic.com). This is JARVIS's brain. API use is billed separately from a Claude subscription.
5. Optional: under ⚙, choose the **ElevenLabs** voice engine and paste your ElevenLabs key.
6. Tap **✋** for hand control and **WAKE** for "Jarvis…" voice activation, and allow the camera and microphone when asked.

Your keys, chats, tasks and memory are stored only in that browser on your iPad.

## Edit it with Claude later

**Option A: Claude edits GitHub directly (recommended)**
1. In claude.ai, go to **Settings → Connectors** and connect **GitHub**.
2. In any chat, say: *"Open my repo YOUR-USERNAME/jarvis and add ___ to JARVIS."*
3. Claude edits `index.html` and pushes the change. GitHub Pages updates in about a minute.
4. Reopen the app on your iPad. Pull down to refresh, or close and reopen it.

**Option B: upload and replace**
1. Upload `index.html` to a Claude chat and ask for the change.
2. Download the new `index.html` and upload it to your repo, replacing the old one.

## Inside Claude vs your own copy

| Feature | Inside Claude | Your hosted copy |
|---|---|---|
| AI brain | Claude (free with your plan) | Your Anthropic API key |
| Claude voice | ✓ | System voice / ElevenLabs |
| ElevenLabs voice | ✗ blocked | ✓ |
| Wake word + mic | ✗ on iPad | ✓ (Safari) |
| Hand control (camera) | ✗ blocked | ✓ |
| Vision scan, fabrication bay, protocols, keyboard | ✓ | ✓ |

**Tip:** if an update doesn't appear, open Safari's settings for the site and clear its data. Note that this also clears your saved keys.

## New in v8
- **Gesture engine v3**: close your fist twice to pause/resume gestures (camera stays on for Live explain), steadier cursor (One Euro smoothing, dead zone, dropout grace), pinch-hold quick menu, fist rotate on the brain and 3D models, two-hand zoom/rotate, thumbs up/down, three-finger focus, rock = House Party, both palms = show/hide brain, gesture guide (?), training and left-hand mode (Settings → Gesture control).
- **Live explain** (Scan tab): shows on screen what it is scanning and only scans items held in your hand.
- **New tabs**: Code playground (JS, Python, HTML), Lab (drone lift, projectile, orbit, pendulum simulators), Journal, and 3D model (last tab).
- **Neural core** can be removed (× on the panel) and restored (+ menu, quick menu, both palms, or "show the brain").
- **Voice-only mode** (VOICE button), focus spotlight, radial quick menu, Explain my screen (paste a screenshot).
- **Offline agent**: the on-device brain can now use tools (timers, tasks, weather, music, tabs, simulators, journal…). Optional Llama 3.1 8B "knowledge max" model for 16 GB iPads.

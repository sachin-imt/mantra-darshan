# Mantra Darshan

A privacy-first, mobile-first devotional chanting app (**44 deities**, **172 researched mantras**, **42 bundled devotional paintings** across **Hindu, Bhairav, Navagraha, and Tibetan/Buddhist** traditions).

- **Listens only when you tap** (*Begin Chant* / *Next Chant* or optional eyes-free double-tap / long-press), then shuts off every microphone track immediately (`Mic Off`).
- **Gradual dual-layer crossfade slideshow** with subtle Ken Burns drift, custom photo uploads (`IndexedDB`), custom deity creation, **Screen Wake Lock**, soft temple chime, and optional **108-bead Japa counter**.

## Run Locally with Free Offline Whisper (Mac)
```zsh
pip3 install --user faster-whisper
cd /Users/sachinsharma/.gemini/antigravity/scratch/mantra-darshan
node server.mjs
```
Open `http://127.0.0.1:8787`.

## Public Static Deployment (`dist/`)
The optimized, self-contained PWA bundle lives in `dist/` (all 42 paintings resized & optimized for fast mobile loading).

- **Vercel:** `cd dist && vercel --prod`
- **GitHub Pages:** push `dist/` to `gh-pages` branch or enable GitHub Pages on `main`
- **Note on voice recognition on public HTTPS:** Static hosts run the browser's built-in Speech API (plus optional user-supplied Gemini API key in **Settings**). For everyone to get Whisper-grade Sanskrit recognition without needing an API key, pair `dist/` with a hosted `whisper_worker.py` backend (e.g. Fly.io / Railway / Hugging Face Spaces) or in-browser Transformers.js Whisper.

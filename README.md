# Midnight Engine

The animation engine behind **[Midnight Case Club](https://midnightcaseclub.com)** — cinematic murder mysteries you solve on your phone.

It renders vertical (9:16) animated scenes that mix **2D cartoon characters drawn in code** with **3D sets built in Three.js**, lip-synced to voice lines, and exports them as MP4 for the app and for TikTok / Reels / Shorts.

## How it works

| Part | File | What it does |
|---|---|---|
| Characters | `chars.js` | Canvas 2D characters (big round head, pill body, outlined limbs). Expressions, arm poses, props (pocket watch, phone), outfits (coat, waistcoat, scarf, tie, glasses, beard), blinking, breathing and mouth shapes driven by a `talk` value. |
| 3D set | `bar3d.js` | The club's bar in Three.js: shelves of glowing bottles, pendant lamps, display case, stools, London-at-night window, fog, shadows, ACES tone mapping. |
| Scenes | `clips.html` | Each clip is a small timeline: camera move, cast, expressions, poses and which voice line drives each mouth. Exposes `window.frame(t)` so any moment can be rendered deterministically. |
| Lip-sync | `env.js` | Loudness envelope (30 fps) of every voice line, computed from the audio files. |
| Renderer | `render_clip.py` | Headless Chrome (Playwright) steps the clock frame by frame, then ffmpeg mixes voices and sound effects and encodes the MP4. |

## Run it

```bash
npm install            # three + fonts
python3 render_clip.py intro,reveal     # -> clips_out/*.mp4
STILLS="2.5" python3 render_clip.py oscar_1   # just a still frame
```

Voices are generated with ElevenLabs; audio files live in `audio/`.

## Characters (Case 0)

Nell Ashby (the club's founder), Oscar Bell (bartender), Priya Nair (journalist), Teddy Ashby (Nell's cousin).

---
Built by [@jonHMF17](https://github.com/jonHMF17) with Claude.

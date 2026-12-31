# Image manifest — what's in, what's still missing

**How it works:** any file sitting in `assets/` is copied to `dist/images/` at build time and used in place of the remote URL. Nothing else needs editing — drop the file in, run `node build.js`.

---

## Now supplied ✅

Cropped from the two photos you sent and already live in the build:

| File | Size | What it is | Where it appears |
|---|---|---|---|
| `max.jpg` | 900 × 1125 | Max, studio portrait | Homepage "Meet your coach", About story, author box on all 3 blog articles |
| `session.jpg` | 1500 × 1125 | Coach cueing a lift, both figures | Semi-private page, 1-on-1 page, About, Weight Loss page |
| `gym-tall.jpg` | 900 × 1125 | The training floor — rig, rope, barbells, whiteboard | "Where we train", About ("A private gym, not a gym floor") |
| `strength.jpg` | 1200 × 960 | Loaded barbell, ready to lift | Homepage "Strength and mobility", 1-on-1 and semi-private pages |
| `training.jpg` | 900 × 1125 | Coach and client, full length | Semi-private page, 1-on-1 hero, blog cards |

The site now has **no dependency on `solvehf.com.au`** for photography.

---

## Still outstanding

| File | Ratio | Min size | Why it can't be faked | Where the gap shows |
|---|---|---|---|---|
| `logo.svg` | vector | — | The current file still reads **"SOLVE HEALTH & FITNESS"** — wrong on every page since the rebrand. Right now the header falls back to a text wordmark. | Header + footer, every page |
| `mobility.jpg` | 5:4 | 1200 × 960 | Neither supplied photo shows mobility or range-of-motion work | Homepage "Training for Longevity" |
| `nutrition.jpg` | 4:5 | 900 × 1125 | Neither supplied photo shows food or a nutrition consult | Weight Loss page, blog cards |

Those two currently fall back to stock images. They render, but they're stock — and stock reads as stock on a local business page.

---

## Two things worth raising with Max

**1. The portrait is branded to another gym.** Max's shirt in the supplied photo carries a **"G·FITNESS"** logo, and the background is a corporate blue gradient that sits badly against the evergreen/ivory palette used everywhere else on the site. It's usable and it's live, but it's the one image on the site that visibly isn't Solve's. A replacement portrait — plain or on-location at Evexia, in an unbranded or Solve top — would fix both problems at once.

**2. One shoot closes everything.** An hour at Evexia gets the mobility and nutrition frames, a proper portrait, and real 1:3 semi-private shots to replace the generic ones. For a local business page, genuine photos of the actual room outperform stock on every axis — trust, dwell time, and the local-relevance signals Google reads.

---

## Format notes

- JPEG, quality ~80, under 300KB each. Don't upscale — a sharp 900px beats a soft 2000px.
- SVG for the logo. A PNG at 3× height works if there's no vector — name it `logo.png` and tell me.
- Filenames are case-sensitive and must match exactly.
- Anything missing renders as a branded placeholder naming what belongs there, so the page reads as pending rather than broken.

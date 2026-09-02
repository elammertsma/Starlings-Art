# flock-metrics: headless flock-shape measurements

Drives the real `starlings_gpu.html` in headless Chromium (SwiftShader, no GPU needed), pins the
bird count, steps the physics deterministically, reads the position/velocity textures back once
the flock has settled, and reports shape metrics plus screenshots. Built for the edge-sharpness
research in `docs/FLOCK_EDGES.md`; useful for any "does this knob change the flock?" question.

## Setup

- Node 18+ and Playwright with its Chromium: `npm i -D playwright && npx playwright install chromium`,
  or point `PLAYWRIGHT_DIR` at a global install.
- Nothing else. The page is served from a scratch folder with symlinks to `assets/vendor`.

## Run

```bash
cd tools/flock-metrics
node run.mjs --variant baseline --birds 2000 --settle 30 --sample 40
./sweep.sh 2000 3 30 40 baseline lit_kernel pairforce      # three lanes in parallel
node summarize.mjs b2000                                      # comparison table
node montage.mjs results/sheet.png shot_19.png results/b2000/baseline results/b2000/lit_kernel
```

Variants are constants-only text patches in `variants.mjs` (each must match exactly once, so a
renamed or retuned knob fails loudly). `STARLINGS_HTML=/path/to/page.html` measures a different
copy of the page.

Under SwiftShader on a 4-core box, 2,000 birds run at roughly a quarter of real time and 10,000
at about a tenth; three parallel lanes share the cores. Every rAF is exactly one 60 Hz physics
step (a virtual clock replaces `performance.now`), so results do not depend on wall-clock speed,
and the same `--seed` gives the same spawn and the same attractor schedule in every variant.

## Metrics (per sample; `result.json` keeps all samples and the median/IQR aggregate)

Screen space (what the eye sees; blur sigma is 1.5% of the viewport width):

- `edgeSharpness` = (R20 - R80) / R50, where R_x is the equivalent radius of the area where the
  blurred density exceeds x% of the interior density (80th percentile at bird positions). Lower
  is crisper. `edgeFloor` is what a perfectly hard edge would score at this blur.
- `edgeWidth / nn2Med` (the `edgeSp` column): edge width in median 2D neighbour spacings.
  Real flocks are of order 1-2; the shipped flock measures 20-30.
- `haloFrac`, `looseFrac`: birds sitting below 20% / 50% of the interior density (the wisps).
- `borderDensityRatio`: kNN density of the most one-sided neighbourhoods over the most surrounded
  ones. Real flocks are denser at the border (above 1).
- `roughness`: perimeter of the 50% contour over that of a disc of the same area.

3D: `nnMed`, `nnP10`, `nnP90` (nearest-neighbour distance), `nn7Med`, `r50`/`r90` (distance to
centroid), `polarization` (real flocks 0.96-0.99) and its temporal std, `localAlignment`,
`components` (sub-flocks holding at least 2% of the birds, link distance 2.5x `nnMed`),
`strayFrac` (nearest neighbour beyond 3x `nnMed`), `speedNormP50` (position in the speed band,
live app sits near 0.47), `shape3D` (principal std devs).

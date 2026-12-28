# Testing and inspection tools

The simulation runs entirely on the GPU, so almost nothing about it can be checked by reading
the code. These tools exist to make claims about it *checkable*: they replay the shipped maths
on the shipped mesh, sweep the geometry for broken states, photograph the running sim, and read
per-bird state back off the GPU while it flies.

Everything lives in [`tools/`](../tools). **Extend them.** They are working instruments, not a
frozen suite — when you change behaviour, add the pose, the statistic or the variant that shows
whether the change did what you intended, and commit that alongside the change. Several numbers
quoted in [WING_MORPHING.md](WING_MORPHING.md) exist only because a tool here was widened to
measure them.

Everything writes to `temp/` (gitignored). Scratch copies of the sim go to `public/_m_*.html`
(also gitignored).

---

## The four tools

| Tool | Answers | Needs a server? |
|---|---|---|
| `tools/verify-poses.js` | Is the wing geometry still valid, and do the poses hit their targets? | no |
| `tools/render-poses.js` | What does the bird actually look like in pose X? | no |
| `tools/shoot.js` | What does the running sim look like right now? | yes |
| `tools/measure-live.js` | What is the flock *actually doing*, in numbers? | yes |

The two that need a server need `npm run web` running in another terminal.

### `verify-poses.js` — geometry invariants and pose targets

```bash
npm run tools:verify
node tools/verify-poses.js --solve     # also solve the span multipliers for their targets
```

Sweeps all four pose weights *in combination* and checks two invariants — the wing outline never
self-intersects, and no pose draws wider than a fully spread wing — then compares each pose's
span ratio against its measured-bird target. Exits non-zero on failure, so it can gate a change.

**Run it after any change to the rig**: the wrist position, the hand-weight band, the shoulder
weighting, any `MORPH_*` angle. Those numbers all move together — pinning the shoulder once
moved the safe hand cap from 60° to 45° and shifted both span multipliers. `--solve` prints the
multipliers that would put each pose back on target, which is how they were last retuned.

The failures live in the **compositions**, not the individual poses: the per-pose table was
entirely correct at a point when 23% of composed poses were rendering inside-out.

### `render-poses.js` — see the bird

```bash
npm run tools:poses                                  # one wingbeat, frontal + angled
node tools/render-poses.js --set=flight              # glide / fast glide / dive / flare / bank
node tools/render-poses.js --views=top,side,front
node tools/render-poses.js --out=temp/w.svg --png=temp/w.png
```

Builds the mesh by calling the sim's own `buildBirdMeshData()`, poses it through
`tools/lib/pose-model.js`, and draws orthographic panels (front / top / side / angled) as SVG,
rasterized to PNG. Prints each pose's arm angle, hinge angle and flex weight next to the figure.

Add a set to the file when you need to see something new — that is the intended way to use it.

### `shoot.js` — photograph the running sim

```bash
npm run tools:shot                                   # the sim, 20s of virtual time
node tools/shoot.js --big --seconds=25               # few, large birds, close to camera
node tools/shoot.js --url=file:///C:/path/fig.svg --size=1400x900 --seconds=0
```

Headless Chrome with SwiftShader, so it works without a GPU. **`--big` is usually what you
want**: individual birds are a few pixels across at normal settings, and `--big` writes a
scratch copy with the birds enlarged and the flock pulled up to the camera so wing shape is
actually visible.

It rebuilds `dist/` first, because **the dev server serves `dist/`, not `public/`** — a stale
build once cost an afternoon of screenshots of code that was no longer running.

### `measure-live.js` — what the flock is doing

```bash
npm run tools:measure                                        # 60s of the current build
node tools/measure-live.js --seconds=120 --birds=4000
node tools/measure-live.js --variants=tools/variants.example.js   # A/B one knob at a time
```

Opens a **visible** browser, runs the sim for real, and reads the position and velocity compute
textures back per frame. Reports, per 5-second bucket:

| Column | Meaning |
|---|---|
| `flip%` | share of samples where a bird **reversed** its turn direction — smooth flight is a few percent; the jittery build measured 29% |
| `bank°`, `p90°` | mean and 90th-percentile bank angle |
| `brake`, `p95` | the flare signal that drives the flare pose: commanded braking plus gravity's share |
| `sn p10/p50/p90` | where the flock sits within its own speed band (clamped at 1, so it cannot see a burst) |
| `burst%` | share of birds above the **cruise** cap — the `BURST_CEILING` being spent |
| `mph mean/p99/max` | measured airspeed in real units, via the sim's own `metresPerUnit()` |

`mph` is a real measurement, not the model readout in the debug panel: it converts each
sampled bird's speed through the scale the bank calibration fixes (see `metresPerUnit()` in
the sim). Use it to check that a change to the speed model moved what you meant it to —
a burst ceiling should move `burst%` and `mph max` and leave `mph mean` alone.

A variants file (see [`tools/variants.example.js`](../tools/variants.example.js)) turns this into
an A/B rig: each entry is a patch applied to a scratch copy of the sim. **Change one knob per
variant.** The jitter hunt compared five and found four made no difference while one accounted
for nearly all of it — only visible because they were isolated.

Give it enough time. A cold start goes live at 250 birds (`STARTING_BIRDS`) and grows from there
while they fade in over `START_REVEAL_SECONDS`, its first few seconds are the start-up cluster
relaxing, and a count change through the slider or the frame-rate governor still ramps the bird
count - all read worse than the settled state.

**If Chrome will not start**, pass its flags through `STARLINGS_CHROME_FLAGS` rather than
editing the tool — a container running as root needs `--no-sandbox`, a machine with no GPU
needs the SwiftShader trio:

```bash
CHROME_PATH=/path/to/chrome \
STARLINGS_CHROME_FLAGS='--no-sandbox --enable-unsafe-swiftshader --use-gl=angle --use-angle=swiftshader' \
npm run tools:measure
```

Software rendering is a last resort for this tool specifically: it runs the flock at a few
frames a second, which is the slow-clock regime rule 2 below warns about. Treat what it
prints as an A/B between two builds, never as an absolute number.

---

### `flock-metrics/` — shape of the whole flock, offline

`npm run tools:flock -- --variant baseline --birds 2000` runs the page headless under SwiftShader
with a virtual clock (every frame is exactly one physics step, so results do not depend on the
machine), pins the bird count, and reads the flock back once it has settled: edge sharpness,
halo fraction, border/interior density ratio, nearest-neighbour distance, polarisation,
sub-flocks and strays, with screenshots. Variants are constants-only patches in
`tools/flock-metrics/variants.mjs`, so a whole knob sweep runs unattended (`sweep.sh`) and
`summarize.mjs` tabulates it. Built for the edge-sharpness research in
[FLOCK_EDGES.md](FLOCK_EDGES.md); see `tools/flock-metrics/README.md` for the metric definitions.

`flock-metrics/coldstart.mjs` watches a cold start itself: it holds the virtual clock so samples land
at exact times after the go-live, and reports how organised the flock is at each as it fades in and
grows, for any starting count, flock and device. **Measure with `--pivot screen`** unless you mean
otherwise: what a visitor gets is a flock tuned against the screen's pretty count, and a small flock
behaves very differently against that than against its own count. `flock-metrics/probe.mjs` checks
the page's device probe (`DEVICE_PROBE`): the probe times real frames, which SwiftShader cannot stand
in for, so this tool describes a device by a frame-cost model, patches the probe's timer to return
it, and runs everything else for real - the tiers it steps through (each a live switch, timed in
turn), and the cap it sets when even Low cannot fly the pretty flock. Both are in `tools/flock-metrics/README.md`, with what they
found. The harness loads pages with `?probe=0` unless a tool asks for the probe, so the other tools
keep their deterministic spawn.

`flock-metrics/room.mjs` reports how much of the flock is off screen on a given device, past which
edge, and where in its box it flies. Run it before and after any change to the box
(`BOUNDARY_*`) or the camera.

`flock-metrics/passes.mjs` answers **where a frame's time goes on a device with no GPU**. It is the
one tool that runs the page in real time, with the tiers as shipped, and it prints
`starlingsDebug.profile()`: every pass of the frame in milliseconds, each made to finish by reading a
pixel of its target back. The same call works on any device from a DevTools console
(`console.table((await starlingsDebug.profile()).passes)`), which is how to profile a phone or an
Android TV. Read a GPU's numbers as shares, not as a sum: the readbacks make the page and the GPU
take turns where the loop overlaps them.

`flock-metrics/distraction.mjs` answers the one question about a distracted bird that reading the
code cannot: **does an initiator fly where it was told?** The bank split resolves a steering
command in the bird's own frame — the sideways part becomes a roll, lagged by
`BANK_ROLL_IN_TIME`; the vertical part is applied with no lag at all — so the two halves of a
commanded heading are delivered at very different rates and the split has to be measured.

```bash
cd tools/flock-metrics
node distraction.mjs --azoff 170            # the geometry with the least turn authority
node distraction.mjs --mode flock --snaps 10   # the flock's own pitch, as the yardstick
```

**Always read an initiator against its control.** The tool tracks an undistracted bird over the
same window for every kick, because the flock has vertical churn of its own and an initiator's
pitch in isolation says nothing. That control is what showed the initiators were *not* pitching
more than their neighbours — the horizontal turn was simply missing.

## Five rules that are easy to get wrong

**1. `tools/lib/pose-model.js` is a hand-transcribed mirror of the shaders. Update it in the
same commit as `birdPoseFS` or `birdVS`.** Constants flow through automatically — they are
scraped from the source — but the *formulas* do not. A stale mirror does not error; it produces
confident, wrong figures. The section comments in that file name the shader block each part
mirrors so the two can be diffed by eye.

**2a. `?timescale` changes what a second means.** Anything measured in wall-clock — propagation
speed, reaction delay, wingbeat frequency — is multiplied by it. `window.starlingsDebug` exposes
both clocks (`physicsStepMs` is real ms between steps, `simStepMs` is how much simulated time a
step is worth) plus `timeScale`; pick the one your measurement means. They are equal at the
default of 1.0.

**2. Measure only in real time.** Driving the sim with a pumped or faked clock — stepping
`animate()` by hand, or a virtual-time budget — collapses the flock onto its speed floor and
makes every speed-dependent number look mistuned. That artifact once shipped a miscalibrated
wing fold: measured under a pumped clock the flock appeared to sit at 5% of its speed band; live,
the median is ~0.29–0.47. `measure-live.js` deliberately opens a visible window for this reason.
(`shoot.js` uses virtual time, which is fine — a still frame has no distribution to distort.)

**3. The server serves `dist/`.** Editing `starlings_gpu.html` changes nothing you can see until
`node scripts/build-web.js` runs. `shoot.js` and `measure-live.js` do it for you; if you point a
browser at `localhost:8080` yourself, do it manually.

**4. SwiftShader computes `sin` exactly; a real GPU does not.** A GPU evaluates `sin(x)` by
wrapping `x` to whole turns in fp32 first, so a large argument keeps only its top few bits. The
classic `fract(sin(id * 12.9898) * 43758.5453)` hash on a spawn ID therefore collapses on hardware:
emulated, birds 40,000-65,535 got 61 distinct wingbeat phases between them - crowds of hundreds
beating and resting in lockstep - and the birds parked past the live count landed on 33 donors
instead of ~4,000. Every headless run, on SwiftShader, looks fine either way. Key per-bird
randomness off `idHash` (`ID_HASH_GLSL` in the sim) or keep the argument small the way the velocity
shader's `idSeed` does. To see what hardware would, wrap the argument the way its GPU does in a
scratch copy: `sin(fract(x * 0.15915494) * 6.2831853)`.

**5. A sampler must be highp, or a phone reads the texture at half precision.** GLSL ES's default for a
sampler is lowp, and a texture lookup returns values at its sampler's precision. three r128, which the
page ran on up to 0.70.0, headed a shader with precision statements for float and int only, so its
samplers kept that default. SwiftShader and desktop GPUs
compute everything at fp32 whatever the qualifier says, so no headless run and no PC, Chrome's mobile
emulation included, ever shows it. An Adreno 740 takes it literally: it read the RGBA32F flock state
at half precision, which holds whole numbers exactly only to 2,048 and nothing past 65,504. Spawn IDs
above 2,048 rounded onto their neighbours, so `?debug`'s FLOCK row counted exactly as many unique
birds as there are half-precision values below the count (4,231 of 9,269). At the cap every ID past
65,504, the parked tail included, saturated to bird #65504: tens of thousands of copies parked on one
donor, bursting out as one tight clump with their wings beating in step.
The page added the statements itself then. three r188 heads every ShaderMaterial with
`precision highp sampler2D` and the other sampler types, so no shader here has to; a
RawShaderMaterial, which gets no heading, would. `?debug`'s PRECISION row still measures what the
device does with them (`samplers: ours exact`). To see what such
a GPU does, round every texture read in a scratch copy, right after three's `precision highp int;`
line:

```glsl
vec4 _h16(vec4 v) {
    v = clamp(v, -65504.0, 65504.0);
    return vec4(unpackHalf2x16(packHalf2x16(v.xy)), unpackHalf2x16(packHalf2x16(v.zw)));
}
#define texture(s, c) _h16(texture(s, c))
#define texelFetch(s, c, l) _h16(texelFetch(s, c, l))
```

On a device, `?debug` checks it. PRECISION reads a float texture back the way the position and
velocity shaders read the flock (`texture2D` at texel centres): through a sampler declared the way
ours are, which has to read `ours exact`, and through an explicitly lowp one for comparison, where
`lowp 2049 -> 2048` means the GPU reads a lowp sampler at half precision. Read with `texelFetch`
instead, a lowp sampler came back exact on the same Adreno 740 that rounded the flock, so the probe
reads the way the flock is read. FLOCK checks that every live spawn ID is present once (`dup`,
`lost`), finite, and inside the draw, and names the most-copied bird: duplicates from `#2048` up are
IDs read at half precision.

---

## How they are built

`tools/lib/` holds the shared pieces, so the tools cannot disagree with each other:

- **`sim-source.js`** — scrapes constants out of the config block and *calls* the sim's own
  `buildBirdMeshData()`. Nothing here hard-codes a tunable. Ask for the constants you depend on
  by name (`constants(['MORPH_WRIST_X', ...])`) and it throws if one was renamed, which is what
  turns a silent drift into a loud failure.
- **`pose-model.js`** — the shader mirror (see rule 1).
- **`draw.js`** — orthographic projection, flat shading, SVG grid layout, Chrome rasterizing.
  Finds Chrome automatically; override with `CHROME_PATH`.
- **`live.js`** — the in-page recorder snippet, variant building, and a small DevTools-protocol
  client. Add fields to the recorder when you need a new statistic.

Adding a tool is usually thirty lines on top of these — the pose sweeps, the figures in
WING_MORPHING.md and the jitter attribution were all built this way.

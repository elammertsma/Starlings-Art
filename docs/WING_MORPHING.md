# Wing morphing

How a bird in the flock changes wing shape with what it is doing, and where each number comes
from. Everything here is implemented in `starlings_gpu.html`: the constants in the `== Wing
morphing ==` config block, the rig tag baked in the *Create Bird Geometry* section, and the morph
block in the bird vertex shader.

Abbreviations: **LE** leading edge, **TE** trailing edge, **AR** aspect ratio, **span ratio** the
projected wingspan as a fraction of a fully spread wing (b).

## The rig

The wing is **not** a set of pre-modelled shapes. It is one outline — the same seven points that
define the mesh — driven by **two hinges**, matching the way a real wing folds ("primarily through
handwing sweeping and arm flexion"):

| Hinge | Pivot | Affects |
|---|---|---|
| **Wrist (chordwise)** | `MORPH_WRIST_X/Z`, on the leading edge | sweeps the hand fore/aft in the wing plane, weighted by the per-vertex rig tag |
| **Wrist (flap)** | the same wrist, hinge line running straight back along the chord | bends the hand OUT of the arm's plane during the beat — see *The flap-hinge* below |
| **Shoulder** | the wing root | the whole wing — the main flap stroke pivots here (the humerus drives the beat), carrying the already-rotated hand |

**The wrist sits at ~28% along the wing from the body** (`MORPH_WRIST_X` = 1.35 of the 0.3→4.0
wing). Anchor: the standard ringing "wing length" is measured *from the carpal joint* to the
longest primary tip — 11.8–13.8 cm in a starling — against a body-to-tip wing of ~17.5 cm,
placing the joint at 27–31%; flight photos read the same (the leading-edge kink and the alula sit
about a quarter of the way out). It was first modelled at 39%, which read as a hand-heavy wing.
Moving it required re-solving `MORPH_FOLD_SPAN`/`MORPH_FLEX_SPAN` (the longer hand folds more
per degree) so every pose still hits its literature target.

**The shoulder stays attached.** The in-plane arm rotation, span scale and protraction fade in
from the body side (`armW`, zero at the root, full by mid-arm), because rotating the whole wing
about the mid-chord pivot slid the root off the flank — visibly detached in the dive fold.
Pinning the root changed the safety envelope: the self-intersection sweep re-run with `armW`
inverts from 45° of composed hand sweep, so **`MORPH_HAND_MAX` = 42** (was 50), and the span
multipliers were re-solved at that cap (`MORPH_FLEX_SPAN` 0.61 → span ratio 0.41; since re-solved to 0.48 for the 34°/10° upstroke sweep,
`MORPH_FOLD_SPAN` 1.08 → 0.72). **Any change to the rig weights requires re-running both the
sweep and the span solves** — every one of these numbers moved when `armW` landed.

Each vertex carries an `aRig` attribute: `.x` is its hand weight (0 on the arm, 1 out past the
wrist, smooth across `MORPH_HAND_LO..HI`), `.y` marks a wing vertex and `.z` a tail vertex. It is a
baked attribute rather than something inferred from position because the tail's corners reach
`|x| = 0.6`, well past the body — `|x|` alone cannot tell a tail vertex from a wing one. The
attribute is shared by every instance, so it costs ~1.7 KB for the whole flock.

A pose is therefore just a handful of scalars — hand angle, arm angle, span scale, protraction,
tail width — which means **poses compose**: a fast bird that is also banking gets the fold *and*
the turn asymmetry, with no combinatorial blending.

## The four pose weights

| Weight | Driven by | Needs state? |
|---|---|---|
| `wFold` | airspeed, normalised into the flock's min/max band, and shown only in an unpowered descent (guardrail 4) | no |
| `wFlex` | the warped stroke phase — peaked just past mid-upstroke (see guardrail 1b) | no |
| `wFlare` | `flare`, decoded from `velocity.w`: commanded braking plus gravity's share ("The beat") | **yes**, eased over `MORPH_BLEND_TIME` |
| `asym` | `banking`, signed | no (already eased at `BANK_ROLL_TIME`) |

Three of the four ride quantities that are already continuous, so they blend for free. Only the
flare can change abruptly (a hard deceleration command), so the velocity shader normalises the
command against the same deceleration cap the speed model uses, adds gravity's share, eases the
result over `MORPH_BLEND_TIME` (0.2 s), and packs it back into `velocity.w` — the only per-bird state that persists between steps.

### The `velocity.w` packing

Banking lives in the sub-5 residue; flags are multiples of 5. The field is now:

```
k = round((longSm + 1) * 23)          // signed flare/push field, 47 levels over [-1, 1], zero exact
  + 47 * round(isFlapping * 16)       // eased isFlapping, 17 levels over [0, 1]
packed = banking + sign(banking) * 5 * k
```

`longSm` is +1 at full flare (the wings must hold the bird back) and −1 at full push (the wings must
drive it forward); see "The beat" for how it is built. `isFlapping` (0 = wings held still, 1 =
beating) is the output of `flapDrive()`, the GLSL function the velocity and pose shaders share
(`FLAP_DRIVE_GLSL`): the burst-and-pause cycle, the demand terms and every relief in "The beat".
Read raw it could cross half its range inside one beat, so the velocity shader eases it over
`FLAP_EASE_TIME` (0.2 s, about two beats) and the pose shader reads the eased value; the pose
shader still calls `flapDrive()` for `demand`. Both fields are eased by `easeLevels()`: the
exponential's increment is rounded to whole levels at random in proportion to its fraction, so a
field moves at the exponential's rate at any step length (and so at any speed-slider setting) and
cannot stall on the quantisation.

Worst case `|w| ≈ 3990`. The compute textures are **32-bit float** (`GPUComputationRenderer` line
106), so the banking residue still resolves to ~2.4e-4 rad. **This packing would not survive a
half-float target** — if that ever changes, the flare/push field is the first thing to break.

## The poses, and the measurements behind them

Verified by replaying the shipped shader maths on the shipped mesh — `npm run tools:verify`
checks these continuously, `npm run tools:poses -- --set=flight` draws them. See
[TESTING.md](TESTING.md).


| Pose | span ratio | LE sweep | tail | Literature |
|---|---|---|---|---|
| Glide (slow) | 1.00 | 9° | 1.0× | full spread is the *slow*-glide posture |
| Fast glide | 0.92 | 28° | 0.7× | goshawk −2.0% span, −4.6° sweep per m/s |
| Dive / deep fold | 0.72 | 48° | 0.18× | jackdaw span 0.90→0.75 b; swift sweep 5°→50° |
| Flare / brake | 0.98 | **−13°** (forward) | 1.9× | wrists sweep forward, shoulders protract, tail fans |
| Flap — upstroke flex | 0.41 | 53° | 1.0× | passerine span ratio 0.35–0.45 |
| Banked turn | 1.00 | asymmetric | 1.0× | outer wing forward, inner wing back |
| fold + flex (composed) | 0.34 | 50° (capped) | 0.15× | — |

**Invariant: the wing outline must never self-intersect.** The pose weights *add*, so a fast bird
on the upstroke asks for `MORPH_FOLD_HAND + MORPH_FLEX_HAND` = 95&deg; of hand sweep. Past about
53&deg; the outline crosses itself — `midTE` has hand weight 1.0 and swings fully while `kinkTE` has
0.26 and barely moves — and the fan triangles flip, which under `DoubleSide` renders as a dark patch
blinking on every wingbeat. Measured over 54,756 pose combinations: **23% inverted uncapped**
(flex plus a little turn asymmetry is already enough), **zero** at 52&deg; or below.
`MORPH_HAND_MAX` caps it at 50&deg;, which is the deepest angle any single pose asks for, so every
pose is unchanged on its own and only compositions saturate. The depth of a composed fold is carried
by `MORPH_*_SPAN` instead, which multiplies and therefore cannot invert. **Verify poses in
combination, not just in isolation** — the per-pose table above was all correct while this was broken.

**Invariant: no pose may exceed span 1.00.** Maximum span is a hard anatomical limit, and 4.0 is
not cosmetic here — `BIRD_WINGSPAN_HALF` and every flocking radius are measured against it, so a
bird must never draw wider than it collides. Swinging the hand *forward* about a wrist that sits
ahead of the tip can push a vertex a hair past 4.0, so the shader clamps to `MORPH_SPAN_MAX`.

## Four things the literature corrected

Guardrail notes. These were all modelled the other way round at first; do not re-introduce them.

1. **Flexion is on the UPSTROKE, not the downstroke.** The downstroke is the *most extended*
   posture — force scales with span and area, so the force stroke is the spread stroke. The wing
   folds on the way up so it does not make negative lift. Modelling a "slight bend for more force"
   on the downstroke inflates the wing exactly when it should be widest.
1b. **...and the fold follows STROKE PHASE, not wing height.** The first implementation drove
   `wFlex` off the wave's *value*, which made the wing equally folded in late upstroke and early
   downstroke — no bird does that. The digitised span-vs-phase trace (Rosén et al. 2004, thrush
   nightingale at 10 m/s) reads, as fraction of full extension: **0.83 at the top reversal**,
   0.96–1.00 through the whole downstroke, 0.97 at the bottom, **minimum 0.34 just past
   mid-upstroke**. So the early downstroke is a fully extended wing angled upward, the top
   reversal is the classic raised V (~4/5 spread, still opening), and the tuck lives on the
   upstroke, lagging slightly. `wFlex = 1 − smoothstep(FLAP_FLEX_HOLD, FLAP_FLEX_HALF, |θ − FLAP_FLEX_LAG|)`
   reads 0.00 at the bottom reversal, 1.00 through the mid-upstroke pause and 0.31 at the top
   (span 0.80, inside the trace's 0.74–0.90). It replaced `pow(cos, 0.6)`, which fit the same
   numbers but started and ended with an infinite slope: the hand whipped back at the bottom of
   the stroke and forward again at the top. Corroborated by the
   house martin's mid-upstroke "pause", the zebra finch's extension-velocity peak at the
   upstroke→downstroke transition, and bird-mimicking robot schedules (Johansson 2024).
2. **Turning birds show no span asymmetry.** Measured pigeon turns found no contralateral
   difference in wing length, area, angle of attack or amplitude. The real signature is the *outer*
   wing sweeping forward and the inner tracking more laterally. The familiar murmuration "flash" is
   the `cos(bank)` foreshortening of **both** wings, which the render frame's roll already produces
   for free — it is not a lopsided wing.
3. **The body banks fully; it is the head that stays level.** Pigeons roll the torso 77° net
   through a 90° turn. What reads as "the body stays level" in photographs is cervical
   stabilisation of the head. Do not flatten the body roll to chase that look.

4. **The fold is a non-flapping posture.** It was first applied to every fast bird, flapping or
   not, which put the deep V on birds in level, powered flight: measured live at 4,000 birds, 44%
   of bird-samples were at least half folded, only 12% of those were descending steeper than
   8°, and they were asked for a full-depth beat. With the gate and the steep-dive rule (`FLAP_DIVE_STOP_SIN`) 8% are at least half folded
   and every folded bird is descending. A flapping wing keeps a spread downstroke at every speed:
   mid-downstroke span is 0.81–0.91 b at 14 m/s in a barn swallow (Park et al. 2001) and does
   not change with speed in a thrush nightingale (Rosén et al. 2004). Speed folds the wing on
   the *upstroke*, which `wFlex` already carries, and every source behind the fold's depth is a
   gliding bird. So `wFold` is multiplied by `unpoweredDescent`: zero in level or climbing
   flight (a level glide is flown fully spread), and scaled by `1 − isFlapping` in a descent,
   so the deeper the fold, the shallower the beat.

5. **The wingtip's side-view path is a loop, not a line, but a narrow one.** Every measured
   species puts the tip further forward on the downstroke than on the upstroke: magpie and
   pigeon at 10–14 m/s trace an ellipse 0.32–0.55 as wide as it is tall (Tobalske & Dial 1996),
   barn swallow 0.50–0.56 at 8–12 m/s (Park et al. 2001), on a stroke axis within 10° of
   vertical. The backward motion comes from folding the hand about the wrist, not from rowing
   the wing at the shoulder: the wrist travels fore-aft only 15–25% as far as the tip. The
   hand also droops below the raised wrist early in the upstroke (Rosén et al. 2004, rear
   views). So the upstroke is both swept and drooped; removing the sweep is wrong, and so is a
   wide or abrupt one. The model's loop is 0.36–0.37 (`tools/render-poses.js --views=side`).
   No starling tip path was found; the two published starling frames put the tip at the same
   fore-aft station at the top and bottom of the stroke, which the model matches.

Also worth keeping straight: the fold's *depth* tracks **airspeed**, not dive steepness (a gliding
jackdaw's span showed no significant dependence on glide angle, p = 0.53). The descent only
decides whether the fold shows at all.

## The beat

How the flap responds to flight state (`FLAP_*` constants in the config block; each rule is
toggleable by zeroing its constant, except `FLAP_DIVE_FADE_SIN` and `FLAP_DIVE_STOP_SIN`: the weakest setting is `FLAP_DIVE_STOP_SIN` = 1.0). The organising fact, biological and technical at once:
**wingbeat frequency is nearly constant** — 12–13 Hz in a real starling, ±20% across every
measured context — and the shader cannot change frequency without a phase jump anyway. Amplitude
and duty cycle carry all the modulation.

The beat phase, the burst-and-pause cycle and the glide-turn lottery all read `birdClock`, which
runs at the simulation clock's rate and so follows the speed slider. It advances once per
rendered frame rather than once per physics step, so the beat stays smooth between steps.

| State | The beat | Driver | Source |
|---|---|---|---|
| Slow, level | MORE flapping, not less — high duty cycle | `FLAP_UCURVE`: demand rises below mid-band | percent-time-flapping is U-shaped in speed, maximum at the slow end (Tobalske 1995) |
| Mid-band cruise | The duty-cycle minimum — bursts and glide pauses | the U's valley (both demand arms low) | minimum-power speed ≈ 10–12 m/s |
| Fast, level | High demand again, wing spread | `cruiseDemand` (right arm of the U) | migrating starlings bound or flap continuously |
| Climb | The beat cannot pause and gets deeper with the climb angle, full by 20°; commanded thrust adds to it, braking takes the climb's share away | `push` (`FLAP_CLIMB_FULL_SIN`, `FLAP_EFFORT_FULL`) | mechanics: gravity along the flight path. Pigeons carry climbing and accelerating with higher amplitude (Usherwood et al. 2011) |
| Shallow descent | Beat fades over −2…−8°, *unless the wings must still push after gravity's share* | `FLAP_DIVE_START/FULL_SIN`, `FLAP_DIVE_GLIDE`; `push` cancels this relief | whole-body glide slope 5–17°; real flock dives average −6° |
| Steep descent | For every bird, thrust or not, the beat fades between −15° and −30° and stops there; only a flaring bird flaps past that | `FLAP_DIVE_FADE_SIN`, `FLAP_DIVE_STOP_SIN` (`steepRelief`), overridden by `flare` | Falcons reduce span as they accelerate in a dive (Tucker et al. 1998). Pigeons flap at −53°, but in slow descents to a perch in which they hold their speed down (Berg & Biewener 2008), which is the braking case; zebra finches also flap in a short −60° descent in a flight cage (Tobalske et al. 2005). **No source gives an angle at which a bird stops flapping; 15° and 30° are chosen figures.** The one measured angle found, 45° in a hummingbird display dive (Clark 2009), is not used: hummingbird flight is not comparable. |
| Flare / braking | Bigger, rounder, slower-*looking* strokes; overrides every relief, fully by half flare. A dive adds to the flare of a bird that is slow or braking, a climb takes from it | `flare`; `FLAP_FLARE_DEMAND` (amplitude), `FLAP_FLARE_SOFT` (snap) | landing pigeons beat 192° vs 176° at slightly higher frequency; only sweep *velocity* drops. Pigeons flap down slow, steep descents and hold their speed (Berg & Biewener 2008). **A flare in a fast dive has no source**, so a fast bird that is not braking takes the dive pose instead |
| Banked turn | Keeps flapping, harder when level (`FLAP_BANK_LOAD`) | load factor 1/cos φ | murmuration turns are flapping turns; 92% of swallow turns powered |
| Hard turn, minority | ~8% of birds glide through their harder banks | `FLAP_GLIDE_TURN_*` lottery, rotating every ~6 s | 7.9% of barn-swallow turn segments are pure glides |

The longitudinal signal behind the flare and the beat is **signed and eased**: +1 is full flare,
−1 full push. The velocity shader builds it from two parts and then smooths it:

- **The commanded speed change**, from behaviour-only steering (neighbours, targets, predator —
  captured before turbulence and boundary forces in `accBehav`).
- **Gravity's share along the flight path.** The speed model has no gravity, so this is where it
  enters; it is mechanics, not a measured kinematic result. A climb of `FLAP_CLIMB_FULL_SIN` (20°)
  alone, or commanded thrust of `FLAP_EFFORT_FULL` alone, is a full `push`; a dive takes from the
  push, and a braking bird does not get the climb's share (gravity does its slowing). A dive of
  `FLAP_DIVE_STOP_SIN` (30°) alone is a full `flare` for a bird that resists gravity: one that is
  slow (below `FLAP_SLOW_START`, fading out by `MORPH_FOLD_START`) and not commanding thrust, or
  in proportion to its commanded braking. A climb takes from the flare.

It is built before the ease so the pose follows a change of pitch as smoothly as a change of
command: computed un-eased in the pose shader, the flare changed by more than 0.25 within 0.1 s in
8% of bird-samples, against 5 to 6% eased. **Never gate any of this on the raw per-step
speed delta** — that delta is mostly the symmetry-breaking noise; measured, gating the dive
relief on it strobed the wings of a third of the flock every frame. The `effort` and `forceLow`
bits that once carried such gates are gone from the `velocity.w` layout.

Two calibration facts, both measured on the live sim, that every threshold here depends on:

- **Measure speed distributions only against the live real-time app.** Live percentiles of
  `speedNorm` (2,000 birds): p10 0.08 / p50 0.47 / p90 0.85 — the flock uses its whole band.
  Driving the sim with a pumped or faked clock instead collapses the flock onto its speed
  floor (mean ≈ 0.05) and makes every speed threshold look mistuned; that artifact briefly
  shipped a miscalibrated fold. `FLAP_SLOW_*` and `MORPH_FOLD_*` sit on the live percentiles.
- **`MORPH_BRAKE_REF` = 3.0**: at 0.5, mean brake sat at ~0.5 — half the flock permanently
  part-flared — because behavioural steering points backwards along the heading far more often
  than intuition suggests (2.0 still averaged 0.19; 3.0 lands near 0.12). With gravity's share
  in the signal the mean flare measures 0.05 to 0.06 at 4,000 birds.

The glide-turn lottery is phase-offset per bird and enveloped (ease-in/out over ~0.7 s), because
a shared epoch re-rolled the whole flock on one frame — measured, ~160 of 2,000 wings popped
simultaneously every draw.

## The pitch limit

A bird's attitude is drawn from its heading and the world's up, and no frame built that way is
continuous through straight up or straight down: a bird pitching over the top has to be drawn
rolled 180° on the far side, in one step. Measured over every physics step of 800 birds, birds
spent about 1% of their time steeper than 80°, and 603 of 634 single-step rotations faster than
600°/s were a bird crossing the vertical. `PITCH_SOFT_DEG` (45) and `PITCH_MAX_DEG` (62) fade
out the part of the pitch command that steepens the flight path and hold the path at the
maximum, which also keeps the heading out of the frame's near-vertical blend zone (64° up). A
demand the bird cannot pitch to is left to the roll. With it the largest single-step rotation
fell from 180° to about 24°.

## Banking is physical

`BANKING_PHYSICAL` (default on) maps lateral steering to bank through the coordinated-turn
relation `tan φ = v·ω / g_eff`, with `g_eff` calibrated so **a sustained 81°/s turn at
mid-band cruise reads as a 60° bank** (a real starling's 8.5 m turn radius at 12 m/s), capped at
`BANK_PHYS_MAX_DEG` = 75°. Verified: the calibration point holds exactly, is identical at 60 Hz
and 120 Hz physics (the legacy ramp banked desktop birds HALF as deep — it multiplied by the
physics step), and is speed-aware: the same 81°/s reads 49° at the bottom of the speed band and
67° at the top, which is the physics. The legacy ramp remains behind the toggle.

The turn-lag's **urgency bypass is now off by default** (`BANK_LEAD_URGENT`). Measured live, it
was the flock's jitter: separation forces saturate so often the bypass was effectively always
active, and a bird reversed turn direction in ~29% of consecutive 20 ms samples — with it off,
~6–8%, banking retained, boundaries unaffected. Real starling tracks are smooth equal-radius
arcs. If wing-overlap ever worsens, this is the first knob to revisit.

## The stroke

The arm rotates about the shoulder through a **downward-biased** stroke: a full-effort beat
spans **−55° to +19°** — 74° peak-to-peak with the midpoint 18° *below* level — measured on a
starling cruising at 12 m/s (Kirchhefer/Kopp/Gurka: 28 cm of tip travel on a 38 cm span,
13.3 Hz). `FLAP_ARM_UP_DEG`/`FLAP_ARM_DOWN_DEG` hold the two extremes; the centre term scales
with `flapAmp` so a gliding wing rests level rather than drooped, and a shallow cruise beat is
a scaled copy of the full stroke. Both wing segments foreshorten with the cosine of their own
angle, so a wing deep in the downstroke genuinely projects narrower from above — which pulses
the murmuration's apparent density in time with the beat, as in life. The body and tail keep
the legacy shallow ride through the mask; the stroke's bias must not tilt them.

Maneuver demand follows `push`: a 20° climb alone, or commanded thrust of 0.5 alone, is a
full-depth beat, and the two add. Shallow cruise flutters
between bursts remain — that is measured starling behaviour (intermittent flight), not a bug.

## The flap-hinge

The wing does not flap as a rigid board. A vertical joint at the wrist — hinge line running
straight back along the chord — lets the hand lag the arm through the beat (`FLAP_HINGE_*`,
zero both angles to disable):

| Stroke phase | Hand relative to arm | Why |
|---|---|---|
| Bottom reversal | straight (0°), arm plunged to −55° | about to lift |
| Mid-upstroke | **droops −52°** below the rising arm (arm at −18°: the deep arc of upstroke photos) | the hand trails; this is the vertical half of the same wrist flexion whose chordwise half is `MORPH_FLEX` (sweep + span 0.41) — the two share the phase and compose into the folded upstroke silhouette |
| Top reversal | passing through, whip beginning; chordwise flex still ~26% (the raised, still-opening V) | the arm turns down while the tip is still finishing its rise |
| Early downstroke | fully extended and angled up; tip **whips +16°** above the arm, one sine bump over `FLAP_HINGE_WINDOW` (~⅓ of the downstroke) | tip inertia carries it past the arm; the last of the re-extension completes here |
| Rest of the downstroke | locked straight | the force stroke is the extended one — never add droop here to fake power |

The hinge angle is computed per bird in the pose pass (third pose target, `texturePose3`) from
the same warped stroke phase as the wave, scaled by `flapAmp` so gliding and shallow-beating
wings hold straight. The vertex shader bends everything outboard of `MORPH_WRIST_X` out of the
arm's plane, preserving length along the wing (the bend foreshortens the tip's reach), and tilts
the hand's normals with it, eased across the crease. Measured live: no frame-rate cost at 2,000
birds (the pose pass is per-bird, not per-vertex).

## Deliberately not implemented

- **Bounds.** Starlings are flap-bounders: at speed they close the wings entirely for a ballistic
  phase, with the duty cycle rising with speed. At murmuration scale a bird collapsing to a sliver
  reads as a rendering glitch rather than a behaviour.
- **The pre-flare tuck.** A real flare opens with a 1–3 frame M-shaped backward tuck before the
  parachute. Below the threshold of visibility at this scale.
- **Head counter-roll.** The cheapest remaining realism win if the birds are ever drawn larger:
  counter-rotate the head-cone vertices by up to ~40° against the bank.
- **The alula.** Aerodynamically real (+6% lift, stall delayed 5–10°) but a few feathers at the
  wrist — sub-pixel here. Its *effect* is what matters, not its geometry.

## Sources

- Ros et al. 2011, *PNAS* — [pigeons steer like helicopters](https://pmc.ncbi.nlm.nih.gov/articles/PMC3250151/)
- Ros et al. 2015, *JEB* — [turn torques come from wing trajectory, not area asymmetry](https://journals.biologists.com/jeb/article/218/3/480/14476/)
- Hedrick & Biewener 2007, *JEB* — [cockatoo turning kinematics, body roll >40°](https://journals.biologists.com/jeb/article/210/11/1897/16835/)
- Carruthers et al. 2007, *JEB* — [eagle flare: tuck, forward sweep, alula](https://journals.biologists.com/jeb/article/210/23/4136/17202/)
- Berg & Biewener 2010, *JEB* — [pigeon landing: protraction, stroke-plane rotation](https://journals.biologists.com/jeb/article/213/10/1651/9685/)
- KleinHeerenbrink et al. 2016, *JEB* — [jackdaw glide envelope, span 0.90→0.75 b](https://journals.biologists.com/jeb/article/219/10/1572/14647/)
- Lentink et al. 2007, *Nature* — [swift sweep 5°→50°](https://www.nature.com/articles/nature05733)
- Park, Rosén & Hedenström 2001, *JEB* — [barn swallow: downstroke span 0.81–0.91 b at 14 m/s](https://doi.org/10.1242/jeb.204.15.2741)
- Berg & Biewener 2008, *JEB* — [pigeons flap through slow descents at −53°](https://doi.org/10.1242/jeb.010413)
- Tobalske, Puccinelli & Sheridan 2005, *JEB* — [zebra finches flap in a −60° descent](https://doi.org/10.1242/jeb.01734)
- Tucker, Cade & Tucker 1998, *JEB* — [gyrfalcon dives: span reduced while accelerating](https://doi.org/10.1242/jeb.201.13.2061)
- Tobalske & Dial 1996, *JEB* — [magpie and pigeon wingtip paths across speeds](https://typeset.io/pdf/flight-kinematics-of-black-billed-magpies-and-pigeons-over-a-3znrg2t2m9.pdf)
- Rosén, Spedding & Hedenström 2004, *JEB* — [thrush nightingale kinematics, span ratio and rear views](https://sites.usc.edu/drydenwt/files/2022/06/RSH_JEB_2004.pdf)
- Tobalske 1995, *JEB* — [starling glides, partial-bounds and bounds at 8–18 m/s](https://journals.biologists.com/jeb/article/198/6/1259/6940/)
- Wolf et al. 2010, *JEB* — [passerine span ratios 0.3–0.45](https://journals.biologists.com/jeb/article/213/12/2142/9935/)
- Warrick, Bundle & Dial 2002, *Integr Comp Biol* — [head stabilisation during banked turns](https://academic.oup.com/icb/article/42/1/141/559951)
- Durston et al. 2021, *J R Soc Interface* — [raptor wing morphing with flight speed](https://pmc.ncbi.nlm.nih.gov/articles/PMC8277465/)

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
| **Wrist** | `MORPH_WRIST_X/Z`, on the leading edge | the hand only, weighted by the per-vertex rig tag |
| **Shoulder** | the wing root | the whole wing, carrying the already-rotated hand |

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
| `wFold` | airspeed, normalised into the flock's min/max band | no |
| `wFlex` | the flap `wave` — its raised half | no |
| `wFlare` | `brake`, decoded from `velocity.w` | **yes**, eased over `MORPH_BLEND_TIME` |
| `asym` | `banking`, signed | no (already eased at `BANK_ROLL_TIME`) |

Three of the four ride quantities that are already continuous, so they blend for free. Only the
flare comes from a discrete event (hard deceleration), so the velocity shader normalises it against
the same deceleration cap the speed model uses, eases it over `MORPH_BLEND_TIME` (0.2 s), and packs
it back into `velocity.w` — the only per-bird state that persists between steps.

### The `velocity.w` packing

Banking lives in the sub-5 residue; flags are multiples of 5. The field is now:

```
k = effort(bit 0) + 2*forceLow(bit 1) + 4*brake(bits 2+, 32 levels)
packed = banking + sign(banking) * 5 * k
```

Worst case `|w| ≈ 637`. The compute textures are **32-bit float** (`GPUComputationRenderer` line
106), so the banking residue still resolves to ~8e-5 rad. **This packing would not survive a
half-float target** — if that ever changes, the brake field is the first thing to break.

## The poses, and the measurements behind them

Verified by replaying the shipped shader maths on the shipped mesh:

| Pose | span ratio | LE sweep | tail | Literature |
|---|---|---|---|---|
| Glide (slow) | 1.00 | 9° | 1.0× | full spread is the *slow*-glide posture |
| Fast glide | 0.92 | 28° | 0.7× | goshawk −2.0% span, −4.6° sweep per m/s |
| Dive / deep fold | 0.72 | 48° | 0.18× | jackdaw span 0.90→0.75 b; swift sweep 5°→50° |
| Flare / brake | 0.98 | **−13°** (forward) | 1.9× | wrists sweep forward, shoulders protract, tail fans |
| Flap — upstroke flex | 0.41 | 68° | 1.0× | passerine span ratio 0.35–0.45 |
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

## Three things the literature corrected

Guardrail notes. These were all modelled the other way round at first; do not re-introduce them.

1. **Flexion is on the UPSTROKE, not the downstroke.** The downstroke is the *most extended*
   posture — force scales with span and area, so the force stroke is the spread stroke. The wing
   folds on the way up so it does not make negative lift. Modelling a "slight bend for more force"
   on the downstroke inflates the wing exactly when it should be widest.
2. **Turning birds show no span asymmetry.** Measured pigeon turns found no contralateral
   difference in wing length, area, angle of attack or amplitude. The real signature is the *outer*
   wing sweeping forward and the inner tracking more laterally. The familiar murmuration "flash" is
   the `cos(bank)` foreshortening of **both** wings, which the render frame's roll already produces
   for free — it is not a lopsided wing.
3. **The body banks fully; it is the head that stays level.** Pigeons roll the torso 77° net
   through a 90° turn. What reads as "the body stays level" in photographs is cervical
   stabilisation of the head. Do not flatten the body roll to chase that look.

Also worth keeping straight: the fold tracks **airspeed**, not dive steepness (a gliding jackdaw's
span showed no significant dependence on glide angle, p = 0.53).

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
- Tobalske 1995, *JEB* — [starling glides, partial-bounds and bounds at 8–18 m/s](https://journals.biologists.com/jeb/article/198/6/1259/6940/)
- Wolf et al. 2010, *JEB* — [passerine span ratios 0.3–0.45](https://journals.biologists.com/jeb/article/213/12/2142/9935/)
- Warrick, Bundle & Dial 2002, *Integr Comp Biol* — [head stabilisation during banked turns](https://academic.oup.com/icb/article/42/1/141/559951)
- Durston et al. 2021, *J R Soc Interface* — [raptor wing morphing with flight speed](https://pmc.ncbi.nlm.nih.gov/articles/PMC8277465/)

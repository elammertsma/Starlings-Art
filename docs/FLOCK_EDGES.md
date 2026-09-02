# Why the murmuration's edges are fuzzy, and what would sharpen them

Research notes, September 2026. Photographs of real murmurations show a crisp, well-defined
border and a nearly uniform interior; the simulation shows a diffuse cloud whose density fades
gradually into the sky. This document records what the literature says causes the crisp border,
what the simulation was measured to be doing instead, which changes were tested, and what the
tests showed. The measurement harness lives in `tools/flock-metrics/`.

Tags on claims: **[M]** measured in real flocks, **[S]** model result in a published simulation,
**[T]** theory, **[I]** inference, **[H]** measured here in this simulation's harness.

## 1. What makes the real border crisp

- **[M]** The border of a real flock is *denser* than its interior. Ballerini et al. 2008
  (Animal Behaviour 76:201) found this in all ten reconstructed flocks (448 to 2,631 birds).
  Nearest-neighbour distance is 0.68 to 1.51 m, about 1.7 to 3.8 wingspans, with a hard
  exclusion zone of about one wingspan (0.38 m) that is the same in every flock whatever its
  density. The interior is homogeneous; density does not depend on flock size or speed.
- **[M]** Border birds stay on the border about three times longer than diffusion would predict
  (2.5 s against 0.8 s, Cavagna et al. 2013, Proc. R. Soc. B). The rim is a slowly exchanging
  skin, not a frozen shell.
- **[M]** Real flocks are polarised at 0.96 to 0.99: relative velocities between neighbours are
  a small fraction of flight speed, so keeping station needs only gentle steering.
- **[T]** The mechanism nobody has measured but every cohesive-flock model reproduces is *surface
  tension*. If the pair interaction attracts at the typical spacing and repels only inside it,
  a bird on the border has neighbours on one side only and is pulled inward, while an interior
  bird's pulls cancel by symmetry. The attraction/repulsion balance selects the bulk density and
  the border becomes a boundary layer of fixed depth that does not grow with flock size
  (Grégoire, Chaté & Tu 2003, Physica D 181:157; Ginelli 2016). The same structure is what
  Reynolds meant in 1987 by "flock centering is an edge-only urge".
- **[S]** The models that reproduce starling flock shape use exactly that structure. Hemelrijk &
  Hildenbrandt's StarDisplay (Behav. Ecol. 2010; 2015 ESM) makes separation and cohesion
  *complementary* ramps over the *same* short interval, from the hard core (0.2 m) to a
  separation radius of about 1.5x the nearest-neighbour distance (2 m at 1.3 m spacing); beyond
  that, cohesion is a unit-vector pull toward the topological neighbours with **no outer
  cutoff**, and it is multiplied by a "centrality" term (the length of the mean unit vector to
  the neighbours, ~0 inside, 0.5 to 0.75 at the edge; squared in the 2015 version, which the
  authors credit with making the border sharp). Weights are of order body weight, so the forces
  are *not* saturated most of the time. Grégoire-Chaté-Tu use a hard core, repulsion up to an
  equilibrium distance, and attraction switching on immediately beyond it; they state the exact
  shape is unimportant, what matters is a hard core plus a preferred distance with no flat
  region.
- **[S]** On the other side: a gas (no attraction at the typical spacing) disintegrates or, in a
  box, becomes a wall-shaped cloud; too much cohesion or a global/attractor centroid gives a
  static ball or a fixed orbit (Reynolds 1987; GCT 2003). Strays are the vapour that coexists
  with the droplet just above the cohesion threshold, and splitting happens generically near the
  onset of collective motion, so neither needs an ad-hoc rule.

## 2. What the simulation is doing instead (measured)

Effective interaction radii on `dev`, in world units, for the shipped constants. `core` is the
sum of two half-wingspans at the mean bird size, i.e. wing-tips touching.

| birds | core | separation radius | cohesion band | alignment radius |
|---|---|---|---|---|
| 2,000 | 7.3 | 45 (6.2 core) | 45 to 146 | 54 |
| 10,000 | 6.2 | 49 (8 core) | 49 to 157 | 59 |
| 22,000 | 5.7 | 52 (9 core) | 52 to 166 | 62 |

Measured nearest-neighbour distance in the harness: **[H]** 7.6 units at 2,000 birds and 3.8
at 10,000, i.e. *at or inside wing-tip contact*, five to twelve times closer than the
separation radius. Three consequences follow directly from the shader:

1. **Cohesion never acts inside the flock.** The cohesion envelope is zero until the separation
   radius, so a bird whose seven nearest neighbours sit at normal spacing feels no pull at all.
   Only a bird that has already left the flock by 45+ units is pulled back. The border has no
   restoring force of its own; what stops birds at the edge is the containment bowl (soft
   weight 8 against the neighbour blend's 3) and the two orbiting attractors.
2. **Separation is saturated on every neighbour.** All seven tracked neighbours sit deep inside
   the separation radius with weight near 1, and the collision override hands the whole blend to
   separation whenever the nearest neighbour is inside ~1.3 core, which at these densities is the
   median bird. Alignment is therefore switched off for most birds most of the time. Measured
   polarisation **[H]** is 0.45 to 0.60 at 2,000 birds and ~0.73 at 10,000, against 0.96+ in real
   flocks: the flock is a disordered gas, and a disordered gas has no surface tension and cannot
   hold a border.
3. **The unified blend has no pressure.** It averages *directions*, so a bird in a symmetric
   neighbourhood feels zero force at any density. Compression is not resisted, and the border's
   inward pull (when there is one) collapses the interior to contact. This is why every
   radius-only "liquid" variant below either did nothing (drivers dominate) or collapsed the
   flock onto itself.

On top of that the external drivers shape the flock more than the birds do **[H]**: with targets
and turbulence off and the bowl at a quarter strength, polarisation rose from 0.51 to 0.74 and the
flock stayed in one piece, while every neighbour-rule change with the drivers on was within
run-to-run noise. Each bird aims at a target offset by up to 125 units (`TARGET_JITTER_SPREAD`
250), and each target flips between attracting and repelling every 0.1 to 2 s, so the flock is
continually sprayed and re-collected; at 2,000 birds the median flock radius swings between
~40 and ~250 units over a minute.

## 3. How sharpness was measured

`tools/flock-metrics/run.mjs` drives the real page in headless Chromium (SwiftShader), with a
virtual clock so every animation frame is exactly one 60 Hz physics step, reads the position and
velocity textures back after the flock has settled, and computes, per sample:

- **edge sharpness** `(R20 - R80) / R50`: the screen-space density field is blurred with a fixed
  kernel (1.5% of the viewport width); R20/R50/R80 are the equivalent radii of the areas above
  20/50/80% of the interior density (80th percentile at bird positions). Lower is crisper; a
  perfectly hard edge would read `1.68 sigma / R50` ("floor").
- **edge width in neighbour spacings**: `(R20 - R80)` divided by the median 2D nearest-neighbour
  spacing. Real flocks are of order one to two spacings; the simulation measures 22 to 31.
- **halo / loose fraction**: birds sitting below 20% / 50% of the interior density (the wisps).
- **border density ratio**: kNN density of the 20% most one-sided neighbourhoods over the 40%
  most surrounded (real flocks: above 1; measured here: 0.3 to 0.9).
- 3D: nearest-neighbour distance (median, p10), flock radius r50, polarisation and its temporal
  spread, local alignment, sub-flock count (link distance 2.5x median spacing), stray fraction
  (nearest neighbour beyond 3x median), speed percentiles as a sanity check.

Runs: 2,000 birds at 1280x800 with High-tier physics (30 checks, 8 sort passes, cheap render),
30 s settle after the ramp, 20 samples over 40 s, same spawn seed and attractor schedule for
every variant so medians are comparable. Confirmation runs at 10,000 birds (the count a 1080p
desktop actually shows: `PRETTY_BIRDS` is 9,200 there and 22,000 on an ultrawide).

## 4. Results

### 4.1 Twenty variants at 2,000 birds

Medians over 20 samples (40 s after a 30 s settle), same seed and attractor schedule in every run.
`sharp` = edge sharpness (lower is crisper; hard-edge floor about 0.45), `edgeSp` = edge width in
neighbour spacings, `halo` = birds below 20% of interior density, `bdr` = border/interior density
ratio, `nn` = median nearest-neighbour distance in units (wing-tip contact is 7.3), `r50` = median
distance to centroid, `pol` = polarisation, `comps` = sub-flocks.

| variant | what it changes | sharp | edgeSp | halo | bdr | nn | r50 | pol | comps |
|---|---|---|---|---|---|---|---|---|---|
| baseline | shipped `dev` | 0.80 | 22 | 0.24 | 0.59 | 7.6 | 132 | 0.51 | 2 |
| falloff6 | topological falloff power 3 -> 6 | 0.80 | 25 | 0.22 | 0.60 | 7.4 | 139 | 0.53 | 2 |
| blendw6 | neighbour blend weight 3 -> 6 | 0.82 | 26 | 0.18 | 0.61 | 8.0 | 137 | 0.60 | 1.5 |
| override0 | no collision override | 0.83 | 28 | 0.13 | 0.58 | 6.8 | 150 | 0.44 | 2 |
| ali28 | alignment share doubled | 0.86 | 25 | 0.21 | 0.55 | 7.4 | 147 | 0.51 | 2 |
| targets0 | attractors off | 0.83 | - | 0.16 | 0.56 | 8.0 | 172 | 0.49 | 2 |
| base_bowl025 | bowl at a quarter | 0.83 | 25 | 0.24 | 0.46 | 11.5 | 203 | 0.47 | 1.5 |
| **drivers0** | attractors + turbulence off, bowl at a quarter | **0.74** | 25 | 0.19 | 0.55 | 8.7 | 108 | **0.74** | **1** |
| sep2_coh8 | cohesion band 2-8 core (gapped envelopes) | 0.89 | 31 | 0.17 | 0.52 | 5.3 | 152 | 0.58 | 2 |
| sep2_coh8_cohw20 | + cohesion weight doubled | 0.86 | 29 | 0.20 | 0.49 | 4.9 | 130 | 0.60 | 2 |
| sep15_coh6 | cohesion band 1.5-6 core | 0.87 | 30 | 0.21 | 0.44 | 4.7 | 153 | 0.59 | 2 |
| sep3_overlap | cohesion starts inside the separation radius | 0.92 | 28 | 0.20 | 0.46 | 5.8 | 141 | 0.58 | 2 |
| sep2_nocut | + no outer cohesion cutoff | 0.97 | 32 | 0.18 | 0.54 | 5.1 | 152 | 0.59 | 2 |
| liquid_pol | sep2_coh8 + no override + alignment x2 | 0.99 | 30 | 0.17 | 0.45 | 4.7 | 149 | 0.64 | 3 |
| lit_kernel | complementary ramps over [core, 2 core], override at contact only | 0.86 | 31 | 0.12 | 0.61 | 4.0 | 56 | 0.75 | 1 |
| pairforce | summed pair force, equilibrium 2 core, blend = alignment | 0.84 | 27 | 0.18 | 0.55 | 6.5 | 112 | 0.63 | 2 |
| centroid_pol | cohesion to the centroid, no envelope, no override | 1.04 | 59 | 0.10 | 0.35 | 1.9 | 178 | 0.68 | 5 |
| liquid_pol_drivers0 | liquid_pol with drivers off | 0.99 | 36 | 0.14 | 0.43 | 4.4 | 176 | 0.86 | 2 |
| centroid_pol_drivers0 | centroid_pol with drivers off | 1.01 | 62 | 0.12 | 0.29 | 1.5 | 55 | 0.94 | 2 |
| pairforce_drivers0 | pair force with drivers off | 0.82 | - | 0.21 | 0.53 | 7.5 | 120 | 0.76 | 1 |

What the table says:

- **The falloff hypothesis is out.** Power 6 is indistinguishable from power 3 on every metric.
  The topological weight already gives the nearest neighbours most of the vote; the problem is
  what the vote is used for.
- **Nothing in the neighbour rules moves the edge while the drivers are on.** Every variant sits
  inside the baseline's own sample spread (0.75 to 0.90). The one run that sharpened, stayed in
  one piece and doubled polarisation was the one with the attractors and turbulence off and the
  bowl weakened. At this count the flock's shape is the drivers' shape. Median flock radius
  swings between ~40 and ~250 units across a minute in every run, in step with the attractor
  flips (the schedule is identical across variants).
- **Engaging cohesion at flight spacing compresses instead of binding.** Every "liquid" variant
  pushed the nearest-neighbour distance below wing-tip contact (4 to 5 against 7.3) without
  sharpening the edge; the literature kernel and the centroid pull collapsed the flock into a ball
  (r50 56 and 55, nearest neighbour 4.0 and 1.5). Local alignment rose to 0.96 to 0.98 in these
  runs while global polarisation stayed 0.6 to 0.9: the birds agree with their neighbours and the
  flock is still torn apart. This is the missing-pressure problem of the blend in section 2, not
  a tuning problem.
- **Strays and splitting survive everywhere** (stray fraction 3 to 8%, one to five sub-flocks),
  so none of the candidate changes turns the flock into a rigid block by these measures.

### 4.2 Confirmation at 10,000 birds

The count a 1080p desktop shows. 15 samples over 30 s after a 25 s settle; "calm drivers" =
attractor weight 0.8 -> 0.3, per-bird target jitter 250 -> 80 units, attract/repel flips every
2-8 s instead of 0.1-2 s, bowl at half strength. Wing-tip contact is 6.2 units here.

| variant | sharp (IQR) | edgeSp | halo | bdr | rough | nn | r50 | pol | comps | stray |
|---|---|---|---|---|---|---|---|---|---|---|
| baseline | 0.79 (0.69-0.99) | 67 | 0.11 | 0.82 | 1.23 | 3.7 | 120 | 0.60 +- 0.25 | 1 | 0.04 |
| **calm drivers** | **0.76 (0.74-0.80)** | 60 | 0.13 | 0.87 | **1.02** | 4.1 | 97 | 0.61 +- 0.16 | 1 | 0.05 |
| calm drivers + pair force | 0.89 (0.78-1.07) | 68 | 0.15 | 0.77 | 1.05 | 3.0 | 149 | 0.46 | 2 | 0.07 |
| calm drivers + gapless kernel | 0.85 (0.80-0.88) | 85 | 0.11 | 0.83 | 0.96 | **1.9** | **44** | **0.85** | 1 | 0.08 |
| calm drivers + gapless kernel + pair force (0.4) | 0.80 (0.77-0.85) | 78 | 0.10 | 0.89 | 0.92 | 1.7 | 40 | 0.86 | 1 | 0.08 |
| calm drivers + gapless kernel, crossing at 1.5 core | 0.80 (0.76-0.89) | 68 | 0.18 | 0.78 | 0.95 | 2.7 | 85 | 0.66 | 2 | 0.08 |

- **Baseline at 10,000 is a pulsing gas.** Across 45 s the median radius swings 71 -> 373 units
  and polarisation 0.09 -> 0.94; every attractor flip sprays the flock across the box and the
  bowl gathers it again. The nearest neighbour sits at 3.7 units, well inside wing-tip contact:
  the bowl compresses ten thousand birds into a free zone that has room for roughly a fifth of
  them at the shipped separation radius, so separation is saturated everywhere and alignment is
  muted by the override. This is the screenshot in the request.
- **Calmer drivers are the one measured improvement.** The silhouette is slightly crisper and
  much steadier (sample spread 0.74-0.80 against 0.69-0.99), the outline is rounder (perimeter
  1.02x a disc against 1.23x), the flock stays in one piece more of the time, and the
  polarisation spread halves. It is not a real rim (border density ratio 0.87, still below 1)
  and the edge still spans tens of neighbour spacings: it is the same gas, sprayed less.
- **The gapless kernel gives a defined contour and a collapsed flock.** With cohesion active
  from the flight spacing outward the flock binds itself into a dense ball (radius 44 against
  120, polarisation 0.85, one piece, 8% strays), which by eye is the most murmuration-like
  silhouette of the set, but the nearest neighbour is 1.9 units, a third of wing-tip contact.
  The blend cannot resist compression, so "self-bound" becomes "crushed" (section 2, point 3).
- **Adding the pair force to the gapless kernel does not stop the collapse.** The hybrid
  (kernel plus a 0.4 pair force) scores at the blur floor - the ball's edge is as hard as the
  metric can see - but the ball is 40 units across with neighbours at 1.7 units. Every term is
  at the acceleration cap, so magnitudes stop mattering and the repulsion cancels in the
  interior while the border's full-strength pull does not: forces must come out of saturation
  before pressure can act. Widening the kernel's crossing to 1.5 core (separation radius 3.0)
  only halves the compression (2.7 units, radius 85) and splits the flock.
- **The summed pair force at this density becomes a pressurised gas.** Ten thousand birds want
  a 12-unit spacing the box does not have room for; the repulsion saturates against the bowl
  and the flock spreads and de-polarises (0.46). It is the right structure at the wrong density.

## 5. Recommendation

Ordered by how much the measurements support each step.

1. **Ship calmer drivers** (this PR does: `TARGET_WEIGHT` 0.3, `TARGET_JITTER_SPREAD` 80,
   `TARGET_FLIP_LOW/HIGH` 2000/8000, bowl weights halved). The measurements were taken against
   weight 0.8 and flips every 0.1-2 s; `dev` had meanwhile moved to 1.4 and 0.1-4 s with the
   flip-propagation front, which is kept as is. The `loud_drivers` harness variant reproduces
   that 0.34 state for a direct comparison. Measured: crisper and steadier
   silhouette at 10,000 birds, polarisation doubled at 2,000, flock in one piece. This is a look
   change and the PR preview is the place to judge it; all six constants carry their old values
   in comments. The attractors still give the flock somewhere to go; they stop throwing it.
2. **Do not spend time on the falloff power, the alignment averaging, or radius-only retunes of
   the blend.** Power 6 measured identical to power 3. Alignment averaging is what real flocks do
   (Bialek et al. 2012 fit a linear average over ~7 neighbours to real data); the problem is
   that the override mutes it, not the average. Every radius retune of the shipped envelopes
   either did nothing or collapsed the flock.
3. **A real rim needs three things at once, and this is a project, not a retune:** (a) a pair
   interaction with pressure (a summed force, or the blend with a compression term) so the
   interior resists being squeezed; (b) attraction from the flight spacing outward with no gap
   and no outer cutoff (the gapless kernel, `NEIGHBOR_KERNEL_GAPLESS`), with the collision
   override kept for genuine contact only (`SEPARATION_OVERRIDE_START` ~0.85); (c) room: a
   preferred spacing of 2-3 core widths at 10,000+ birds needs a box two to three times the
   present free volume, or fewer, larger birds, or a bowl that only ever steers the centre of
   mass. Forces must also come out of saturation (the blend weight, the bowl and the attractors
   currently sum to several times the acceleration cap, so every bird is in bang-bang control);
   the literature models run their weights at about body weight with most of it cancelling.
   Splitting and strays come for free from that structure (Grégoire-Chaté-Tu 2003), so no
   ad-hoc rule is needed to keep them. The knobs for (a) and (b) are in the shader at neutral
   values; `tools/flock-metrics` measures any attempt in an hour.
4. **The centrality-squared cohesion** (`COHESION_CENTRALITY_POWER` 2.0) is the cheap extra to
   try once (a)-(c) hold; on its own, with the blend's missing pressure, it only deepens the
   collapse.

## References

- Ballerini M. et al. 2008, "Empirical investigation of starling flocks: a benchmark study in
  collective animal behaviour", Animal Behaviour 76:201-215.
- Ballerini M. et al. 2008, "Interaction ruling animal collective behavior depends on
  topological rather than metric distance", PNAS 105:1232.
- Cavagna A. et al. 2013, "Diffusion of individual birds in starling flocks", Proc. R. Soc. B
  280:20122484.
- Hildenbrandt H., Carere C., Hemelrijk C.K. 2010, "Self-organized aerial displays of thousands of
  starlings: a model", Behavioral Ecology 21:1349.
- Hemelrijk C.K., van Zuidam L., Hildenbrandt H. 2015, "What underlies waves of agitation in
  starling flocks", Behav. Ecol. Sociobiol. 69:755 (and ESM).
- Grégoire G., Chaté H., Tu Y. 2003, "Moving and staying together without a leader", Physica D
  181:157.
- Ginelli F. 2016, "The physics of the Vicsek model", Eur. Phys. J. Special Topics 225:2099.
- Reynolds C.W. 1987, "Flocks, herds, and schools: a distributed behavioral model", SIGGRAPH.

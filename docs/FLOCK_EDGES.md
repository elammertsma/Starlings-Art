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

_(filled in below from `tools/flock-metrics/results`; see the PR description for the tables.)_

## 5. Recommendation

_(see the PR description; summarised below once the 10,000-bird confirmation runs are in.)_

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

# TODO list

## Features
[ ] Separate the lower and upper Y bounds so that the top can be soft and the bottom harsher, creating the classic flat-bottomed murmuration.
[ ] Reduce the slider max to 50k birds and add a flame icon button to the right of the balanced button that toggles the max to 262,144 (enabling stress testing a device). Above the FPS, the text "Stress test!" shoulld appear while a value above 50k is selected. The balanced button still resets to the pretty-birds value but also resets the max to 50k.
[x] Make another backdrop with presets for the changed variables and elements. DONE as scenes: Waddenzee beside Kinderdijk, each an entry in `SCENES` (water, reflection blur and mask, sky mask, light), picked in the settings and passed to the wallpaper, with a `?debug` panel to tune them. The horizon, camera and flight box stay shared, so a new photo must match the horizon.

## Slow devices (no GPU, Android TV): measured, not done
All under software GL (SwiftShader, 4 cores) at 1920x1080 on Low, on top of 0.65.0, where a frame is
163 ms at 250 birds and 269 ms at 2,000 (`tools/flock-metrics/passes.mjs`). Each changes something a
visitor sees, or needs a device to judge, which is why none of them shipped with 0.65.0.

[ ] Low and Medium are multisampled. `aaSamples: 1` does not switch MSAA off: a multisampled target
    gets the smallest sample count the GPU supports, which under SwiftShader is 4 (asked 1, got 4,
    on every tier). A plain render target for a one-sample tier takes the bird pass from 32 to 18 ms
    at 250 birds and from 110 to 84 ms at 2,000, and saves the resolve, a second pass over the whole
    buffer. It changes the picture (bird edges lose their anti-aliasing: 1% of pixels differ, by up
    to 113/255), so it needs an eye, on a device.
[ ] Physics steps per frame. A frame slower than a step (14.7 ms) carries several, up to seven
    (`frameDelta` is capped at 100 ms), and the flight, position and distraction passes run once for
    each: the slower the device, the more each frame costs. Capped at three, flight and position go
    from 41 to 20 ms at 250 birds and from 62 to 30 ms at 2,000. The cost: under 23 fps the flock
    flies slower than the clock (it already does under 10 fps). `birdClock` would need the same cap,
    or the wings beat faster than the birds fly.
[ ] A tier under Low that draws fewer pixels. With the canvas at half the CSS size, a frame goes from
    163 to 74 ms at 250 birds (13.5 fps) and from 269 to 183 ms at 2,000. The photo softens with it;
    the alternative is a canvas that draws only the birds over the page's own copy of the photo.
[ ] The device probe on a slow device. Frames are queued eight to a window before one is read back,
    so `DEVICE_PROBE_WINDOW_MAX_MS` does not shorten a window (headless, every count took 24 frames
    whatever they cost): Low alone takes 12 s under software GL. Reading the first frame of a count
    back at once would bound it.
[ ] Bird instancing under software GL costs about 11 microseconds an instance, drawn or not: at
    2,000 birds, 5,000 instances come to about 55 ms of a 110 ms bird pass. A tighter count above 2,000 birds
    (`instanceStep`), or a merged mesh in place of instances on a software renderer.
[ ] The inspection's pick and track pass still draws one instance per bird (`inspectEnsureAssets`),
    as the distraction pass did until 0.65.0.
[ ] `preserveDrawingBuffer: true` on the canvas. Nothing in the page reads the canvas back, and it
    can cost a copy of the canvas a frame where the browser could swap. Not measured: the cost is in
    presenting the frame, which `starlingsDebug.profile()` cannot see.
[ ] An Android TV's GPU is not a software renderer (it shades spare instances for nearly nothing, and
    may run a tile at a time). Profile one before tuning for it: `starlingsDebug.profile()` from
    `chrome://inspect`.

### Tried on a phone and dropped (0.65.3)
On a Galaxy S23+ (120 Hz, Adreno 740), High, 18,000 to 22,000 birds, read off `?debug`'s PACING row.
None of these shipped; the switches that tested them are gone.

[x] Drawing every second refresh where the flock cannot be drawn at the screen's rate. No difference
    that could be measured: 51.5 against 52.6 frames a second at 18,000 birds, 45.2 against 45.5 at
    21,500. A first run that seemed to show one was read off step counts, not frames.
[x] A governor that counts the frames as drawn (timed by their stamps, trimmed by one frame in twenty,
    thinned from 3 fps under the rate that adds birds). It rested at 15,100 birds with 8% of frames
    long, where the shipped one rests at 20,000 with 29%, and looked no better: its band was narrower
    than its reading is steady, so it added and removed birds by turns, and every change of count is
    a full re-sort (12 in its run against 4; from 0.94.1 a change of count no longer causes one).
    A second try needs a wider band and no re-growth.
[ ] 60 physics steps a second on the frame's own clock (a step of 1.7, over the cap of 1.5), so that
    every 60 fps frame carries one step where 68 a second puts two in one frame of seven or eight.
    Tried once, before the readout could be trusted; not measured since.
[ ] The sort is a render pass of its own some 14 times a frame at 1,000 birds, 24 at 6,000 and 39 at
    100,000 (it was 40 on High at any count until 0.94.1). The profiler cannot say what they cost on a
    tile-based GPU (every pass it reads back costs about 1.7 ms on that phone). Doubling `SORT_FRAMES`
    and reading the PACING row would.

## Realism roadmap

[ ] Sharper flock edges - researched and measured, see docs/FLOCK_EDGES.md. Short version: the
    fuzz is not the falloffs. Cohesion is switched off at the actual flight spacing, separation is
    saturated on every neighbour, the collision override mutes alignment for the median bird
    (polarisation 0.5 vs 0.96+ real), the unified blend has no pressure so a cohesive kernel
    collapses the flock, and at low counts the attractors and bowl dictate the shape outright.
    Gated knobs are in place (NEIGHBOR_KERNEL_GAPLESS, SEPARATION_OVERRIDE_START,
    COHESION_CENTRALITY_POWER, PAIR_FORCE_*) and tools/flock-metrics measures any change.

Ordered by realism gained per unit of work. The two big ones are interaction-model changes,
not rendering; the cheap wins below them are already wired up as tunable constants.

### 1. Make the neighbourhood real (biggest win, and may pay for itself in frame time)
[ ] Alignmet that is set for the pretty-birds number is too strong for small birds. Make NEIGHBOR_TOPOLOGICAL scale by bird size?
[ ] Each bird samples MAX_CHECKS (73 on ultra) birds at random from the whole flock and keeps the
[x] SOLVED by the Morton sort. Each bird sampled MAX_CHECKS (73 on ultra) birds at random from the whole flock and kept the
    7 nearest. Those are not its actual nearest neighbours. Measured on dev at 1,795 birds:
    median distance to true nearest 5.2u vs 14.6u for the sampled nearest (3x further), and of the
    7 tracked neighbours only **1.53** fall inside the 18.7u alignment radius where **6.64** should.
    So alignment is firing on ~1.5 partners instead of ~6.6, against a random cross-section of the
    flock rather than a neighbourhood. It gets worse with flock size: sampled-nearest distance
    depends on flock volume / MAX_CHECKS, not on N, while true nearest shrinks as N^(-1/3), so at
    22,000 birds the gap is nearer 7x. Raising the bird count does not tighten the neighbourhood.
    This is very likely what the cohesion retunes have been fighting ("stringy", "loose").
    Starlings are known to interact topologically with ~6-7 nearest neighbours, not by radius
    (Ballerini et al., PNAS 2008) - the architecture is already the right shape, it just resolves
    the wrong k.
[x] Fix A step 1 - stable spawn ID in position.w. DONE. The identity blocker is solved: size,
    affinity, target jitter, alignment deviation and the fade band all key off the ID now, not the
    texel, so birds keep their identity when the arrays are permuted. Neighbour size too - the
    sampling loop carries each neighbour's ID.
[x] Fix A step 2 - the sort itself. Shipped, though not as pure bitonic; see the SHIPPED entry
    below for what actually works on live data. Design as settled while building step 1:
    * Sort the DATA, not an index table. An order table would need a rank-per-bird lookup, which
      needs scatter (unavailable in WebGL2 fragment shaders) or an 18-step binary search per bird.
      Sorting the data makes neighbour access a plain texel read at i +/- k, with cache locality.
    * Permute position AND velocity together, both keyed off the SAME pre-swap position texture so
      the two make identical compare-exchange decisions and stay in lockstep.
    * Hook: gpuCompute.doRenderTarget(material, target) is public, and getCurrentRenderTarget /
      getAlternateRenderTarget expose both ping-pong buffers. Render current -> alternate for both
      variables, then flip gpuCompute.currentTextureIndex. No library changes needed.
    * Array is 512x512 = 2^18 exactly, so bitonic needs no padding.
    * Inactive birds sort to the tail via key = (spawnId >= activeBoids) ? 0xFFFFFFFF : morton,
      which keeps the `texel < activeBoids` early-outs valid.
[!] GLSL3 is now REQUIRED, not optional: bitonic compare-exchange needs ^ and & on integers, and
    GLSL ES 1.00 has no bitwise operators. Morton interleaving needs them too. Good news - it is
    needed only on the sort materials, which are ours, so glslVersion: THREE.GLSL3 goes on those
    alone. The GPUComputationRenderer variable shaders and the render materials stay GLSL1, so the
    22-call-site conversion and the vendored-file patch are both avoided.
[x] SETTLED: passes per frame. A full bitonic schedule is 171 passes
    (sum 1..18), far too many per frame. Spreading it is safe - the array is a valid permutation at
    every intermediate step, so a half-finished sweep only means coherence is imperfect, never that
    birds are lost. But drift matters: at ~6 passes/frame a sweep takes ~0.5s, in which a bird moves
    ~50 units against a ~6 unit neighbour spacing. Likely needs cheap local-repair passes (small j)
    every frame plus a full sweep periodically. Measure with the true-vs-window neighbour harness
    rather than guessing.
    ANSWER: that is essentially what shipped. SORT_PASSES_PER_FRAME = 8 odd-even passes in the
    steady state (the cheap local repair), plus a one-shot full bitonic sweep to seed, plus a
    forced sweep on any real shrink. Spreading a BITONIC schedule across frames is not merely
    imperfect, it is invalid - bitonic is only correct if every key holds still for the whole
    schedule, and measured window quality was WORST at schedule end. Odd-even is monotone, so it
    is valid on live data. Window quality holds at ~25-27% of true-nearest.
[!] VERDICT ON THE WINDOW SAMPLER (measured, then reverted to random as default). Against an
    IDEAL sort - simulation frozen, full bitonic sweep, so this is the ceiling, not the SwiftShader
    floor - fraction of a bird's true 7 nearest INVISIBLE to the sampler at ~1,500 birds:
        contiguous +-11 (shipped tiers)  66% blind,  wing-touching pairs 56% mutually blind
        multi-scale strided (tested)     82% blind,  close pairs 77%   <- worse, rejected
        contiguous +-32                  50% blind,  close pairs 41%
    Even the ceiling leaves 4 in 10 wing-touching pairs blind to each other, and window blindness
    is PERSISTENT (same pairs stay blind while the order holds) and ANISOTROPIC (y bit-planes make
    it horizontal-first - the observed banding). Random sampling is equally blind instantaneously
    but its blind set rotates every second and points nowhere, so the error averages out instead of
    anchoring into knots and bands. This also explains the tuning spiral: with the sampler blind,
    widening the radii is the only lever, and at sep ~150 units the sampled far neighbours all
    repel - the push points away from the local bulk, not the unseen wing-overlap partner, so the
    flock inflates globally while overlapping locally (black knots in a loose flock).
    The window would need budgets past its cost advantage to beat random. The honest route to true
    neighbours remains Fix B below.
[ ] Fix B - GPU uniform grid. THE remaining route to exact k-nearest; the
    sort ships and works. Kept because it is the only route to EXACT k-nearest.
    Bin by cell, prefix-sum, gather the 27-neighbourhood.
    Avoid the grid-line artefacts by never letting the cell boundary be visible to the forces:
    gather the full 27 cells (not just the home cell), keep cell size >= the largest force radius,
    and take k-nearest by true distance from the gathered set rather than capping per cell.
[x] MEASURED: how far can MAX_CHECKS drop? Swept offline from one readback of the sorted texture
    (window half-width is (MAX_CHECKS - NEIGHBOR_RANDOM_PROBES)/2, so every candidate is
    evaluable without recompiling). 1,167 birds, 234 sampled, K=7. "dist ratio" is how much
    further the sampled neighbours are than the true 7 nearest - the number that matters for the
    forces, since identity does not, proximity does:

        MAX_CHECKS   window   identity   dist vs true
            12        +/- 2       4.8%      x4.60
            16        +/- 4       8.7%      x3.31
            20        +/- 6      11.2%      x2.79
            24        +/- 8      14.2%      x2.48
            28        +/-10      16.5%      x2.26
            36        +/-14      22.0%      x2.00
            44        +/-18      27.1%      x1.84
            52        +/-22      31.9%      x1.74
            60        +/-26      36.1%      x1.65
            72        +/-32      42.4%      x1.57

    Two conclusions, and the first corrects an assumption in this file:
    * There is NO plateau. Quality improves monotonically all the way to the top of the range, so
      dropping MAX_CHECKS is a genuine trade, not a free win. The hoped-for "the sort lets us cut
      the dominant cost for nothing" does not hold.
    * But the sort DID move the whole curve. Pre-sort, ultra at 73 checks gave x2.8. Post-sort,
      28 checks gives x2.26. So every preset can drop roughly 2.5x and still have a BETTER
      neighbourhood than ultra had before the sort - e.g. ultra 73 -> 28 is ~2.6x less work in
      the dominant GPGPU pass with no quality regression against the pre-sort baseline.
    * Also worth knowing: even the full +/-32 window only reaches 42% identity and x1.57. Morton
      locality is imperfect at cell seams (texel-adjacent is not always space-adjacent) and the
      odd-even sort is only approximately converged on live data. That x1.57, not x1.0, is the
      sort's realistic ceiling. Exact k-nearest still needs Fix B.
[ ] MAX_CHECKS is not one constant - QUALITY_MODES sets it per tier (low 28, medium 45, high 53,
    ultra 73), alongside numNeighbors (4/5/6/7). So this is not "cut a number", it is "where does
    each rung of the ladder sit on the curve above". Reading the tiers off it:

        low     28 checks  ->  x2.26      medium  45 checks  ->  ~x1.82
        high    53 checks  ->  ~x1.73     ultra   73 checks  ->   x1.57

    The headline: EVERY tier now beats what ULTRA delivered before the sort (x2.8), Low included.
    A phone on Low currently gets a tighter neighbourhood than a desktop on Ultra used to. That is
    the sort's real payoff - not a cost saving, a quality raise already banked across the range.
    Whether to spend it back as frame rate by shifting the ladder down a rung is a product call:
    marginal return from 28 -> 73 is 2.6x the work for 31% closer neighbours (x2.26 -> x1.57).
    Either way it fires the COUPLING warning above a second time - a looser neighbourhood is
    weaker effective alignment, and the weights were just tuned against the current values.
    NOTE on the measurement: the sweep ran under ?quality=high, so 53 checks / 6 neighbours, and
    evaluated K=7. The curve is a function of window half-width and is independent of the compiled
    MAX_CHECKS, so it transfers across tiers, but the per-tier figures above for medium and high
    are interpolated, not directly measured.
[x] COUPLING - handled. Alignment was re-tuned alongside the sort (ALIGNMENT_WEIGHT 16 -> 1 -> 2,
    SEPARATION_WEIGHT 25 -> 5, COH_WEIGHT_MAX 3.0 -> 1.0 -> 2.5, NEIGHBOR_TOPOLOGICAL on), and
    again after the simulate-what-you-show fix changed what the weights were acting on.
    Original warning, kept because it will apply again to behavioural inertia:
    do not build the sort without re-tuning alignment at the same time. ALIGNMENT_WEIGHT
    was tuned while alignment was only firing about half the time (mean in-range neighbours 0.7 of
    7), so the weight has been silently compensating for a low duty cycle. Fix the neighbourhood and
    alignment goes from intermittent to continuous, which multiplies its effective coupling several
    times over. Measured when NEIGHBOR_TOPOLOGICAL was switched on with the sampling unchanged:
    flock polarization jumped 0.831 -> 0.999. Real starling flocks do sit high (~0.96-0.99), so that
    is not automatically wrong, but 0.999 is close to a rigid block and the distinguishing feature of
    real flocks is scale-free FLUCTUATION around a high mean, not the mean itself.
[ ] Consequence: the payoff experiment for the sort is currently unmeasurable. Comparing sampling of
    73 vs 600 checks (the latter effectively giving true nearest neighbours) showed local alignment
    at 0.999 in both - the metric saturates once the flock is that ordered, so it cannot discriminate.
    Re-run it after alignment is rebalanced, using a correlation LENGTH metric rather than a local
    alignment metric.
[x] Order of work: rebalance ALIGNMENT_WEIGHT -> confirm by eye -> re-run the payoff experiment
    -> build the sort. Done except the payoff experiment, which is still open (above): measured
    xi/L 0.319 +/- 0.087 windowed vs 0.294 +/- 0.063 random, i.e. within noise. The harness caps
    at ~1,500 birds under SwiftShader, which is exactly the regime where random sampling is least
    broken, so this needs real hardware at ~22k birds via the live uUseWindow toggle.
[x] Fix A step 2 SHIPPED. Odd-even transposition in the steady state (monotone, so it is valid on
    live data - a bitonic schedule spread across frames is not, and measured worst at schedule
    end), seeded by a one-shot full bitonic sweep. Inactive birds sort to the tail ordered by
    spawn ID, so the next bird to be activated crosses the boundary AT the boundary instead of
    materialising 200,000 texels away. Window quality holds at ~25-27% of true-nearest.
    REPLACED in 0.94.1: the odd-even passes fell behind in larger flocks (1 to 3% of the true nearest at
    100,000 birds). Now a bitonic sort of a snapshot of the keys, spread over SORT_FRAMES frames, which
    then moves all birds at once: 55 to 65% at any count. From 0.95.0 each bird also remembers its seven
    and searches from them (`findNeighbors`): over 90% at 16 to 30 checks.
[!] The visible flock and the simulated flock were not the same flock. activeBoids is the
    frame-rate CAP, and the simulation count was max(activeBoids, smoothActiveBoids) floored at
    STARTING_BIRDS (MAX_BIRDS/6 = 43,690) - so showing 1,500 birds simulated ~44,000 of them and
    drew a random 1-in-29 sample scattered through a much larger, denser flock. That is the real
    reason small flocks read as sparse and uncohesive no matter how separation/alignment/cohesion
    were tuned: each visible bird's actual neighbours existed, they just weren't drawn. Now fixed -
    the simulation follows the shown count plus a small lookahead. Consequences to watch:
    * Low bird counts should finally look like small flocks rather than a thin gas.
    * The weights were all tuned against the old sampling. They may need another pass now that
      what is on screen is what is being simulated.
    * GPU cost now tracks the slider (up to ~25x cheaper at low counts), so the FPS governor is
      connected to real load for the first time. Expect it to settle rather than sit pinned.

[!] REGRESSION the sort introduced, and the next thing to fix. The four quality tiers used to
    behave alike, which is what made maxChecks a safe per-device dial. They no longer do - low
    maxChecks now clumps and only the high values look right.
    WHY IT IS NEW: before the sort, neighbours were drawn at random from the whole flock, so the
    "nearest" found were x2.8 the true nearest distance - mostly OUTSIDE the separation radius.
    Separation was firing on almost nothing in every tier, so sample quality was a SATURATED
    variable and 28 vs 73 checks were equally bad, hence equal-looking. The sort moved every tier
    into the regime where the window returns genuinely close birds (x2.26 at 28, x1.57 at 73), so
    separation now actually engages - and how much it engages varies strongly with window width.
    The tiers did not diverge because something broke; a dead variable came alive.
    MECHANISM: cohesion is averaged (line ~2805, totalCohDiff / cohCount) so its magnitude is
    immune to how many neighbours contributed. Separation and alignment have no such divisor -
    they accumulate as sums, so their magnitude tracks how many neighbours happened to land inside
    their radius, which is exactly what sample quality controls. Degrade sampling and the push
    weakens while the pull does not. Clumping, and directional rather than noisy.
    FIX (aim: invariant to sample count again, but at the good end this time):
    * numNeighbors should NOT be a quality setting. It is the model - starlings interact with ~6-7
      neighbours regardless of GPU - not the precision. Today it varies 4/5/6/7, so quality
      changes what the birds ARE. Set 7 everywhere; near free, the loop is maxChecks-bound.
    * Normalise separation and alignment by their own in-range counts, as cohesion already is.
      Then maxChecks becomes a precision/noise dial rather than a behaviour dial.
    * Costs ONE retune for all tiers, instead of four independent tunings forever.
    * NEIGHBOR_TOPOLOGICAL = 1.0 already makes alignment/cohesion scale-free - 1/(1 + (d/dbar)^p)
      measures against the bird's OWN mean neighbour distance, so inflated distances cancel.
      Separation being both metric and unnormalised is the piece that is not.
    MEASURED AND FIXED. Confirmed the causal link and the repair at 1,200 birds, metric
    nnMed/r50 (median nearest-neighbour distance over flock radius - density-independent shape):
        raw sum:     low 0.031/0.031/0.029   ultra 0.097/0.102/0.120   -> 3.4x divergence
        normalised:  low 0.106/0.090/0.093   ultra 0.106/0.107/0.097   -> 1.07x
    Flock radius r50 went from 246-260 (low) vs 44-50 (ultra), 5.3x apart, to 66-74 vs 82-101,
    1.3x apart. The old low-quality numbers are the clumping signature exactly: nnMed 7.6 against
    r50 250 means birds packed 30x tighter than the flock is wide - tight local clumps in a large
    cloud. Correction to an earlier claim in this file: ALIGNMENT was never the problem, it always
    divided by aliCount. Separation was the only unnormalised force of the three.
    Shipped as SEPARATION_NORMALIZE (1.0) with SEPARATION_REFERENCE_NEIGHBORS (3.0) as the
    magnitude reference, plus NEIGHBOR_SCALE_BY_SIZE (1.0) tying the outer radii to uBirdSize the
    way separation's collision floor already was.
    FOLLOW-UP SHIPPED: numNeighbors = 7 on all four tiers, and SEP_COH_DIST_MIN/MAX unified into
    single SEPARATION_DIST_SQ_BASE / COHESION_DIST_SQ_BASE constants scaled by bird size. The ramp
    was a SECOND density compensation pulling against the size scaling - numBirdFactor = t^0.175
    and BIRD_SIZE = 1 - 0.7*numBirdFactor are the same variable, so the effective radius was
    base * numBirdFactor * BIRD_SIZE^2. Bases chosen to reproduce the old effective radii exactly
    at PRETTY_NUMBER birds. It also fixes a real bug: SEP_COH_DIST_MIN was 0, so separation's
    radius squared ramped to ZERO at small flock sizes and separation switched off entirely,
    leaving only cohesion. Clumping by construction, worst exactly where it was reported.
    RESULT, low vs ultra at 1,200 birds - two metrics, two directions, be honest about it:
        flock radius r50    250 vs 47 (5.3x)  ->  70 vs 92 (1.3x)  ->  117-128 vs 109-116 (1.06x)
        spacing nnMed/r50   0.030 vs 0.106    ->  0.096 vs 0.103   ->  0.069 vs 0.100   (1.46x)
    Flock size and shape now match across tiers; local spacing is ~31% tighter on Low. That
    residual looks irreducible: you cannot separate from a bird you never found, and at 28 checks
    the tracked neighbours sit x2.26 from true nearest. Normalisation fixes force MAGNITUDE, not
    WHICH birds - so what remains is precision, which is the category it belongs in.
    Two changes landed together so the shift between them is unattributed, and it is 3 samples
    each under SwiftShader. Confirm by eye.
[x] COH_WEIGHT_MIN/MAX unified too -> COHESION_WEIGHT_BASE = 1.18, what the old ramp produced at
    PRETTY_NUMBER birds. Justified by the same mechanism as the distances: COHESION_DIST_SQ now
    scales with BIRD_SIZE^2, so at max birds the cohesion radius is already ~6.5 units and the
    force is confined to immediate neighbours without crushing the weight. Note the old ramp had
    the mirror image of the SEP_COH_DIST_MIN bug - it drove cohesion to ZERO at the top of the
    range, switching cohesion off entirely at max birds just as SEP_COH_DIST_MIN = 0 switched
    separation off at min birds.
    Verified no collapse at 1,200 birds/ultra: nnMed/r50 0.096-0.111 (unchanged), r50 97-99.
[!] UNTESTED REGIME, check this by eye first: at MAX birds the old ramp gave cohesion weight ~0
    and the flat value gives 1.18. That is the largest single behavioural change in this set and
    SwiftShader caps the harness near 1,300 birds, so it could not be measured. If the flock
    collapses or reads too tight at 50k-262k, COHESION_WEIGHT_BASE is the knob.
[ ] Possibly next: nothing else of this kind is left, but
    almost certainly the residual ~30% in r50. It is the model, not the precision - set it to 7
    everywhere. Also: SEPARATION_REFERENCE_NEIGHBORS 3.0 is an estimate, not a measurement; if the
    flock reads too loose raise it, too tight lower it (equivalent to scaling SEPARATION_WEIGHT).
    Measured under SwiftShader at 1,200 birds - confirm by eye at real counts.

### 2. Behavioural inertia so turns propagate as waves  -- SHIPPED
[x] BUILT AND VERIFIED. Third GPGPU texture (textureAngular) holding each bird's previous heading
    tagged with its spawn ID; the velocity shader derives the turn rate from it and low-passes it.
    * The sort permutes it in lockstep with position and velocity, off the same pre-swap key
      source. This was the part most likely to fail silently and it was built and verified first,
      with omega written but unread so the flock stayed bit-identical.
    * The spawn ID tag on the stored heading is load-bearing: the sort moves birds between texels,
      so an untagged read hands a bird its neighbour's previous heading and registers a huge
      phantom turn on exactly the frame the sort touched it.
    * FORMULATION MATTERS, and the obvious one is wrong. First attempt added the sustaining
      acceleration (omega x v) on top of the full neighbour demand. That has steady-state gain
      1/damping, so the turn amplified until it hit latCap and the clamp then discarded the
      neighbour signal. Measured: pair correlation FELL 0.55 -> 0.35 and propagation was zero.
      What works is a LOW-PASS on turn rate: omega_new = omega_cur + damping*(omega_want - omega_cur),
      where omega_want = (v x lat)/|v|^2. Steady-state gain is exactly 1 so it cannot amplify; what
      changes is only how fast a bird can CHANGE its turn, and that lag is the inertia. At
      TURN_DAMPING = 1.0 it is algebraically identical to lat, so the block is a provable no-op.
    * VERIFIED by propagation, not polarization. Peak cross-correlation lag of velocity
      fluctuations, by pair separation, at 900 birds (frames):
          separation   0-12  12-20  20-30  30-45  45-70  70-110
          inertia 0.0     0      1      0      2      0       0
          inertia 0.6     0      0      0      0      3      11
      Baseline responds simultaneously at every distance - that is first-order alignment. With
      inertia the lag rises with separation, fitting lag ~ (d - 45)/4: linear beyond a near field.
      Diffusive spreading would go as d^2 and does not fit. Short-range correlation also ROSE,
      0.268 -> 0.452, and flock geometry was unchanged (nnMed 10.1-10.3, r50 87-95 against
      9.2-10.2 / 86-89 before), so this buys coherence rather than spending it.
    * MEASUREMENT TRAP worth remembering: taking argmax of the cross-correlation PER PAIR and then
      averaging is biased toward the middle of the lag window whenever the per-pair signal is
      noisy. It reported a flat lag of ~10 at every distance, which is neither propagation nor
      diffusion - it was the estimator. Average the correlation CURVES first, then take the argmax.
[ ] Now worth retrying: TURBULENCE_WEIGHT. It is ~22% of the force budget and was standing in for
    the undulation that propagation now produces for real. Try lowering it and see what is lost.
[ ] Also unlocked: the predator agitation wave should come almost free from the same mechanism.

### 2b. Original notes
[ ] Real flocks propagate a turn as a sharp wave travelling several times faster than the birds
    fly, and linearly in time rather than diffusively. That needs heading to carry angular
    momentum - misalignment applies a torque - instead of steering straight at the neighbour
    average (Attanasi et al., Nature Physics 2014). First-order alignment, which is what we have,
    smears information instead of propagating it.
[!] SUPERSEDED: position.w is NOT free - it now carries the stable spawn ID, which the spatial
    sort requires. velocity.w carries banking plus two flags as multiples of 5. There is nowhere
    left to pack omega, so this needs a THIRD GPGPU texture. Design settled:
    * Add `textureAngular` via gpuCompute.addVariable, holding omega (turn rate) as a world-space
      3-vector, projected perpendicular to the heading each step. .w spare.
    * THE SORT MUST PERMUTE IT TOO. sortOnePass() currently permutes position and velocity off the
      same pre-swap position texture; angular has to ride along on the same compare-exchange
      decisions. Miss this and every bird's turn rate detaches from it the moment the array
      reorders - the flock would convulse rather than fly.
    * The steering block (search `float latCap = MAX_FORCE * accelMul`) becomes second order.
      Today `lat` is applied straight to vel, which is first-order alignment: it smears turn
      information instead of propagating it. Replace with a damped oscillator on heading:
          omega += (k * latDemand / speed - gamma * omega) * dt
          heading = rotate(heading, omega * dt)
      The lift limit still bounds latDemand and maxTurnBird still clamps the per-step rotation;
      they now bound omega rather than the velocity delta.
    * Gate on a single constant BEHAVIORAL_INERTIA (0.0 = exactly today's first-order behaviour,
      1.0 = full second-order) so it can be A/B'd against the current tuning without a rebuild.
    * Verify with wave propagation, not polarization: perturb one bird's heading and measure how
      the disturbance spreads. Real flocks propagate LINEARLY in time and several times faster
      than flight speed; first-order alignment spreads diffusively (distance ~ sqrt(time)). That
      distinction is the whole point of the change, and polarization cannot see it.
[x] OBSOLETE - packing is not the route any more (there is no channel to pack into), and the
    GLSL3 question resolved itself: glslVersion: THREE.GLSL3 is set on the sort material ALONE,
    which is ours. The GPGPU variable shaders and the bird material stay GLSL1, so neither the 22
    texture2D call sites nor the vendored GPUComputationRenderer pass-through shader needed
    converting, and scripts/vendor.js regeneration stays safe.
[ ] Would also give the predator agitation wave for free, and should let TURBULENCE_WEIGHT come
    down - turbulence is currently ~35% of the raw force budget and can peak at 4x MAX_FORCE, so a
    lot of the undulation is imposed noise rather than emergent.
[x] Do this AFTER the neighbourhood fix, or the waves propagate through the wrong graph - the
    neighbourhood fix is in, so this precondition is met and the work is unblocked.
[ ] COST of the third texture, measured against what is already there: memory is negligible
    (+8 MB of 24 MB at 512^2 RGBA32F, ping-ponged). The extra compute pass is negligible - it
    reads three textures and writes one, against a velocity pass that does ~73 neighbour lookups
    per bird. The real cost is the SORT: sortOnePass() renders once per permuted texture, so
    2 -> 3 is +50% on sort time, and the sort runs over all 262,144 texels regardless of how many
    birds are shown. At low bird counts the sort therefore dominates GPGPU cost, and this makes
    that worse. Mitigation worth trying first (useful on its own, independent of inertia):
    restrict the sort to the rows that actually hold birds. Not free - texels outside the
    rendered region keep whatever stale contents the alternate ping-pong buffer had, so they need
    copying or the region needs to be a genuine prefix that the schedule respects.
    DO NOT try to save time by sorting angular less often than position and velocity. The three
    must make identical compare-exchange decisions on the same frame or omega detaches from its
    bird.

### 3. Cheap wins (constants are in place - test values)
[x] SEPARATION_ANISOTROPY - starlings keep more room fore/aft than laterally, so the local
    structure is a disc perpendicular to the flight path rather than a sphere.
[x] BIRD_SIZE_SPEED_SPREAD / BIRD_SIZE_AGILITY_SPREAD - per-bird speed and turn budget from the
    existing per-bird size. Prefer agility over speed: agility adds texture without any systematic
    drift, whereas a speed spread makes big birds creep forward and can sort the flock.
[x] FLAP_RATE_HZ / FLAP_RATE_VARIANCE - wingbeat rate in real Hz instead of magic numbers.
[x] BOUNDARIES_ENABLED - single switch to fly with no box at all, to see what the flock's own
    cohesion does. Expect them to wander off-screen; it is a diagnostic, not a candidate default.

### 4. Considered and rejected / deferred
[x] Removed in 0.64.0, after measuring. The code is in the git history (0.63.4 and earlier) if any
    of these is retried:
    * Anisotropic separation (SEPARATION_ANISOTROPY, summed model only). Squashing the separation
      metric along the heading, and redirecting the escape sideways, both failed to produce the
      disc of neighbours real starlings hold: fore/aft to lateral offset ratio 0.654 / 0.607 /
      0.681 at 1.0 / 1.6 / 2.2 against an isotropic 0.637, while spacing grew (lateral 5.85 ->
      8.24). A fore/aft gap has to be held by speed, which the speed band suppresses.
    * Multi-scale neighbour window (WINDOW_MULTISCALE). Strided far samples measured worse than
      the contiguous window under an ideal sort: 82% of close pairs blind against 66%.
    * Random neighbour probes (NEIGHBOR_RANDOM_PROBES, was 8). They filled a short window with
      birds from across the flock; Low collapsed into a ball (33% of birds within a quarter
      wingspan at 20,000 birds, against 3-4% without).
    * The summed neighbour model (UNIFIED_NEIGHBOR_BLEND = 0.0) with its straggler pull,
      alignment deviation and raw or normalised separation sum. The blend replaced it.
    * Per-bird mass (BIRD_MASS_SPREAD), wind gusts (ENABLE_WIND), the targets' flip cross-fade
      (TARGET_FLIP_FADE) and depth wander (TARGET_ORBIT_Z_WANDER), 2D birds (uIs2D), and the
      cold start grown from one bird (START_AS_FLOCK = false).
[ ] Weakening the containment bowl for realism. Measured: the bowl contributes ~14.5 degrees of
    mean pitch, so invisible walls are currently a *primary* driver of vertical motion rather than
    just a container - a real realism cost. But it is the thing keeping the flock on screen, and
    the bowl is what nudges rather than bounces, so this is a genuine trade-off, not a free win.
    BOUNDARIES_ENABLED exists to measure the cost, not to ship as false.
[ ] Wingbeat frequency: ours is ~2.4-3.6Hz, real starlings ~10-14Hz. Likely a deliberate choice
    since ~11Hz at 60fps is 5.5 frames per cycle and would strobe. FLAP_RATE_HZ makes it testable
    if motion blur can carry the sub-frame motion.
[ ] Roost descent (the flock funnelling down into the reeds) - large feature, big payoff, own project.

## Bugs
[ ] Flocks burst apart and then rejoin when making big changes (up or down) to the number of birds.
[ ] The bottom edge of the reflection stretches out, is darker and doesn't blend properly. This is likely due to it being the edge of the image, edge of the render or both, meaning it has nothing to blur from. Figure out how to stop the reflection stretch and make it look like the rest of the blurred reflection.
[~] PARTIALLY FIXED - still reported as not right by eye, so leaving open. One real cause was
    found and fixed; something in the fade-in/out remains. Note that alpha itself measures clean
    in isolation: 0 discontinuities over 45 consecutive frames, and 281 birds faded / 0 popped
    across a 250 -> 900 ramp. A lead worth chasing first: at low counts a large fraction of birds
    are legitimately OUTSIDE THE FRUSTUM (birdAudit at 26 birds showed individual birds off-screen
    for 139, 120 and 73 frames of 240), because the containment box is enormous relative to the
    camera view at small flock sizes. That may be reading as a fade fault when it is a
    box-scaling one. Fixed cause was: inactive birds were frozen wherever they were last simulated, which for
    almost all of them was the start-up sphere. Raising the count thawed them into an empty patch
    of sky and they had to fly across to the flock. They are now parked on top of a live bird
    (position and velocity from the same donor), so a bird that thaws is already inside the
    murmuration. Measured: birds within 40 of the leading edge sit at a median 67-110 units from
    the flock centroid, against a flock r50 of 72-117 - i.e. at an ordinary flock radius.
[x] Birds blipping in and out of existence. THREE separate faults, all downstream of the same
    broken assumption - that a bird's texel index is its identity. Confirmed fixed on real
    hardware. (1) geometry.instanceCount was
    derived from uMaxBoids (the visible count). That was correct only while a bird's texel WAS its
    spawn ID; the Morton sort orders texels by position instead, scattering the visible birds
    through the whole simulated head of the array, so most of them fell outside the drawn range -
    and which ones changed every frame as the sort permuted. Measured before the fix: 70.5% of
    visible birds not drawn, going from 0% to 70.5% in half a second as a re-seed landed.
    (2) The draw bound had to become the HIGH-WATER simulation count since the last sweep, not the
    current one: deactivated birds keep their place in the middle of the array and push live birds
    above the shrinking count (measured maxLiveTexel 789 against a count of 763).
    (3) A re-seed lowers that bound assuming the sweep just brought every live bird inside it -
    true at that instant, but the next shrink strands more and the following sweep can be
    thousands of frames away. birdAudit on real hardware caught this: live birds cut from the draw
    for 228 of 240 frames after a slider move, recovering only over tens of seconds. Any real
    shrink now forces a sweep. Growth needs none - an activating bird enters AT the boundary.
    Debug tooling for this lives on window.starlingsDebug (sortStats) and
    window.birdAudit(frames).
[x] Figure out why the murmuration becomes fuzzier and more chaotic over time. The cohesion seems to remain, with "globs" of birds undulating and swirling around as usual, but on the outer edges (and perhaps inside, too) the birds are darting in and out instead of flying with the group in unison. Could be an alignment thing? Maybe remove or reduce the random deviation?

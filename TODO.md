# TODO list

## Features
[ ] Reduce the slider max to 50k birds and add a flame icon button to the right of the balanced button that toggles the max to 262,144 (enabling stress testing a device). Above the FPS, the text "Stress test!" shoulld appear while a value above 50k is selected. The balanced button still resets to the pretty-birds value but also resets the max to 50k.
[ ] Make another backdrop with presets for the changed variables and elements (likely the sun position and color, lighting colors, horizon, water level and reflections, and perhaps things like the bird box, camera position, etc.). Actually, maybe don't do this. It's a huge amount of work because so much is fine-tuned to the Kinderdijk background.

## Realism roadmap

Ordered by realism gained per unit of work. The two big ones are interaction-model changes,
not rendering; the cheap wins below them are already wired up as tunable constants.

### 1. Make the neighbourhood real (biggest win, and may pay for itself in frame time)
[ ] Each bird samples MAX_CHECKS (73 on ultra) birds at random from the whole flock and keeps the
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
[ ] Fix A - Morton (Z-order) sort of the bird arrays every N frames. Birds are interchangeable, so
    re-indexing is semantically free, and once index adjacency ~ spatial adjacency the existing
    stride sampling lands on real neighbours (could even read i +/- k directly).
    Blocker to solve first: the rolling fade band and the bird-count animation key off myIndex
    (vAlpha = (uActiveBoids - myIndex) / uFadeWindow), so sorting scrambles which birds are fading.
    Needs fade identity decoupled from array position, or sort only the active prefix.
[ ] Fix B - GPU uniform grid: bin by cell, prefix-sum, gather the 27-neighbourhood. Exact k-nearest.
    Avoid the grid-line artefacts by never letting the cell boundary be visible to the forces:
    gather the full 27 cells (not just the home cell), keep cell size >= the largest force radius,
    and take k-nearest by true distance from the gathered set rather than capping per cell.
[ ] Either fix should allow MAX_CHECKS to drop a lot, which is the dominant GPGPU cost.
[!] COUPLING - do not build the sort without re-tuning alignment at the same time. ALIGNMENT_WEIGHT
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
[ ] Order of work: rebalance ALIGNMENT_WEIGHT against the new duty cycle -> confirm the look by eye
    -> re-run the payoff experiment -> then build the sort.

### 2. Behavioural inertia so turns propagate as waves
[ ] Real flocks propagate a turn as a sharp wave travelling several times faster than the birds
    fly, and linearly in time rather than diffusively. That needs heading to carry angular
    momentum - misalignment applies a torque - instead of steering straight at the neighbour
    average (Attanasi et al., Nature Physics 2014). First-order alignment, which is what we have,
    smears information instead of propagating it.
[x] Needs per-bird angular velocity. position.w is now FREE for it - affinity used to live there
    but never changed over a bird's life, so it is derived from the bird index in-shader instead.
    No third texture required: pack the two angular-velocity components into that one channel.
[ ] Packing needs either GLSL3 (packHalf2x16) or manual arithmetic packing. Manual works today and
    is already precedented here - velocity.w carries banking plus two flags as multiples of 5.
    Switching to GLSL3 is worth doing but is its own change: it means converting 22 texture2D call
    sites in the page AND the vendored GPUComputationRenderer pass-through shader, which
    scripts/vendor.js regenerates - so the vendored patch has to be reapplied or upstreamed.
[ ] Would also give the predator agitation wave for free, and should let TURBULENCE_WEIGHT come
    down - turbulence is currently ~35% of the raw force budget and can peak at 4x MAX_FORCE, so a
    lot of the undulation is imposed noise rather than emergent.
[ ] Do this AFTER the neighbourhood fix, or the waves propagate through the wrong graph.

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
[ ] The bottom edge of the reflection stretches out, is darker and doesn't blend properly. This is likely due to it being the edge of the image, edge of the render or both, meaning it has nothing to blur from. Figure out how to stop the reflection stretch and make it look like the rest of the blurred reflection.
[ ] When birds are supposed to fade-in, especially when increasing with the slider, they start to pop-in. It seems like the fade-in and spawn frequency are misaligned or lose alignment.
[x] Figure out why the murmuration becomes fuzzier and more chaotic over time. The cohesion seems to remain, with "globs" of birds undulating and swirling around as usual, but on the outer edges (and perhaps inside, too) the birds are darting in and out instead of flying with the group in unison. Could be an alignment thing? Maybe remove or reduce the random deviation?

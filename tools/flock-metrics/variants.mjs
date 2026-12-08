// Variants are lists of [match, replacement] patches applied to starlings_gpu.html before the
// page is served; `match` is an exact string or a RegExp. Every patch must match exactly once.
// Keep them constants-only so the shader stays the shipped one; the knobs they touch are
// documented in the config block of the HTML.

// Applied to every run: the 'low' tier carries High-tier physics (30 checks, 8 sort passes) with
// the cheapest render stack; the sort runs every physics step and the render is throttled by the
// harness (window.__renderIntervalMs) so a SwiftShader run spends its time on the birds. The
// count-tuned values (updateDynamicParameters) are refreshed every step too: the page does that on
// RENDERED frames, which on a device is every step or so, but behind the throttle it went up to
// renderEvery steps stale - 10 s at bounce.mjs's 600, flying the zero-bird tuning after a cold start.
export const HARNESS_PATCHES = [
  // Low tier, three field-level patches keyed on the FIELD rather than its current value, so a
  // re-tune of the quality tiers in the page does not silently strand the harness (dev 0.36 moved
  // low from 12 checks / 4 sort passes / 0.8 scale, and the old literal patches stopped matching).
  // The physics values here are the harness's own research setting, held fixed across runs so
  // results stay comparable; they are deliberately NOT tied to whatever the High tier ships.
  [/(low:\s+\{.*?)renderScale: [\d.]+,(\s*)bgBlur: [\d.]+,/, "$1renderScale: 0.5,$2bgBlur: 0.3,"],
  [/(low:\s+\{.*?)maxChecks: \d+,(\s*)numNeighbors: 7,/, "$1maxChecks: 30,$2numNeighbors: 7,"],
  [/(low:\s+\{.*?)sortPasses: \d+,/, "$1sortPasses: 8,"],
  // The wallpaper's frame-rate cap is where the harness hooks in: the sort runs before the
  // readback, and a render is skipped until __renderIntervalMs of virtual time has passed.
  ["if (RENDER_MIN_INTERVAL > 0) {",
   "if (sortWorkPending && window.__harnessSortEarly) { runSortPasses(); sortWorkPending = false; }\n                if (window.__harnessSortEarly) updateDynamicParameters();\n                if (window.__renderIntervalMs > 0 && (frameTs - lastRenderTime) < window.__renderIntervalMs - 1) return;\n                if (RENDER_MIN_INTERVAL > 0) {"],
  // The flock stops growing under 30 fps (GROW_MIN_FPS), and software GL draws slower than that
  // by the wall clock, which is the clock the page reads its frame rate off: the harness's
  // flocks would stop wherever they had got to.
  [/const GROW_MIN_FPS\s*=\s*[^;]+;/, "const GROW_MIN_FPS = 0;"],
];

// A constant knob: K('NAME', 'new value'). Matched by NAME, not by its current value, so
// re-tuning the page does not silently strand every variant that touches the knob - it only
// fails if the constant is renamed or duplicated, which is the failure worth hearing about.
const K = (name, to) => [new RegExp(`const ${name.trim()}\\s*=\\s*[^;]+;`), `const ${name.trim()} = ${to};`];
const SEP = (v) => K('SEPARATION_WINGSPANS', v);
const COH = (v) => K('COHESION_WINGSPANS', v);
const COHW = (v) => K('COHESION_WEIGHT_BASE', v);
const SEPW = (v) => K('SEPARATION_WEIGHT', v);
const ALIW = (v) => K('ALIGNMENT_WEIGHT', v);
const FALLOFF = (v) => K('NEIGHBOR_FALLOFF_POWER', v);
const OVERRIDE = (v) => K('SEPARATION_OVERRIDE', v);
const OVERRIDE_START = (v) => K('SEPARATION_OVERRIDE_START', v);
const GAPLESS = (v) => K('NEIGHBOR_KERNEL_GAPLESS', v);
const CENTRALITY = (v) => K('COHESION_CENTRALITY_POWER', v);
const PF = (w, eq = '1.2') => [K('PAIR_FORCE_WEIGHT', w), K('PAIR_FORCE_EQ_WINGSPANS', eq), SEPW('0.0'), COHW('0.0')];
const TARGETW = (v) => K('TARGET_WEIGHT', v);
const TURB = (v) => K('BASE_TURBULENCE_WEIGHT', v);
const BOWL = (x, y, z) => [K('BOUNDARY_SOFT_WEIGHT_X', x), K('BOUNDARY_SOFT_WEIGHT_Y', y), K('BOUNDARY_SOFT_WEIGHT_Z', z)];
// The shipped drivers ARE the calm ones now; LOUD_DRIVERS restores what dev shipped just before
// them (0.34: weight 1.4 with the flip front, flips every 0.1-4 s, jitter 250, bowl 8/6/6).
const LOUD_DRIVERS = [TARGETW('1.4'), K('TARGET_FLIP_LOW', '100'), K('TARGET_FLIP_HIGH', '4000'), ...BOWL('8.0', '6.0', '6.0')];
const DRIVERS0 = [TARGETW('0.0'), TURB('0.0'), ...BOWL('2.0', '1.5', '1.5')];
// The bank-state turn core: how hard birds copy each other's roll, and how long a roll takes to
// build and to come off. COUPLING is the channel a turn travels along; ROLL_OUT is the memory.
const COUPLING = (v) => K('BANK_COUPLING', v);
const ROLL_IN = (v) => K('BANK_ROLL_IN_TIME', v);
const ROLL_OUT = (v) => K('BANK_ROLL_OUT_TIME', v);
const DISTRACT = (v) => K('DISTRACT_MEAN_CONCURRENT', v);
const BLENDW = (v) => K('NEIGHBOR_BLEND_WEIGHT', v);
const SALIENCE = (v) => K('NEIGHBOR_SALIENCE', v);
const FOLLOW = (v) => K('DISTRACT_FOLLOW_WEIGHT', v);
const FOLLOW_R = (v) => K('DISTRACT_FOLLOW_WINGSPANS', v);
const FOLLOW_ALIGN = (v) => K('DISTRACT_FOLLOW_ALIGN', v);

export const VARIANTS = {
  baseline: { patches: [] },
  // Falloff sharpness alone (the "gradients too gradual" hypothesis).
  falloff6: { patches: [FALLOFF('6.0')] },
  // Cohesion engaged at the actual spacing with the shipped (gapped) envelopes.
  sep2_coh8: { patches: [SEP('2.0'), COH('8.0')] },
  sep2_coh8_cohw20: { patches: [SEP('2.0'), COH('8.0'), COHW('20.0')] },
  // Polarisation levers.
  override0: { patches: [OVERRIDE('0.0')] },
  ali28: { patches: [ALIW('28.0')] },
  liquid_pol: { patches: [SEP('2.0'), COH('8.0'), OVERRIDE('0.0'), ALIW('28.0')] },
  // Literature kernel: complementary ramps over [core, sepD], override only near contact.
  lit_kernel: { patches: [SEP('2.0'), GAPLESS('1.0'), OVERRIDE_START('0.85')] },
  lit_kernel_c2: { patches: [SEP('2.0'), GAPLESS('1.0'), OVERRIDE_START('0.85'), CENTRALITY('2.0')] },
  // Summed pair force (pressure), blend carrying alignment only.
  pairforce_eq15: { patches: [...PF('0.6', '1.5')] },
  // How much of the shape is the box and the attractors?
  loud_drivers: { patches: [...LOUD_DRIVERS] },            // the 0.34 attractors and bowl
  drivers0: { patches: [...DRIVERS0] },
  pairforce_drivers0: { patches: [...PF('0.6'), ...DRIVERS0] },
  pf_calm: { patches: [...PF('0.6')] },                      // pair force with the shipped (calm) drivers
  lit_calm: { patches: [SEP('2.0'), GAPLESS('1.0'), OVERRIDE_START('0.85')] },
  // Bank-state turn core sweeps (propagation.mjs is the tool for these).
  coupling0: { patches: [COUPLING('0.0')] },          // no roll copying: the control
  coupling15: { patches: [COUPLING('0.15')] },
  coupling50: { patches: [COUPLING('0.5')] },
  rollout_fast: { patches: [ROLL_OUT('0.14')] },      // little memory in the roll
  rollout_slow: { patches: [ROLL_OUT('0.40')] },
  memoryless: { patches: [ROLL_OUT('0.10')] },        // roll out as fast as in
  no_initiators: { patches: [DISTRACT('0.0')] },
  initiators3: { patches: [DISTRACT('3.0')] },
  // Does the flock have any BANK HEADROOM? At the shipped weights every bird sits near the
  // physical roll cap, so no manoeuvre can stand out from the crowd. This calms the drivers that
  // hold them cranked over, to see whether bank spreads out and an initiator becomes visible.
  nosalience: { patches: [SALIENCE('0.0')] },   // the shipped default since 0.38; kept as a name
  salience4: { patches: [SALIENCE('4.0')] },    // the 0.37 attention rule, for comparison
  // Following the initiator (DISTRACT_FOLLOW_*): the control, radius and weight sweeps.
  nofollow: { patches: [FOLLOW('0.0')] },
  follow_r4: { patches: [FOLLOW_R('4.0')] },
  follow_r16: { patches: [FOLLOW_R('16.0')] },
  follow_w2: { patches: [FOLLOW('2.0')] },
  follow_align0: { patches: [FOLLOW_ALIGN('0.0')] },
  follow_align1: { patches: [FOLLOW_ALIGN('1.0')] },
  // Kick measurements need free distraction slots: with the shipped cap of 3 the natural
  // distractions hold them and starlingsDebug.distract() is refused, so only the first kick of a
  // run lands. Raising the CAP does not raise the RATE (Little's law governs the count), so the
  // flock is the shipped one with room for the harness to add an initiator on demand.
  kickroom: { patches: [K('DISTRACT_MAX', '8')] },
  kickroom_nofollow: { patches: [K('DISTRACT_MAX', '8'), FOLLOW('0.0')] },
  kickroom_sal4: { patches: [K('DISTRACT_MAX', '8'), SALIENCE('4.0')] },
  kickroom_r16: { patches: [K('DISTRACT_MAX', '8'), FOLLOW_R('16.0')] },
  kickroom_w2: { patches: [K('DISTRACT_MAX', '8'), FOLLOW('2.0')] },
  // Reaction time (REACTION_TIME_MS): the control, and a field-speed setting.
  kickroom_react0: { patches: [K('DISTRACT_MAX', '8'), K('REACTION_TIME_MS', '0')] },
  kickroom_react40: { patches: [K('DISTRACT_MAX', '8'), K('REACTION_TIME_MS', '40')] },
  react0: { patches: [K('REACTION_TIME_MS', '0')] },
  // Selectivity sweep on the contrast band. The shipped 45/70 sits at the flock oddity p90, where
  // only a real outlier trips it; _lo drops it to just above the p50 (~27), which fires on a large
  // minority of neighbours and behaves like a general alignment boost.
  kickroom_lo: { patches: [K('DISTRACT_MAX', '8'), K('SALIENCE_START_DEG', '30.0'), K('SALIENCE_FULL_DEG', '55.0')] },
  kickroom_w8: { patches: [K('DISTRACT_MAX', '8'), SALIENCE('8.0')] },
  salience_lo: { patches: [K('SALIENCE_START_DEG', '30.0'), K('SALIENCE_FULL_DEG', '55.0')] },
  calm_bank: { patches: [BLENDW('2.0'), ...BOWL('2.0', '3.0', '1.5'), DISTRACT('0.0')] },
  calm_bank_nosal: { patches: [BLENDW('2.0'), ...BOWL('2.0', '3.0', '1.5'), DISTRACT('0.0'), SALIENCE('0.0')] },
};

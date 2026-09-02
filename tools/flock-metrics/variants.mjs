// Variants are lists of [exactString, replacement] patches applied to starlings_gpu.html before
// the page is served. Every patch must match exactly once. Keep them constants-only so the shader
// stays the shipped one; the knobs they touch are documented in the config block of the HTML.

// Applied to every run: the 'low' tier carries High-tier physics (30 checks, 8 sort passes) with
// the cheapest render stack; the sort runs every physics step and the render is throttled by the
// harness (window.__renderIntervalMs) so a SwiftShader run spends its time on the birds.
export const HARNESS_PATCHES = [
  ["low:    { label: 'Low',    qualIcon: 'Starlings_q1.svg', battery: 'leaf',               renderScale: 0.7,  bgBlur: 0.3,  dprCap: 1,   aaSamples: 1, maxChecks: 12, numNeighbors: 7, swarmShadows: false, birdShadows: false, wallpaperFps: 30,  sortPasses: 4,  prettyScale: 0.6, waterReflection: false },",
   "low:    { label: 'Low',    qualIcon: 'Starlings_q1.svg', battery: 'leaf',               renderScale: 0.5,  bgBlur: 0.3,  dprCap: 1,   aaSamples: 1, maxChecks: 30, numNeighbors: 7, swarmShadows: false, birdShadows: false, wallpaperFps: 30,  sortPasses: 8,  prettyScale: 0.6, waterReflection: false },"],
  ["const RENDER_MIN_INTERVAL = WALLPAPER_RENDER_FPS > 0 ? 1000 / WALLPAPER_RENDER_FPS : 0;",
   "const RENDER_MIN_INTERVAL = WALLPAPER_RENDER_FPS > 0 ? 1000 / WALLPAPER_RENDER_FPS : 0; /*harness*/"],
  ["if (RENDER_MIN_INTERVAL > 0 && (now - lastRenderTime) < RENDER_MIN_INTERVAL - 1) {",
   "if (sortWorkPending && window.__harnessSortEarly) { runSortPasses(); sortWorkPending = false; }\n                if ((window.__renderIntervalMs || RENDER_MIN_INTERVAL) > 0 && (now - lastRenderTime) < (window.__renderIntervalMs || RENDER_MIN_INTERVAL) - 1) {"],
];

// A constant knob: K('NAME', 'shipped value', 'new value'). The shipped value must be current.
const K = (name, from, to) => [`const ${name} = ${from};`, `const ${name} = ${to};`];
const SEP = (v) => K('SEPARATION_WINGSPANS', '5.0', v);
const COH = (v) => K('COHESION_WINGSPANS', '16.0', v);
const COHW = (v) => K('COHESION_WEIGHT_BASE', '10.0', v);
const SEPW = (v) => K('SEPARATION_WEIGHT', '4.0', v);
const ALIW = (v) => K('ALIGNMENT_WEIGHT', '14.0', v);
const FALLOFF = (v) => K('NEIGHBOR_FALLOFF_POWER', '3.0', v);
const OVERRIDE = (v) => K('SEPARATION_OVERRIDE', '1.0', v);
const OVERRIDE_START = (v) => K('SEPARATION_OVERRIDE_START', '0.55', v);
const GAPLESS = (v) => K('NEIGHBOR_KERNEL_GAPLESS', '0.0', v);
const CENTRALITY = (v) => K('COHESION_CENTRALITY_POWER', '1.0', v);
const PF = (w, eq = '2.0') => [K('PAIR_FORCE_WEIGHT', '0.0', w), K('PAIR_FORCE_EQ_WINGSPANS', '2.0', eq), SEPW('0.0'), COHW('0.0')];
const TARGETW = (v) => K('TARGET_WEIGHT', '0.3', v);
const TURB = (v) => K('BASE_TURBULENCE_WEIGHT', '0.06', v);
const BOWL = (x, y, z) => [K('BOUNDARY_SOFT_WEIGHT_X', '4.0', x), K('BOUNDARY_SOFT_WEIGHT_Y', '3.0', y), K('BOUNDARY_SOFT_WEIGHT_Z', '3.0', z)];
// The shipped drivers ARE the calm ones now; LOUD_DRIVERS restores the pre-0.33 values.
const LOUD_DRIVERS = [TARGETW('0.8'), K('TARGET_JITTER_SPREAD', '80.0', '250.0'), K('TARGET_FLIP_LOW', '2000', '100'), K('TARGET_FLIP_HIGH', '8000', '2000'), ...BOWL('8.0', '6.0', '6.0')];
const DRIVERS0 = [TARGETW('0.0'), TURB('0.0'), ...BOWL('2.0', '1.5', '1.5')];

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
  loud_drivers: { patches: [...LOUD_DRIVERS] },            // the pre-0.33 attractors and bowl
  drivers0: { patches: [...DRIVERS0] },
  pairforce_drivers0: { patches: [...PF('0.6'), ...DRIVERS0] },
  pf_calm: { patches: [...PF('0.6')] },                      // pair force with the shipped (calm) drivers
  lit_calm: { patches: [SEP('2.0'), GAPLESS('1.0'), OVERRIDE_START('0.85')] },
};

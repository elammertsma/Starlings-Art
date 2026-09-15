/**
 * A/B spec for `node tools/measure-live.js --variants=tools/variants.example.js`.
 *
 * Each entry becomes public/_m_<name>.html: a copy of starlings_gpu.html with `edits`
 * applied and the recorder injected. Every find string must match EXACTLY ONCE, so a
 * stale patch fails loudly instead of quietly measuring the unmodified build.
 *
 * Change one knob per variant. The jitter hunt that produced this harness compared five
 * of them and found that four made no difference and one accounted for nearly all of it -
 * which is only visible when they are isolated.
 */
module.exports = [
  { name: 'a', label: 'current', edits: [] },

  { name: 'b', label: 'no turn lag',
    edits: [['const BANK_LEAD_TIME = 0.35;', 'const BANK_LEAD_TIME = 0.0;']] },

  { name: 'c', label: 'no symmetry noise',
    edits: [['- 0.5) * 0.01;', '- 0.5) * 0.0;']] },

  { name: 'd', label: 'legacy banking',
    edits: [['const BANKING_PHYSICAL     = 1.0;', 'const BANKING_PHYSICAL     = 0.0;']] },

  { name: 'e', label: 'no wing morph',
    edits: [['const MORPH_ENABLE      = 1.0;', 'const MORPH_ENABLE      = 0.0;']] },

  // The burst ceiling, off vs shipped. Watch the burst% and mph columns: the point of the
  // change is that `mph mean` does NOT move while `mph max` and `burst%` do.
  { name: 'f', label: 'no burst',
    edits: [['const BURST_CEILING = 1.33;', 'const BURST_CEILING = 1.00;']] },
];

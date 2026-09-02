/**
 * Reads facts out of starlings_gpu.html so the tools can never drift from what ships.
 *
 * Nothing here hard-codes a tunable. Constants are scraped from the config block and the
 * bird mesh is built by CALLING the simulation's own buildBirdMeshData() - the same pure
 * function the page calls - so a geometry change shows up in the tools automatically.
 *
 * If an anchor below stops matching, the error says which one and where to look. That is
 * deliberate: a silently-stale harness is worse than a broken one.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..', '..');
const SIM = path.join(ROOT, 'starlings_gpu.html');

// The sweeps call constants() per vertex per pose - hundreds of thousands of times - so the
// read and the parse are cached against the file's mtime. Edit the sim and the next call
// re-reads it; nothing goes stale, and verify-poses drops from over two minutes to ~10s.
let _cache = { mtime: 0, src: null, consts: null };
function sourceStamp() {
  if (!fs.existsSync(SIM)) throw new Error(`starlings_gpu.html not found at ${SIM}`);
  return fs.statSync(SIM).mtimeMs;
}
function readSource() {
  const m = sourceStamp();
  if (_cache.mtime !== m || _cache.src === null) {
    _cache = { mtime: m, src: fs.readFileSync(SIM, 'utf8'), consts: null };
  }
  return _cache.src;
}

/**
 * Every numeric `const NAME = value;` in the config block, as a plain object.
 * Pass `require` a list of names you depend on and it throws if any went missing -
 * that is what catches a rename before it silently changes your results.
 */
function constants(required = []) {
  const src = readSource();
  if (_cache.consts) {
    const miss = required.filter(n => !(n in _cache.consts));
    if (miss.length) throw new Error(`Constants not found in starlings_gpu.html: ${miss.join(', ')}`);
    return _cache.consts;
  }
  const C = {};
  // No trailing-terminator requirement: several config lines omit the semicolon
  // (BIRD_WINGSPAN_HALF among them) and were silently missed when this demanded one.
  for (const m of src.matchAll(/const ([A-Z][A-Z0-9_]*)\s*=\s*(-?[\d.]+)/g)) {
    C[m[1]] = parseFloat(m[2]);
  }
  // A few tunables are declared `let` because updateDynamicParameters() retunes them.
  for (const m of src.matchAll(/let ([A-Z][A-Z0-9_]*)\s*=\s*(-?[\d.]+)/g)) {
    if (!(m[1] in C)) C[m[1]] = parseFloat(m[2]);
  }
  // Shader #defines that are DERIVED from a config constant rather than declared with
  // their own name. Add to this map when a new one appears, or the tools will not see it.
  if (C.BIRD_WINGSPAN_HALF !== undefined) C.MORPH_SPAN_MAX = C.BIRD_WINGSPAN_HALF;

  const missing = required.filter(n => !(n in C));
  if (missing.length) {
    throw new Error(
      `Constants not found in starlings_gpu.html: ${missing.join(', ')}\n` +
      `They were probably renamed or changed shape. Update the caller in tools/ to match.`);
  }
  _cache.consts = C;
  return C;
}

/** Extracts one top-level function's source text by name, for evaluation here. */
function extractFunction(src, name, returnAnchor) {
  const start = src.indexOf(`function ${name}(`);
  if (start < 0) throw new Error(`function ${name}() not found in starlings_gpu.html`);
  const ret = src.indexOf(returnAnchor, start);
  if (ret < 0) {
    throw new Error(
      `Could not find the return anchor for ${name}():\n  ${returnAnchor}\n` +
      `The function's return statement changed. Update returnAnchor in tools/lib/sim-source.js.`);
  }
  // The function closes on the next line that is exactly its indentation + '}'.
  const close = src.indexOf('\n        }', ret);
  if (close < 0) throw new Error(`Could not find the closing brace of ${name}().`);
  return src.slice(start, close + 10);
}

/**
 * The bird mesh, built by the simulation's own builder.
 * Returns { positions, normals, rigs, indices } exactly as the page receives it.
 */
function meshData({ ringSegments } = {}) {
  const src = readSource();
  const C = constants(['MORPH_HAND_LO', 'MORPH_HAND_HI']);
  const segs = ringSegments ?? C.BODY_RING_SEGMENTS ?? 8;
  const fnText = extractFunction(src, 'buildBirdMeshData',
    'return { positions, normals, rigs, indices: new Uint16Array(indices) };');
  const build = new Function(`${fnText}; return buildBirdMeshData;`)();
  return build(C.MORPH_HAND_LO, C.MORPH_HAND_HI, segs);
}

/**
 * The same mesh expanded into flat triangles for rendering:
 *   { tris: [[v,v,v], ...], rigs: [[r,r,r], ...] }
 * where each v is [x, y, z] and each r is the vertex's aRig [handWeight, isWing, isTail].
 */
function meshTriangles(opts) {
  const m = meshData(opts);
  const tris = [], rigs = [];
  for (let i = 0; i < m.indices.length; i += 3) {
    const tri = [], rig = [];
    for (let k = 0; k < 3; k++) {
      const vi = m.indices[i + k];
      tri.push([m.positions[vi * 3], m.positions[vi * 3 + 1], m.positions[vi * 3 + 2]]);
      rig.push([m.rigs[vi * 3], m.rigs[vi * 3 + 1], m.rigs[vi * 3 + 2]]);
    }
    tris.push(tri); rigs.push(rig);
  }
  return { tris, rigs };
}

/** The 7-point wing outline, read out of the config block (used by the pose sweeps). */
function wingOutline() {
  const src = readSource();
  const start = src.indexOf('const wing = [');
  if (start < 0) throw new Error('const wing = [ ... ] not found - the wing outline moved.');
  const end = src.indexOf('];', start);
  const rows = [...src.slice(start, end).matchAll(/\[\s*(-?[\d.]+),\s*(-?[\d.]+),\s*(-?[\d.]+),\s*(-?[\d.]+)\s*\]/g)];
  if (!rows.length) throw new Error('Could not parse the wing outline rows.');
  return rows.map(r => [parseFloat(r[1]), parseFloat(r[2]), parseFloat(r[3]), parseFloat(r[4])]);
}

module.exports = { ROOT, SIM, readSource, constants, meshData, meshTriangles, wingOutline };

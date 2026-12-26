// A map from whole numbers (0 and up, as large as a double holds exactly) to numbers, for tables of some
// hundred thousand entries: a Map boxes every key that needs more than 31 bits, which this does not.
// get() of a key that was never set gives undefined, as a Map's does.
export function createNumberMap(expected = 1024) {
  let size = 2 ** Math.ceil(Math.log2(expected * 2));
  let keys = new Float64Array(size).fill(-1);
  let values = new Float64Array(size);
  let count = 0;
  const slot = (key) => {
    const low = key % 4294967296;
    let h = Math.imul(low ^ Math.imul((key - low) / 4294967296, 0x9e3779b1), 0x85ebca6b);
    h ^= h >>> 15;
    let i = Math.imul(h, 0xc2b2ae35) >>> 7 & (size - 1);
    while (keys[i] !== key && keys[i] !== -1) i = (i + 1) & (size - 1);
    return i;
  };
  function grow() {
    const k0 = keys, v0 = values;
    size *= 2;
    keys = new Float64Array(size).fill(-1);
    values = new Float64Array(size);
    for (let j = 0; j < k0.length; j++) {
      if (k0[j] === -1) continue;
      const i = slot(k0[j]);
      keys[i] = k0[j];
      values[i] = v0[j];
    }
  }
  return {
    get(key) {
      const i = slot(key);
      return keys[i] === key ? values[i] : undefined;
    },
    set(key, value) {
      const i = slot(key);
      if (keys[i] !== key) {
        keys[i] = key;
        count++;
      }
      values[i] = value;
      if (count * 2 > size) grow();
    },
  };
}

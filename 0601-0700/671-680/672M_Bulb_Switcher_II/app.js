// 672. Bulb Switcher II
// https://leetcode.com/problems/bulb-switcher-ii/description/
// T.C.: O(1)
// S.C.: O(1)
/**
 * @param {number} n
 * @param {number} presses
 * @return {number}
 */
var flipLights = function (n, presses) {
  n = Math.min(n, 6);
  const seen = new Set();
  const shift = Math.max(0, 6 - n);
  for (let cand = 0; cand < 16; cand++) {
    const bcount = cand.toString(2).replace(/0/g, '').length;
    if (bcount % 2 === presses % 2 && bcount <= presses) {
      let lights = 0;
      if (((cand >> 0) & 1) > 0) lights ^= 0b111111 >> shift;
      if (((cand >> 1) & 1) > 0) lights ^= 0b010101 >> shift;
      if (((cand >> 2) & 1) > 0) lights ^= 0b101010 >> shift;
      if (((cand >> 3) & 1) > 0) lights ^= 0b100100 >> shift;
      seen.add(lights);
    }
  }
  return seen.size;
};

var n = 1,
  presses = 1;
var expected = 2;
var result = flipLights(n, presses);
console.log(result, result === expected);

var n = 2,
  presses = 1;
var expected = 3;
var result = flipLights(n, presses);
console.log(result, result === expected);

var n = 3,
  presses = 1;
var expected = 4;
var result = flipLights(n, presses);
console.log(result, result === expected);

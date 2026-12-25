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
  n = Math.min(n, 3);
  if (presses === 0) return 1;
  if (presses === 1) return n === 1 ? 2 : n === 2 ? 3 : 4;
  if (presses === 2) return n === 1 ? 2 : n === 2 ? 4 : 7;
  return n == 1 ? 2 : n == 2 ? 4 : 8;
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

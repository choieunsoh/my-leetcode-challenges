// 3964. Minimum Lights to Illuminate a Road
// https://leetcode.com/problems/minimum-lights-to-illuminate-a-road/description/
// T.C.: O(n)
// S.C.: O(n)
/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function (lights) {
  const n = lights.length;
  const diff = Array.from({ length: n + 1 }, () => 0);

  for (let i = 0; i < n; i++) {
    const v = lights[i];
    if (v > 0) {
      diff[Math.max(0, i - v)] += 1;
      diff[Math.min(n, i + v + 1)] -= 1;
    }
  }
  diff[n] += 1;

  let isLit = 0;
  let len = 0;
  let result = 0;
  for (let i = 0; i <= n; i++) {
    isLit += diff[i];
    if (isLit > 0) {
      result += Math.ceil(len / 3);
      len = 0;
    } else {
      len++;
    }
  }

  return result;
};

var lights = [0, 0, 0, 0];
var expected = 2;
var result = minLights(lights);
console.log(result, result === expected);

var lights = [0, 0, 0, 2, 0];
var expected = 1;
var result = minLights(lights);
console.log(result, result === expected);

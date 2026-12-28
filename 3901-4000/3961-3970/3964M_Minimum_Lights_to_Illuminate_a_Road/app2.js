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
  const changes = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) {
    if (lights[i] === 0) continue;
    changes[Math.max(0, i - lights[i])]++;
    changes[Math.min(n, i + lights[i] + 1)]--;
  }
  let installed = 0;
  let coverage = 0;
  let additionalThrough = -1;
  for (let i = 0; i < n; i++) {
    coverage += changes[i];
    if (coverage === 0 && i > additionalThrough) {
      // Place the new bulb as far right as possible while still covering i.
      additionalThrough = Math.min(n - 1, i + 1) + 1;
      installed++;
    }
  }
  return installed;
};

var lights = [0, 0, 0, 0];
var expected = 2;
var result = minLights(lights);
console.log(result, result === expected);

var lights = [0, 0, 0, 2, 0];
var expected = 1;
var result = minLights(lights);
console.log(result, result === expected);

// 3500. Minimum Cost to Divide Array Into Subarrays
// https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays/description/
// T.C.: O(n^2)
// S.C.: O(n)
/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function (nums, cost, k) {
  const n = nums.length;
  const s = new Array(n + 1).fill(0);
  const c = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) {
    s[i + 1] = s[i] + nums[i];
    c[i + 1] = c[i] + cost[i];
  }

  const f = new Array(n + 1).fill(Infinity);
  f[0] = 0;
  for (let i = 1; i <= n; i++) {
    for (let j = 0; j < i; j++) {
      const val = f[j] + s[i] * (c[i] - c[j]) + k * (c[n] - c[j]);
      if (val < f[i]) {
        f[i] = val;
      }
    }
  }
  return f[n];
};

var nums = [3, 1, 4],
  cost = [4, 6, 6],
  k = 1;
var expected = 110;
var result = minimumCost(nums, cost, k);
console.log(result, result === expected);

var nums = [4, 8, 5, 1, 14, 2, 2, 12, 1],
  cost = [7, 2, 8, 4, 2, 2, 1, 1, 2],
  k = 7;
var expected = 985;
var result = minimumCost(nums, cost, k);
console.log(result, result === expected);

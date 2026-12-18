// 3500. Minimum Cost to Divide Array Into Subarrays
// https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays/description/
// T.C.: O(n)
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

  const f = new Array(n + 1).fill(0);
  const q = new Int32Array(n + 1);
  let head = 0;
  let tail = 1;

  for (let i = 1; i <= n; i++) {
    const slope = s[i] + k;
    while (tail - head >= 2) {
      const a = q[head];
      const b = q[head + 1];
      if (f[b] - f[a] <= slope * (c[b] - c[a])) {
        head++;
      } else {
        break;
      }
    }

    const j = q[head];
    f[i] = f[j] + s[i] * (c[i] - c[j]) + k * (c[n] - c[j]);

    while (tail - head >= 2) {
      const a = q[tail - 2];
      const b = q[tail - 1];
      if (BigInt(f[b] - f[a]) * BigInt(c[i] - c[b]) >= BigInt(f[i] - f[b]) * BigInt(c[b] - c[a])) {
        tail--;
      } else {
        break;
      }
    }
    q[tail++] = i;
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

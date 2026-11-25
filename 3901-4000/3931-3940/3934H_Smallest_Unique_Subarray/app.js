// 3934. Smallest Unique Subarray
// https://leetcode.com/problems/smallest-unique-subarray/description/
// T.C.: O(n log n)
// S.C.: O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var smallestUniqueSubarray = function (nums) {
  const BASE = 911382323;

  const n = nums.length;
  const hash = new Uint32Array(n + 1);
  const powers = new Uint32Array(n + 1);
  powers[0] = 1;

  // Compute prefix hashes and powers of BASE
  for (let i = 0; i < n; ++i) {
    hash[i + 1] = (Math.imul(hash[i], BASE) + nums[i]) >>> 0;
    powers[i + 1] = Math.imul(powers[i], BASE) >>> 0;
  }

  const check = (length) => {
    const counts = new Map();

    for (let left = 0; left + length <= n; ++left) {
      const right = left + length;

      const key = (hash[right] - Math.imul(hash[left], powers[length])) >>> 0;
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }

    for (const times of counts.values()) {
      if (times === 1) {
        return true;
      }
    }
    return false;
  };

  let lo = 1;
  let hi = n;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);

    if (check(mid)) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }

  return lo;
};

var nums = [3, 3, 3];
var expected = 3;
var result = smallestUniqueSubarray(nums);
console.log(result, result === expected);

var nums = [2, 1, 2, 3, 3];
var expected = 1;
var result = smallestUniqueSubarray(nums);
console.log(result, result === expected);

var nums = [1, 1, 2, 2, 1];
var expected = 2;
var result = smallestUniqueSubarray(nums);
console.log(result, result === expected);

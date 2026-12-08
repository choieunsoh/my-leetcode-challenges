// 2256. Minimum Average Difference
// https://leetcode.com/problems/minimum-average-difference/description/
// T.C.: O(n)
// S.C.: O(1)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function (nums) {
  const n = nums.length;
  const total = nums.reduce((a, b) => a + b, 0);
  let left = 0;
  let best = Infinity;
  let result = 0;
  for (let i = 0; i < n; i++) {
    left += nums[i];
    const diff = Math.abs(Math.floor(left / (i + 1)) - Math.floor((total - left) / Math.max(n - i - 1, 1))); // nothing on the right: 0 / 1 = 0
    if (diff < best) {
      [best, result] = [diff, i];
    }
  }
  return result;
};

var nums = [2, 5, 3, 9, 5, 3];
var expected = 3;
var result = minimumAverageDifference(nums);
console.log(result, result === expected);

var nums = [0];
var expected = 0;
var result = minimumAverageDifference(nums);
console.log(result, result === expected);

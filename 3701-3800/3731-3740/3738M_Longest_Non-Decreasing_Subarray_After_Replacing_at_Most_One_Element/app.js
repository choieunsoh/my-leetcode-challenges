// 3738. Longest Non-Decreasing Subarray After Replacing at Most One Element
// https://leetcode.com/problems/longest-non-decreasing-subarray-after-replacing-at-most-one-element/description/
// T.C.: O(n)
// S.C.: O(1)
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function (nums) {
  const n = nums.length;
  let result = 1;
  let pre = 0;
  let l = 0;
  while (l < n) {
    let r = l;
    while (r + 1 < n && nums[r] <= nums[r + 1]) {
      r++;
    }
    const length = r - l + 1;
    result = Math.max(result, Math.min(n, length + 1));
    if (l > 0 && (pre === 1 || length === 1 || nums[l - 2] <= nums[l] || nums[l - 1] <= nums[l + 1])) {
      result = Math.max(result, pre + length);
    }
    pre = length;
    l = r + 1;
  }
  return result;
};

var nums = [1, 2, 3, 1, 2];
var expected = 4;
var result = longestSubarray(nums);
console.log(result, result === expected);

var nums = [2, 2, 2, 2, 2];
var expected = 5;
var result = longestSubarray(nums);
console.log(result, result === expected);

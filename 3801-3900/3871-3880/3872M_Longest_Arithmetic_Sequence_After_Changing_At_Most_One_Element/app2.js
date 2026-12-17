// 3872. Longest Arithmetic Sequence After Changing At Most One Element
// https://leetcode.com/problems/longest-arithmetic-sequence-after-changing-at-most-one-element/description/
// T.C.: O(n)
// S.C.: O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function (nums) {
  const n = nums.length;
  if (n <= 2) return n;

  const diff = new Int32Array(n - 1);
  for (let i = 0; i < n - 1; i++) {
    diff[i] = nums[i + 1] - nums[i];
  }

  const leftRun = new Int32Array(n - 1);
  leftRun[0] = 1;
  for (let i = 1; i < n - 1; i++) {
    leftRun[i] = diff[i] === diff[i - 1] ? leftRun[i - 1] + 1 : 1;
  }

  const rightRun = new Int32Array(n - 1);
  rightRun[n - 2] = 1;
  for (let i = n - 3; i >= 0; i--) {
    rightRun[i] = diff[i] === diff[i + 1] ? rightRun[i + 1] + 1 : 1;
  }

  let maxRun = 0;
  for (let i = 0; i < n - 1; i++) {
    if (leftRun[i] > maxRun) maxRun = leftRun[i];
  }

  let result = Math.min(n, maxRun + 2);

  for (let k = 1; k < n - 1; k++) {
    const s = nums[k + 1] - nums[k - 1];
    if (s % 2 === 0) {
      const d = s / 2;
      const l = k - 2 >= 0 && diff[k - 2] === d ? leftRun[k - 2] : 0;
      const r = k + 1 < n - 1 && diff[k + 1] === d ? rightRun[k + 1] : 0;
      const len = l + r + 3;
      if (len > result) result = len;
    }
  }

  return result;
};

var nums = [9, 7, 5, 10, 1];
var expected = 5;
var result = longestArithmetic(nums);
console.log(result, result === expected ? 'PASS' : 'FAIL');

var nums = [1, 2, 6, 7];
var expected = 3;
var result = longestArithmetic(nums);
console.log(result, result === expected ? 'PASS' : 'FAIL');

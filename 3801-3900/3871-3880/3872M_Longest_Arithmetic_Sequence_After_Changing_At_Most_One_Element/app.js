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

  // pre[i]: the longest arithmetic subarray ending at nums[i]
  // Store the length and common difference, respectively
  const pre = Array.from({ length: n }, () => [1, 0]);

  let result = 1;

  for (let i = 1; i < n; i++) {
    const d = nums[i] - nums[i - 1];

    if (pre[i - 1][1] === d) {
      pre[i] = [pre[i - 1][0] + 1, d];
    } else {
      pre[i] = [2, d];
    }

    result = Math.max(result, pre[i][0]);
  }

  // The entire array is already an arithmetic subarray
  if (result === n) {
    return n;
  }

  // Modify an element adjacent to the longest arithmetic subarray;
  // this always increases its length by 1
  result++;

  // suf[i]: the longest arithmetic subarray starting at nums[i]
  const suf = Array.from({ length: n }, () => [1, 0]);

  for (let i = n - 2; i >= 0; i--) {
    const d = nums[i + 1] - nums[i];

    if (suf[i + 1][1] === d) {
      suf[i] = [suf[i + 1][0] + 1, d];
    } else {
      suf[i] = [2, d];
    }
  }

  // Enumerate the element to modify
  for (let i = 1; i < n - 1; i++) {
    const d = nums[i + 1] - nums[i - 1];

    // The modified element must be an integer
    if (d % 2 !== 0) {
      continue;
    }

    const diff = d / 2;

    // Case 1: Append two elements to the left arithmetic subarray
    if (pre[i - 1][1] === diff) {
      result = Math.max(result, pre[i - 1][0] + 2);
    }

    // Case 2: Prepend two elements to the right arithmetic subarray
    if (suf[i + 1][1] === diff) {
      result = Math.max(result, suf[i + 1][0] + 2);
    }

    // Case 3: Connect the arithmetic subarrays on both sides
    if (pre[i - 1][1] === diff && suf[i + 1][1] === diff) {
      result = Math.max(result, pre[i - 1][0] + suf[i + 1][0] + 1);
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

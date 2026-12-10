// 2295. Replace Elements in an Array
// https://leetcode.com/problems/replace-elements-in-an-array/description/
// T.C.: O(n + m)
// S.C.: O(n)
/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function (nums, operations) {
  const n = nums.length;
  const pos = new Map();
  for (let i = 0; i < n; i++) {
    pos.set(nums[i], i);
  }

  for (const [x, y] of operations) {
    const index = pos.get(x);
    nums[index] = y;
    pos.delete(x);
    pos.set(y, index);
  }

  return nums;
};

var nums = [1, 2, 4, 6],
  operations = [
    [1, 3],
    [4, 7],
    [6, 1],
  ];
var expected = [3, 2, 7, 1];
var result = arrayChange(nums, operations);
console.log(result, result.toString() === expected.toString());

var nums = [1, 2],
  operations = [
    [1, 3],
    [2, 1],
    [3, 2],
  ];
var expected = [2, 1];
var result = arrayChange(nums, operations);
console.log(result, result.toString() === expected.toString());

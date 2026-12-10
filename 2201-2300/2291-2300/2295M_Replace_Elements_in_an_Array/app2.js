// 2295. Replace Elements in an Array
// https://leetcode.com/problems/replace-elements-in-an-array/description/
// T.C.: O(n + m)
// S.C.: O(m)
/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function (nums, operations) {
  const trans = new Map();
  const m = operations.length;
  for (let i = m - 1; i >= 0; --i) {
    const [x, y] = operations[i];
    trans.set(x, trans.has(y) ? trans.get(y) : y);
  }

  for (let i = 0; i < nums.length; i++) {
    if (trans.has(nums[i])) {
      nums[i] = trans.get(nums[i]);
    }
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

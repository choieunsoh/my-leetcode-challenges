// 3732. Maximum Product of Three Elements After One Replacement
// https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/description/
// T.C.: O(n log n)
// S.C.: O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  nums.sort((a, b) => Math.abs(b) - Math.abs(a));
  return Math.abs(nums[0]) * Math.abs(nums[1]) * 100000;
};

var nums = [-5, 7, 0];
var expected = 3500000;
var result = maxProduct(nums);
console.log(result, result === expected);

var nums = [-4, -2, -1, -3];
var expected = 1200000;
var result = maxProduct(nums);
console.log(result, result === expected);

var nums = [0, 10, 0];
var expected = 0;
var result = maxProduct(nums);
console.log(result, result === expected);

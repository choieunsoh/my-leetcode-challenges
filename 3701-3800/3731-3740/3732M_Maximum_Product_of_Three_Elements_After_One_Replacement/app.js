// 3732. Maximum Product of Three Elements After One Replacement
// https://leetcode.com/problems/maximum-product-of-three-elements-after-one-replacement/description/
// T.C.: O(n)
// S.C.: O(1)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  let mx = 0;
  let mx2 = 0;
  for (const x of nums) {
    const v = Math.abs(x);
    if (v > mx) {
      mx2 = mx;
      mx = v;
    } else if (v > mx2) {
      mx2 = v;
    }
  }
  return mx * mx2 * 100000;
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

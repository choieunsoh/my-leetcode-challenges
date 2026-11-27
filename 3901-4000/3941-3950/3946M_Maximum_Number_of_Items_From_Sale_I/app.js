// 3946. Maximum Number of Items From Sale I
// https://leetcode.com/problems/maximum-number-of-items-from-sale-i/description/
// T.C.: O(n^2 + n * budget)
// S.C.: O(budget)
/**
 * @param {number[][]} items
 * @param {number} budget
 * @return {number}
 */
var maximumSaleItems = function (items, budget) {
  const f = new Int32Array(budget + 1);
  let mn = Infinity;
  for (const [factor, price] of items) {
    mn = Math.min(mn, price);
    let cnt = 0;
    for (const [otherFactor] of items) {
      if (otherFactor % factor === 0) {
        cnt++;
      }
    }
    for (let j = budget; j >= price; j--) {
      f[j] = Math.max(f[j], f[j - price] + cnt);
    }
  }
  let ans = 0;
  for (let j = 0; j <= budget; j++) {
    ans = Math.max(ans, f[j] + Math.floor((budget - j) / mn));
  }
  return ans;
};

var items = [
    [6, 2],
    [2, 6],
    [3, 4],
  ],
  budget = 9;
var expected = 4;
var result = maximumSaleItems(items, budget);
console.log(result, result === expected);

var items = [
    [2, 4],
    [3, 2],
    [4, 1],
    [6, 4],
    [12, 4],
  ],
  budget = 8;
var expected = 10;
var result = maximumSaleItems(items, budget);
console.log(result, result === expected);

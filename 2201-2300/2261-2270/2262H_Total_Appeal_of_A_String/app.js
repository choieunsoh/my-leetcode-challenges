// 2262. Total Appeal of A String
// https://leetcode.com/problems/total-appeal-of-a-string/description/
// T.C.: O(n)
// S.C.: O(1)
/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function (s) {
  const last = new Array(26).fill(-1);
  const n = s.length;
  let result = 0;
  for (let i = 0; i < n; i++) {
    const c = s.charCodeAt(i) - 97;
    result += (i - last[c]) * (n - i);
    last[c] = i;
  }
  return result;
};

var s = 'abbca';
var expected = 28;
var result = appealSum(s);
console.log(result, result === expected);

var s = 'code';
var expected = 20;
var result = appealSum(s);
console.log(result, result === expected);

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
  let result = 0;
  let sum = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i) - 97;
    sum += i - last[c];
    result += sum;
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

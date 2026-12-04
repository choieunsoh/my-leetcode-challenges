// 3884. First Matching Character From Both Ends
// https://leetcode.com/problems/first-matching-character-from-both-ends/description/
// T.C.: O(n)
// S.C.: O(1)
/**
 * @param {string} s
 * @return {number}
 */
var firstMatchingIndex = function (s) {
  const n = s.length;
  for (let i = 0; i <= n / 2; i++) {
    if (s[i] === s[n - 1 - i]) {
      return i;
    }
  }
  return -1;
};

var s = 'abcacbd';
var expected = 1;
var result = firstMatchingIndex(s);
console.log(result, result === expected);

var s = 'abc';
var expected = 1;
var result = firstMatchingIndex(s);
console.log(result, result === expected);

var s = 'abcdab';
var expected = -1;
var result = firstMatchingIndex(s);
console.log(result, result === expected);

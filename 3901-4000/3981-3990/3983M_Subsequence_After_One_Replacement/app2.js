// 3983. Subsequence After One Replacement
// https://leetcode.com/problems/subsequence-after-one-replacement/description/
// T.C.: O(m)
// S.C.: O(1)
/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function (s, t) {
  const n = s.length;
  if (n > t.length) {
    return false;
  }

  let a = 0;
  let b = 0;

  for (const ch of t) {
    b = Math.max(a + 1, b < n && ch === s[b] ? b + 1 : b);

    if (a < n && ch === s[a]) {
      a++;
    }
  }

  return b >= n;
};

var s = 'cat',
  t = 'chat';
var expected = true;
var result = canMakeSubsequence(s, t);
console.log(result, result === expected);

var s = 'plane',
  t = 'apple';
var expected = false;
var result = canMakeSubsequence(s, t);
console.log(result, result === expected);

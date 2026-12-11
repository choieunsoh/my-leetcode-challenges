// 3983. Subsequence After One Replacement
// https://leetcode.com/problems/subsequence-after-one-replacement/description/
// T.C.: O(n + m)
// S.C.: O(1)
/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function (s, t) {
  if (s.length > t.length) {
    return false;
  }

  let a = -1;
  let b = -1;

  for (const ch of s) {
    while (b + 1 < t.length && t[b + 1] !== ch) {
      b++;
    }
    b = Math.min(a + 1, b + 1);

    while (a + 1 < t.length && t[a + 1] !== ch) {
      a++;
    }
    a++;

    if (b >= t.length) {
      return false;
    }
  }

  return true;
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

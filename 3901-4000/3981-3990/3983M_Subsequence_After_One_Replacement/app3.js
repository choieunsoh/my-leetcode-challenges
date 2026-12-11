// 3983. Subsequence After One Replacement
// https://leetcode.com/problems/subsequence-after-one-replacement/description/
// T.C.: O(n + m)
// S.C.: O(n)
/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function (s, t) {
  const n = s.length;
  const m = t.length;
  if (n > m) {
    return false;
  }

  const suf = new Array(n + 1).fill(-1);
  suf[n] = m;
  let j = m - 1;
  for (let i = n - 1; i >= 1; i--) {
    while (j >= 0 && t[j] !== s[i]) {
      j--;
    }
    if (j < 0) {
      break;
    }
    suf[i] = j;
    j--;
  }

  let pre = -1;
  for (let i = 0; i < n; i++) {
    if (suf[i + 1] - pre >= 2) {
      return true;
    }
    pre++;
    while (pre < m && t[pre] !== s[i]) {
      pre++;
    }
    if (pre >= m) {
      break;
    }
  }

  return false;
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

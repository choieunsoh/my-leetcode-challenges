// 2301. Match Substring After Replacement
// https://leetcode.com/problems/match-substring-after-replacement/description/
// T.C.: O(q + m * n)
// S.C.: O(1)
/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function (s, sub, mappings) {
  const n = s.length;
  const m = sub.length;
  const allowed = new Array(62);
  for (let i = 0; i < 62; i++) {
    allowed[i] = 1n << BigInt(i);
  }
  for (const p of mappings) {
    allowed[id(p[0])] |= 1n << BigInt(id(p[1]));
  }
  for (let i = 0; i < n - m + 1; i++) {
    for (let j = 0; j < m; j++) {
      if ((allowed[id(sub[j])] & (1n << BigInt(id(s[i + j])))) === 0n) {
        break;
      }
      if (j === m - 1) {
        return true;
      }
    }
  }
  return false;

  function id(c) {
    if ('0' <= c && c <= '9') {
      return c.charCodeAt(0) - '0'.charCodeAt(0);
    }
    if ('A' <= c && c <= 'Z') {
      return c.charCodeAt(0) - 'A'.charCodeAt(0) + 10;
    }
    return c.charCodeAt(0) - 'a'.charCodeAt(0) + 36;
  }
};

var s = 'fool3e7bar',
  sub = 'leet',
  mappings = [
    ['e', '3'],
    ['t', '7'],
    ['t', '8'],
  ];
var expected = true;
var result = matchReplacement(s, sub, mappings);
console.log(result, result === expected);

var s = 'fooleetbar',
  sub = 'f00l',
  mappings = [['o', '0']];
var expected = false;
var result = matchReplacement(s, sub, mappings);
console.log(result, result === expected);

var s = 'Fool33tbaR',
  sub = 'leetd',
  mappings = [
    ['e', '3'],
    ['t', '7'],
    ['t', '8'],
    ['d', 'b'],
    ['p', 'b'],
  ];
var expected = true;
var result = matchReplacement(s, sub, mappings);
console.log(result, result === expected);

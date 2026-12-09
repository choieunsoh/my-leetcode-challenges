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
  const mapping = new Map();
  for (const p of mappings) {
    if (!mapping.has(p[0])) {
      mapping.set(p[0], new Set());
    }
    mapping.get(p[0]).add(p[1]);
  }
  for (let i = 0; i < n - m + 1; i++) {
    for (let j = 0; j < m; j++) {
      if (s[i + j] !== sub[j] && !mapping.get(sub[j])?.has(s[i + j])) {
        break;
      }
      if (j === m - 1) {
        return true;
      }
    }
  }
  return false;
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

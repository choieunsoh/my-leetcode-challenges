// 2060. Check if an Original String Exists Given Two Encoded Strings
// https://leetcode.com/problems/check-if-an-original-string-exists-given-two-encoded-strings/description/
// T.C.: O(m * n)
// S.C.: O(m * n)
/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var possiblyEquals = function (s1, s2) {
  const m = s1.length;
  const n = s2.length;
  const f = new Int8Array((m + 1) * (n + 1) * 2 * 1000).fill(-1);

  const isLetter = (c) => c >= 'a' && c <= 'z';
  const isDigit = (c) => c >= '0' && c <= '9';

  const getIndex = (i, j, which, rest) => {
    return i * (n + 1) * 2 * 1000 + j * 2 * 1000 + which * 1000 + rest;
  };

  const dfs = (i, j, which, rest) => {
    const idx = getIndex(i, j, which, rest);
    if (f[idx] !== -1) {
      return f[idx] === 1;
    }

    let result = false;

    if (which === 0) {
      if (j === n) {
        result = i === m && rest === 0;
      } else if (isLetter(s2[j])) {
        if (rest === 0 && i !== m && isLetter(s1[i])) {
          result = s1[i] === s2[j] ? dfs(i + 1, j + 1, 0, 0) : false;
        } else {
          result = rest >= 1 ? dfs(i, j + 1, 0, rest - 1) : dfs(i, j + 1, 1, 1);
        }
      } else {
        let x = 0;
        let k = j;
        while (k < n && isDigit(s2[k])) {
          x = x * 10 + (s2[k] - '0');
          if ((rest >= x && dfs(i, k + 1, 0, rest - x)) || (rest < x && dfs(i, k + 1, 1, x - rest))) {
            result = true;
            break;
          }
          k++;
        }
      }
    } else {
      if (i === m) {
        result = j === n && rest === 0;
      } else if (isLetter(s1[i])) {
        if (rest === 0 && j !== n && isLetter(s2[j])) {
          result = s1[i] === s2[j] ? dfs(i + 1, j + 1, 0, 0) : false;
        } else {
          result = rest >= 1 ? dfs(i + 1, j, 1, rest - 1) : dfs(i + 1, j, 0, 1);
        }
      } else {
        let x = 0;
        let k = i;
        while (k < m && isDigit(s1[k])) {
          x = x * 10 + (s1[k] - '0');
          if ((rest >= x && dfs(k + 1, j, 1, rest - x)) || (rest < x && dfs(k + 1, j, 0, x - rest))) {
            result = true;
            break;
          }
          k++;
        }
      }
    }

    f[idx] = result ? 1 : 0;
    return result;
  };

  return dfs(0, 0, 0, 0);
};

var s1 = 'internationalization',
  s2 = 'i18n';
var expected = true;
var result = possiblyEquals(s1, s2);
console.log(result, result === expected);

var s1 = 'l123e',
  s2 = '44';
var expected = true;
var result = possiblyEquals(s1, s2);
console.log(result, result === expected);

var s1 = 'a5b',
  s2 = 'c5b';
var expected = false;
var result = possiblyEquals(s1, s2);
console.log(result, result === expected);

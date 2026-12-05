// 3561. Resulting String After Adjacent Removals
// https://leetcode.com/problems/resulting-string-after-adjacent-removals/description/
// T.C.: O(n)
// S.C.: O(n)
/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function (s) {
  const st = [];
  for (const c of s) {
    if (st.length > 0) {
      const d = Math.abs(st[st.length - 1].charCodeAt(0) - c.charCodeAt(0));
      if (d === 1 || d === 25) {
        st.pop();
        continue;
      }
    }
    st.push(c);
  }
  return st.join('');
};

var s = 'abc';
var expected = 'c';
var result = resultingString(s);
console.log(result, result === expected);

var s = 'adcb';
var expected = '';
var result = resultingString(s);
console.log(result, result === expected);

var s = 'zadb';
var expected = 'db';
var result = resultingString(s);
console.log(result, result === expected);

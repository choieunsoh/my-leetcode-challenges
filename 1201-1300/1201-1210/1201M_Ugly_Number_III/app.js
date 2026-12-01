// 1201. Ugly Number III
// https://leetcode.com/problems/ugly-number-iii/description/
// T.C.: O(log V + log C)
// S.C.: O(1)
/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function (n, a, b, c) {
  // Precompute four LCMs so each evaluation of f(x) takes O(1) time.
  const lab = lcm(a, b);
  const lac = lcm(a, c);
  const lbc = lcm(b, c);
  const labc = lcm(lab, c);

  // Binary search for the smallest x with f(x) >= n, the n-th ugly number.
  let lo = 1;
  let hi = 2000000000;
  while (lo < hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    if (countUgly(mid, a, b, c, lab, lac, lbc, labc) >= n) {
      hi = mid;
    } else {
      lo = mid + 1;
    }
  }
  return lo;

  // Inclusion-exclusion: count the ugly numbers in [1, x].
  function countUgly(x, a, b, c, lab, lac, lbc, labc) {
    return (
      Math.floor(x / a) +
      Math.floor(x / b) +
      Math.floor(x / c) -
      Math.floor(x / lab) -
      Math.floor(x / lac) -
      Math.floor(x / lbc) +
      Math.floor(x / labc)
    );
  }

  // The answer is at most 2 * 10^9; larger LCMs contribute nothing to the count.
  // Cap them at 2 * 10^9 + 1 to stay within the exact range of Number.
  function lcm(x, y) {
    return Math.min((x / gcd(x, y)) * y, 2000000001);
  }

  function gcd(x, y) {
    while (y !== 0) {
      [x, y] = [y, x % y];
    }
    return x;
  }
};

var n = 3,
  a = 2,
  b = 3,
  c = 5;
var expected = 4;
var result = nthUglyNumber(n, a, b, c);
console.log(result, result === expected);

var n = 4,
  a = 2,
  b = 3,
  c = 4;
var expected = 6;
var result = nthUglyNumber(n, a, b, c);
console.log(result, result === expected);

var n = 5,
  a = 2,
  b = 11,
  c = 13;
var expected = 10;
var result = nthUglyNumber(n, a, b, c);
console.log(result, result === expected);

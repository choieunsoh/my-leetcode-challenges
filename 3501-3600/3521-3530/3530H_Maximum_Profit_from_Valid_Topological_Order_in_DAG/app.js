// 3530. Maximum Profit from Valid Topological Order in DAG
// https://leetcode.com/problems/maximum-profit-from-valid-topological-order-in-dag/description/
// T.C.: O(n * 2^n)
// S.C.: O(2^n)
/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function (n, edges, score) {
  const pre = new Array(n).fill(0);
  for (const e of edges) {
    pre[e[1]] |= 1 << e[0];
  }

  const total = 1 << n;
  const f = new Array(total).fill(-1);
  f[0] = 0;

  for (let s = 0; s < total; s++) {
    if (f[s] === -1) {
      continue;
    }
    let pos = popcount(s) + 1;
    for (let v = 0; v < n; v++) {
      if (((s >> v) & 1) === 1 || (s & pre[v]) !== pre[v]) {
        continue;
      }
      const t = s | (1 << v);
      f[t] = Math.max(f[t], f[s] + pos * score[v]);
    }
  }
  return f[total - 1];

  function popcount(x) {
    let c = 0;
    while (x) {
      x &= x - 1;
      c++;
    }
    return c;
  }
};

var n = 2,
  edges = [[0, 1]],
  score = [2, 3];
var expected = 8;
var result = maxProfit(n, edges, score);
console.log(result, result === expected);

var n = 3,
  edges = [
    [0, 1],
    [0, 2],
  ],
  score = [1, 6, 3];
var expected = 25;
var result = maxProfit(n, edges, score);
console.log(result, result === expected);

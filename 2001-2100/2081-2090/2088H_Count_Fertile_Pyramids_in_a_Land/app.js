// 2088. Count Fertile Pyramids in a Land
// https://leetcode.com/problems/count-fertile-pyramids-in-a-land/description/
// T.C.: O(n * m)
// S.C.: O(n * m)
/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPyramids = function (grid) {
  const m = grid.length;
  const n = grid[0].length;
  const f = Array.from({ length: m }, () => Array(n).fill(0));
  let result = 0;

  // Upright pyramids
  for (let i = m - 1; i >= 0; --i) {
    for (let j = 0; j < n; ++j) {
      if (grid[i][j] === 0) {
        f[i][j] = -1;
      } else if (i === m - 1 || j === 0 || j === n - 1) {
        f[i][j] = 0;
      } else {
        f[i][j] = Math.min(f[i + 1][j - 1], f[i + 1][j], f[i + 1][j + 1]) + 1;
        result += f[i][j];
      }
    }
  }

  // Inverse pyramids
  for (let i = 0; i < m; ++i) {
    for (let j = 0; j < n; ++j) {
      if (grid[i][j] === 0) {
        f[i][j] = -1;
      } else if (i === 0 || j === 0 || j === n - 1) {
        f[i][j] = 0;
      } else {
        f[i][j] = Math.min(f[i - 1][j - 1], f[i - 1][j], f[i - 1][j + 1]) + 1;
        result += f[i][j];
      }
    }
  }

  return result;
};

var grid = [
  [0, 1, 1, 0],
  [1, 1, 1, 1],
];
var expected = 2;
var result = countPyramids(grid);
console.log(result, result === expected);

var grid = [
  [1, 1, 1],
  [1, 1, 1],
];
var expected = 2;
var result = countPyramids(grid);
console.log(result, result === expected);

var grid = [
  [1, 1, 1, 1, 0],
  [1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1],
  [0, 1, 0, 0, 1],
];
var expected = 13;
var result = countPyramids(grid);
console.log(result, result === expected);

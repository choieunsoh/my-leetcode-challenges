// 2076. Process Restricted Friend Requests
// https://leetcode.com/problems/process-restricted-friend-requests/description/
// T.C.: O(n + q * m * a(n))
// S.C.: O(n)
/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
var friendRequests = function (n, restrictions, requests) {
  const uf = new UnionFind(n);
  const result = [];
  for (const req of requests) {
    const x = uf.findset(req[0]);
    const y = uf.findset(req[1]);
    if (x !== y) {
      let check = true;
      for (const res of restrictions) {
        const u = uf.findset(res[0]),
          v = uf.findset(res[1]);
        if ((x === u && y === v) || (x === v && y === u)) {
          check = false;
          break;
        }
      }
      if (check) {
        result.push(true);
        uf.unite(x, y);
      } else {
        result.push(false);
      }
    } else {
      result.push(true);
    }
  }
  return result;
};

class UnionFind {
  constructor(n) {
    this.n = n;
    // Current number of connected components
    this.setCount = n;
    this.parent = Array.from({ length: n }, (_, i) => i);
    this.size = new Array(n).fill(1);
  }

  findset(x) {
    if (this.parent[x] !== x) {
      this.parent[x] = this.findset(this.parent[x]);
    }
    return this.parent[x];
  }

  unite(x, y) {
    x = this.findset(x);
    y = this.findset(y);
    if (x === y) {
      return false;
    }
    if (this.size[x] < this.size[y]) {
      [x, y] = [y, x];
    }
    this.parent[y] = x;
    this.size[x] += this.size[y];
    this.setCount--;
    return true;
  }

  connected(x, y) {
    x = this.findset(x);
    y = this.findset(y);
    return x === y;
  }
}

var n = 3,
  restrictions = [[0, 1]],
  requests = [
    [0, 2],
    [2, 1],
  ];
var expected = [true, false];
var result = friendRequests(n, restrictions, requests);
console.log(result, result.toString() === expected.toString());

var n = 3,
  restrictions = [[0, 1]],
  requests = [
    [1, 2],
    [0, 2],
  ];
var expected = [true, false];
var result = friendRequests(n, restrictions, requests);
console.log(result, result.toString() === expected.toString());

var n = 5,
  restrictions = [
    [0, 1],
    [1, 2],
    [2, 3],
  ],
  requests = [
    [0, 4],
    [1, 2],
    [3, 1],
    [3, 4],
  ];
var expected = [true, false, true, false];
var result = friendRequests(n, restrictions, requests);
console.log(result, result.toString() === expected.toString());

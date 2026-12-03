// 1203. Sort Items by Groups Respecting Dependencies
// https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/
// T.C.: O(E + n log n)
// S.C.: O(E + n)
/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} group
 * @param {number[][]} beforeItems
 * @return {number[]}
 */
var sortItems = function (n, m, group, beforeItems) {
  const toposort = (before) => {
    // before[v]: everything that must come before v
    const after = before.map(() => []); // after[u]: everything that waits for u
    before.forEach((earlier, v) => earlier.forEach((u) => after[u].push(v)));
    const need = before.map((earlier) => earlier.length); // need[v]: how many v still waits for
    const ready = [...need.keys()].filter((v) => !need[v]);
    for (const u of ready) // the list grows while we walk it
      for (const v of after[u]) if (!--need[v]) ready.push(v);
    return ready.length === before.length ? ready : []; // a cycle leaves somebody waiting
  };

  group = group.map((g, i) => (g >= 0 ? g : m + i)); // an item without a group is its own group
  const beforeGroups = Array.from({ length: m + n }, () => []); // the groups that must come before each group
  group.forEach((g, i) => {
    for (const j of beforeItems[i]) if (group[j] !== g) beforeGroups[g].push(group[j]);
  });

  const items = toposort(beforeItems),
    groups = toposort(beforeGroups);
  if (!items.length || !groups.length) return [];
  const rank = new Array(m + n);
  groups.forEach((g, r) => (rank[g] = r));
  return items.sort((i, j) => rank[group[i]] - rank[group[j]]); // stable: the items of a group keep their order
};

var n = 8,
  m = 2,
  group = [-1, -1, 1, 0, 0, 1, 0, -1],
  beforeItems = [[], [6], [5], [6], [3, 6], [], [], []];
var expected = [6, 3, 4, 5, 2, 0, 7, 1];
var result = sortItems(n, m, group, beforeItems);
console.log(result, result.join() === expected.join());

var n = 8,
  m = 2,
  group = [-1, -1, 1, 0, 0, 1, 0, -1],
  beforeItems = [[], [6], [5], [6], [3], [], [4], []];
var expected = [];
var result = sortItems(n, m, group, beforeItems);
console.log(result, result.join() === expected.join());

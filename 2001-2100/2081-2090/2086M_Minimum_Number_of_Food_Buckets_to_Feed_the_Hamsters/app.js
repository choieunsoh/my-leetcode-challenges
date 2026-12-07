// 2086. Minimum Number of Food Buckets to Feed the Hamsters
// https://leetcode.com/problems/minimum-number-of-food-buckets-to-feed-the-hamsters/description/
// T.C.: O(n)
// S.C.: O(1)
/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function (hamsters) {
  const n = hamsters.length;
  let result = 0;
  for (let i = 0; i < n; i++) {
    if (hamsters[i] === 'H') {
      if (i + 1 < n && hamsters[i + 1] === '.') {
        result++;
        // Skip the next two positions.
        i += 2;
      } else if (i - 1 >= 0 && hamsters[i - 1] === '.') {
        result++;
      } else {
        return -1;
      }
    }
  }
  return result;
};

var hamsters = 'H..H';
var expected = 2;
var result = minimumBuckets(hamsters);
console.log(result, result === expected);

var hamsters = '.H.H.';
var expected = 1;
var result = minimumBuckets(hamsters);
console.log(result, result === expected);

var hamsters = '.HHH.';
var expected = -1;
var result = minimumBuckets(hamsters);
console.log(result, result === expected);

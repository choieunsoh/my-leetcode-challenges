// 3894. Traffic Signal Color
// https://leetcode.com/problems/traffic-signal-color/description/
// T.C.: O(1)
// S.C.: O(1)
/**
 * @param {number} timer
 * @return {string}
 */
var trafficSignal = function (timer) {
  if (timer === 0) {
    return 'Green';
  }
  if (timer === 30) {
    return 'Orange';
  }
  if (timer > 30 && timer <= 90) {
    return 'Red';
  }
  return 'Invalid';
};

var timer = 60;
var expected = 'Red';
var result = trafficSignal(timer);
console.log(result, result === expected);

var timer = 5;
var expected = 'Invalid';
var result = trafficSignal(timer);
console.log(result, result === expected);

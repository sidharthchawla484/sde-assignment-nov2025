/**
 * Test file for mergeTimeRanges
 */
const { mergeTimeRanges } = require('./my-module');

// Example test cases
const cases = [
  {
    ranges: [
      [1000,2000],[2500,4000],[3900,4100],[8000,9000],[9050,9500]
    ],
    threshold: 200
  },
  {
    ranges: [
      [0,10],[15,20],[25,30]
    ],
    threshold: 4
  },
  {
    ranges: [
      [0,10],[12,15],[17,25],[27,35]
    ],
    threshold: 3
  }
];

cases.forEach((c, i) => {
  console.log(`Case ${i+1}:`, JSON.stringify(mergeTimeRanges(c.ranges, c.threshold)));
});

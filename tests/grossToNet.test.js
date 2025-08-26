const assert = require('assert');
const { calculateNet, recommendDiscount } = require('../app/grossToNet');

assert.strictEqual(calculateNet(100, 0.2), 80);
assert.strictEqual(recommendDiscount(0.2), 0.25);

console.log('All tests passed');

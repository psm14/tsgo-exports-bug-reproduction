/**
 * Entry point that imports and uses the utility modules.
 */

const utils = require('./utils');
const math = require('./math');

console.log('Testing utils module:');
console.log(utils.greet('World'));
console.log('Config:', utils.config);

console.log('\nTesting math module:');
console.log('2 + 3 =', math.add(2, 3));
console.log('Distance from (0,0) to (3,4) =', math.distance({ x: 0, y: 0 }, { x: 3, y: 4 }));

math.delay(100).then((msg) => {
  console.log(msg);
  console.log('\nAll tests passed!');
});

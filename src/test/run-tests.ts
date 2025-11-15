import assert from 'assert';
import { greet } from '../lib/greet';

function testGreet() {
  const out = greet('Tester');
  assert.ok(out.includes('Hello, Tester!'));
}

function runAll() {
  testGreet();
  console.log('All tests passed');
}

if (require.main === module) runAll();

export { runAll };

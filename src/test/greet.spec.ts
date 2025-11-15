import { greet } from '../lib/greet';

describe('greet', () => {
  test('includes name and Hello', () => {
    const out = greet('Jest');
    expect(out).toContain('Hello, Jest!');
  });
});

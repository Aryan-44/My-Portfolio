import assert from 'node:assert/strict';
import test from 'node:test';
import { supportsWebGL2 } from '../src/utils/webgl.js';

test('returns false when a browser exposes WebGL but cannot create a context', () => {
  assert.equal(supportsWebGL2(() => ({ getContext: () => null })), false);
});

test('returns false when context creation throws', () => {
  assert.equal(supportsWebGL2(() => ({ getContext() { throw Error('Disabled'); } })), false);
});

test('detects a real WebGL 2 context and releases the test context', () => {
  let released = false;
  const result = supportsWebGL2(() => ({
    getContext(type) {
      assert.equal(type, 'webgl2');
      return { getExtension: name => {
        assert.equal(name, 'WEBGL_lose_context');
        return { loseContext() { released = true; } };
      } };
    },
  }));
  assert.equal(result, true);
  assert.equal(released, true);
});

test('works when the optional context-loss extension is unavailable', () => {
  assert.equal(supportsWebGL2(() => ({
    getContext: () => ({ getExtension: () => null }),
  })), true);
});

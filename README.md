# tsgo Bug Reproduction: Incorrect Handling of `.js` Files with CommonJS Exports

This is a minimal reproduction case for a bug in tsgo where `.js` files using CommonJS `exports.xxx` syntax are incorrectly compiled.

## The Bug

When compiling `.js` files with `allowJs: true`, tsgo incorrectly transforms `exports.xxx = ...` statements by emitting **both**:
1. ESM `export var xxx = ...` (incorrect)
2. CommonJS `exports.xxx = ...` (original)

This creates invalid JavaScript that mixes module systems.

### Secondary Symptom

When generating the spurious `export var` statements, tsgo also converts JSDoc type annotations to TypeScript syntax, producing invalid JavaScript like:

```javascript
export var add = function add(a: number, b: number) {  // TypeScript syntax in .js file!
```

## Reproduction Steps

```bash
# Install dependencies
npm install

# Build with tsc (works correctly)
npm run build:tsc

# Build with tsgo (produces invalid output)
npm run build:tsgo

# Compare outputs
npm run compare

# Test tsc output (works)
npm run test:tsc

# Test tsgo output (crashes with "exports is not defined in ES module scope")
npm run test:tsgo
```

## Expected vs Actual Output

### Source (`src/utils.js`):
```javascript
/**
 * Greets a user by name.
 * @param {string} name - The name to greet
 * @returns {string} The greeting message
 */
exports.greet = function greet(name) {
  return `${DEFAULT_PREFIX}, ${name}!`;
};
```

### tsc Output (correct):
```javascript
"use strict";
/**
 * Greets a user by name.
 * @param {string} name - The name to greet
 * @returns {string} The greeting message
 */
exports.greet = function greet(name) {
    return `${DEFAULT_PREFIX}, ${name}!`;
};
```

### tsgo Output (incorrect):
```javascript
"use strict";
/**
 * Greets a user by name.
 * @param {string} name - The name to greet
 * @returns {string} The greeting message
 */
export var greet = function greet(name: string): string {  // ❌ ESM syntax + TypeScript types from JSDoc
    return `${DEFAULT_PREFIX}, ${name}!`;
};
/**
 * Greets a user by name.
 * @param {string} name - The name to greet
 * @returns {string} The greeting message
 */
exports.greet = function greet(name) {  // Also duplicates the original (with JSDoc!)
    return `${DEFAULT_PREFIX}, ${name}!`;
};
```

Note: tsgo duplicates both the function AND the JSDoc comment, roughly doubling the output size.

## Environment

- Node.js: 22.x+
- tsgo: `@typescript/native-preview@7.0.0-dev.20260116.1`
- TypeScript: 5.7.x
- tsconfig `module`: `Node16`
- tsconfig `allowJs`: `true`

## Runtime Error

```
file:///path/to/dist-tsgo/src/utils.js:13
export var greet = function greet(name: string): string {
                                      ^

SyntaxError: Unexpected token ':'
    at compileSourceTextModule (node:internal/modules/esm/utils:305:16)
    at ModuleLoader.importSyncForRequire (node:internal/modules/esm/loader:374:18)
    at loadESMFromCJS (node:internal/modules/cjs/loader:1577:24)
```

Node.js sees the `export var` statement and treats the file as an ES module, then fails to parse the TypeScript type annotation (`: string`) which is invalid JavaScript syntax.

Note: In some cases the error may instead be `ReferenceError: exports is not defined in ES module scope` if Node.js successfully parses the file as ESM but then encounters the CommonJS `exports` object.

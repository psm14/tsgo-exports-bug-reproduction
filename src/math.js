/**
 * Math utility module demonstrating JSDoc type annotation leak.
 * When tsgo generates spurious "export var" statements, it converts
 * JSDoc types to TypeScript syntax in the output.
 */

/**
 * @typedef {Object} Point
 * @property {number} x - X coordinate
 * @property {number} y - Y coordinate
 */

/**
 * Adds two numbers together.
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} The sum
 */
exports.add = function add(a, b) {
  return a + b;
};

/**
 * Calculates the distance between two points.
 * @param {Point} p1 - First point
 * @param {Point} p2 - Second point
 * @returns {number} The distance
 */
exports.distance = function distance(p1, p2) {
  const dx = p2.x - p1.x;
  const dy = p2.y - p1.y;
  return Math.sqrt(dx * dx + dy * dy);
};

/**
 * Async function to demonstrate async handling.
 * @param {number} ms - Milliseconds to wait
 * @returns {Promise<string>} A promise that resolves with a message
 */
exports.delay = async function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(`Waited ${ms}ms`), ms);
  });
};

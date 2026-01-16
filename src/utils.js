/**
 * Simple utility module using CommonJS exports.
 * This file demonstrates the primary bug: tsgo incorrectly generates
 * ESM "export var" statements for CommonJS "exports.xxx" assignments.
 */

const DEFAULT_PREFIX = 'hello';

/**
 * Greets a user by name.
 * @param {string} name - The name to greet
 * @returns {string} The greeting message
 */
exports.greet = function greet(name) {
  return `${DEFAULT_PREFIX}, ${name}!`;
};

/**
 * Configuration object for the utility.
 */
exports.config = {
  prefix: DEFAULT_PREFIX,
  suffix: '!!!',
  enabled: true,
};

/**
 * Creates a custom greeter with the given prefix.
 * @param {string} prefix - The prefix to use
 * @returns {function(string): string} A greeting function
 */
exports.createGreeter = (prefix) => {
  return (name) => `${prefix}, ${name}!`;
};

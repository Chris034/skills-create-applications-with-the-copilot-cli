#!/usr/bin/env node
/**
 * Node.js CLI Calculator
 *
 * Supported operations (basic arithmetic only):
 *   - Addition       (+)  add
 *   - Subtraction    (-)  subtract
 *   - Multiplication (*)  multiply
 *   - Division       (/)  divide
 *   - Modulo         (%)  modulo
 *   - Exponentiation (**) power
 *   - Square root         sqrt
 *
 * Usage:
 *   node src/calculator.js <operation> <a> <b>
 *   node src/calculator.js add 2 3        # 5
 *   node src/calculator.js 10 / 4         # 2.5
 *   node src/calculator.js modulo 10 3    # 1
 *   node src/calculator.js power 2 8      # 256
 *   node src/calculator.js sqrt 16        # 4
 */

// Addition: returns a + b
function add(a, b) {
  return a + b;
}

// Subtraction: returns a - b
function subtract(a, b) {
  return a - b;
}

// Multiplication: returns a * b
function multiply(a, b) {
  return a * b;
}

// Division: returns a / b; throws on division by zero
function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return a / b;
}

// Modulo: returns the remainder of a / b; throws on modulo by zero
function modulo(a, b) {
  if (b === 0) {
    throw new Error('Modulo by zero is not allowed');
  }
  return a % b;
}

// Exponentiation: returns base raised to the exponent
function power(base, exponent) {
  return base ** exponent;
}

// Square root: returns the square root of n; throws for negative numbers
function squareRoot(n) {
  if (n < 0) {
    throw new Error('Square root of a negative number is not allowed');
  }
  return Math.sqrt(n);
}

const operations = {
  add, '+': add,
  subtract, '-': subtract,
  multiply, '*': multiply, x: multiply,
  divide, '/': divide,
  modulo, '%': modulo,
  power, '**': power,
  sqrt: squareRoot,
};

// Operations that take a single operand
const unaryOperations = new Set(['sqrt']);

function calculate(operation, a, b) {
  const fn = operations[operation];
  if (!fn) {
    throw new Error(`Unsupported operation: ${operation}`);
  }
  return fn(a, b);
}

function main(argv) {
  let args = argv;
  // Accept both "<operation> <a> <b>" and "<a> <operator> <b>"
  if (args.length === 3 && !(args[0] in operations) && args[1] in operations) {
    args = [args[1], args[0], args[2]];
  }
  const expected = unaryOperations.has(args[0]) ? 2 : 3;
  if (args.length !== expected) {
    console.error('Usage: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <a> <b>');
    console.error('       node src/calculator.js sqrt <n>');
    return 1;
  }
  const [operation, rawA, rawB] = args;
  const a = Number(rawA);
  const b = rawB === undefined ? undefined : Number(rawB);
  if (Number.isNaN(a) || Number.isNaN(b)) {
    console.error('Error: operands must be numbers');
    return 1;
  }
  try {
    console.log(calculate(operation, a, b));
    return 0;
  } catch (err) {
    console.error(`Error: ${err.message}`);
    return 1;
  }
}

if (require.main === module) {
  process.exitCode = main(process.argv.slice(2));
}

module.exports = { add, subtract, multiply, divide, modulo, power, squareRoot, calculate };

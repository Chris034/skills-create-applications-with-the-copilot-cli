const { add, subtract, multiply, divide, calculate } = require('../calculator');

describe('addition', () => {
  test('2 + 3 = 5', () => expect(add(2, 3)).toBe(5));
  test('negative numbers', () => expect(add(-2, -3)).toBe(-5));
  test('mixed signs', () => expect(add(-2, 5)).toBe(3));
  test('zero is identity', () => expect(add(7, 0)).toBe(7));
  test('decimals', () => expect(add(0.5, 0.25)).toBeCloseTo(0.75));
  test('floating point precision', () => expect(add(0.1, 0.2)).toBeCloseTo(0.3));
});

describe('subtraction', () => {
  test('10 - 4 = 6', () => expect(subtract(10, 4)).toBe(6));
  test('result is negative', () => expect(subtract(4, 10)).toBe(-6));
  test('subtracting negative', () => expect(subtract(5, -3)).toBe(8));
  test('zero is identity', () => expect(subtract(7, 0)).toBe(7));
  test('decimals', () => expect(subtract(1.5, 0.5)).toBeCloseTo(1));
});

describe('multiplication', () => {
  test('45 * 2 = 90', () => expect(multiply(45, 2)).toBe(90));
  test('negative times positive', () => expect(multiply(-3, 4)).toBe(-12));
  test('negative times negative', () => expect(multiply(-3, -4)).toBe(12));
  test('multiply by zero', () => expect(multiply(9, 0)).toBe(0));
  test('multiply by one', () => expect(multiply(9, 1)).toBe(9));
  test('decimals', () => expect(multiply(0.5, 0.5)).toBeCloseTo(0.25));
});

describe('division', () => {
  test('20 / 5 = 4', () => expect(divide(20, 5)).toBe(4));
  test('non-integer result', () => expect(divide(10, 4)).toBe(2.5));
  test('negative divisor', () => expect(divide(10, -2)).toBe(-5));
  test('negative / negative', () => expect(divide(-10, -2)).toBe(5));
  test('zero divided by number', () => expect(divide(0, 5)).toBe(0));
  test('division by zero throws', () => {
    expect(() => divide(5, 0)).toThrow('Division by zero is not allowed');
  });
  test('zero divided by zero throws', () => {
    expect(() => divide(0, 0)).toThrow('Division by zero');
  });
});

describe('calculate', () => {
  test.each([
    ['+', 2, 3, 5],
    ['-', 10, 4, 6],
    ['*', 45, 2, 90],
    ['/', 20, 5, 4],
    ['add', 2, 3, 5],
    ['subtract', 10, 4, 6],
    ['multiply', 45, 2, 90],
    ['divide', 20, 5, 4],
  ])('%s %i %i = %i', (op, a, b, expected) => {
    expect(calculate(op, a, b)).toBe(expected);
  });

  test('unsupported operation throws', () => {
    expect(() => calculate('%', 1, 2)).toThrow('Unsupported operation: %');
  });

  test('division by zero throws via calculate', () => {
    expect(() => calculate('/', 1, 0)).toThrow('Division by zero');
  });
});

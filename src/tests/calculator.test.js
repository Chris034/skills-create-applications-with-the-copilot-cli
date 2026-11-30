const { add, subtract, multiply, divide, modulo, power, squareRoot, calculate } = require('../calculator');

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

describe('modulo', () => {
  test('10 % 3 = 1', () => expect(modulo(10, 3)).toBe(1));
  test('evenly divisible', () => expect(modulo(10, 5)).toBe(0));
  test('negative dividend', () => expect(modulo(-10, 3)).toBe(-1));
  test('5 % 2 = 1', () => expect(modulo(5, 2)).toBe(1));
  test('dividend smaller than divisor', () => expect(modulo(2, 5)).toBe(2));
  test('negative divisor', () => expect(modulo(10, -3)).toBe(1));
  test('decimals', () => expect(modulo(5.5, 2)).toBeCloseTo(1.5));
  test('zero dividend', () => expect(modulo(0, 5)).toBe(0));
  test('modulo by zero throws', () => {
    expect(() => modulo(5, 0)).toThrow('Modulo by zero is not allowed');
  });
});

describe('power', () => {
  test('2 ** 8 = 256', () => expect(power(2, 8)).toBe(256));
  test('exponent zero', () => expect(power(5, 0)).toBe(1));
  test('negative exponent', () => expect(power(2, -2)).toBe(0.25));
  test('fractional exponent', () => expect(power(9, 0.5)).toBe(3));
  test('2 ^ 3 = 8', () => expect(power(2, 3)).toBe(8));
  test('exponent one', () => expect(power(7, 1)).toBe(7));
  test('negative base, even exponent', () => expect(power(-2, 2)).toBe(4));
  test('negative base, odd exponent', () => expect(power(-2, 3)).toBe(-8));
  test('zero to the zero is 1', () => expect(power(0, 0)).toBe(1));
  test('zero base', () => expect(power(0, 5)).toBe(0));
  test('negative base with fractional exponent is NaN', () => {
    expect(power(-4, 0.5)).toBeNaN();
  });
});

describe('squareRoot', () => {
  test('sqrt(16) = 4', () => expect(squareRoot(16)).toBe(4));
  test('sqrt(0) = 0', () => expect(squareRoot(0)).toBe(0));
  test('non-perfect square', () => expect(squareRoot(2)).toBeCloseTo(1.41421, 5));
  test('√16 = 4', () => expect(squareRoot(16)).toBe(4));
  test('sqrt(1) = 1', () => expect(squareRoot(1)).toBe(1));
  test('decimal input', () => expect(squareRoot(2.25)).toBe(1.5));
  test('large number', () => expect(squareRoot(1e10)).toBe(1e5));
  test('small negative number throws', () => {
    expect(() => squareRoot(-0.0001)).toThrow('negative number');
  });
  test('negative number throws', () => {
    expect(() => squareRoot(-1)).toThrow('Square root of a negative number is not allowed');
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
    ['%', 10, 3, 1],
    ['modulo', 10, 3, 1],
    ['**', 2, 8, 256],
    ['power', 2, 8, 256],
    ['sqrt', 16, undefined, 4],
    ['modulo', 5, 2, 1],
    ['%', 5, 2, 1],
    ['power', 2, 3, 8],
    ['**', 2, 3, 8],
  ])('%s %s %s = %s', (op, a, b, expected) => {
    expect(calculate(op, a, b)).toBe(expected);
  });

  test('unsupported operation throws', () => {
    expect(() => calculate('^', 1, 2)).toThrow('Unsupported operation: ^');
  });

  test('modulo by zero throws via calculate', () => {
    expect(() => calculate('%', 5, 0)).toThrow('Modulo by zero');
  });

  test('sqrt of negative throws via calculate', () => {
    expect(() => calculate('sqrt', -16)).toThrow('negative number');
  });

  test('division by zero throws via calculate', () => {
    expect(() => calculate('/', 1, 0)).toThrow('Division by zero');
  });
});

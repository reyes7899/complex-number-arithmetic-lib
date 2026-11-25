import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  Complex,
  add,
  sub,
  mul,
  div,
  abs,
  arg,
  conj,
  exp,
  log,
  sin,
  cos,
  tan,
  sinh,
  cosh,
  tanh,
  pow,
  sqrt,
} from '../src/index.js';

const EPS = 1e-12;

function assertClose(actual, expected, msg) {
  assert.ok(Math.abs(actual - expected) < EPS, `${msg}: expected ${expected}, got ${actual}`);
}

function assertComplexClose(actual, expected, msg) {
  assertClose(actual.re, expected.re, `${msg} (real)`);
  assertClose(actual.im, expected.im, `${msg} (imag)`);
}

test('Complex creates a plain object', () => {
  const z = Complex(3, -4);
  assert.deepEqual(z, { re: 3, im: -4 });
});

test('addition', () => {
  assertComplexClose(add(Complex(1, 2), Complex(3, 4)), Complex(4, 6), 'add');
});

test('subtraction', () => {
  assertComplexClose(sub(Complex(5, 6), Complex(2, 1)), Complex(3, 5), 'sub');
});

test('multiplication', () => {
  assertComplexClose(mul(Complex(1, 2), Complex(3, 4)), Complex(-5, 10), 'mul');
});

test('division', () => {
  assertComplexClose(div(Complex(1, 2), Complex(3, 4)), Complex(0.44, 0.08), 'div');
});

test('division by zero throws', () => {
  assert.throws(() => div(Complex(1, 1), Complex(0, 0)), RangeError);
});

test('absolute value', () => {
  assertClose(abs(Complex(3, 4)), 5, 'abs');
});

test('argument', () => {
  assertClose(arg(Complex(0, 1)), Math.PI / 2, 'arg');
});

test('conjugate', () => {
  assertComplexClose(conj(Complex(2, -3)), Complex(2, 3), 'conj');
});

test('exponential', () => {
  const z = exp(Complex(0, Math.PI));
  assertComplexClose(z, Complex(-1, 0), 'exp(i*pi)');
});

test('logarithm', () => {
  const z = log(Complex(Math.E, 0));
  assertComplexClose(z, Complex(1, 0), 'log(e)');
});

test('logarithm of zero throws', () => {
  assert.throws(() => log(Complex(0, 0)), RangeError);
});

test('sine', () => {
  const z = sin(Complex(0, 0));
  assertComplexClose(z, Complex(0, 0), 'sin(0)');
});

test('cosine', () => {
  const z = cos(Complex(0, 0));
  assertComplexClose(z, Complex(1, 0), 'cos(0)');
});

test('tangent', () => {
  const z = tan(Complex(0, 0));
  assertComplexClose(z, Complex(0, 0), 'tan(0)');
});

test('hyperbolic sine', () => {
  const z = sinh(Complex(0, 0));
  assertComplexClose(z, Complex(0, 0), 'sinh(0)');
});

test('hyperbolic cosine', () => {
  const z = cosh(Complex(0, 0));
  assertComplexClose(z, Complex(1, 0), 'cosh(0)');
});

test('hyperbolic tangent', () => {
  const z = tanh(Complex(0, 0));
  assertComplexClose(z, Complex(0, 0), 'tanh(0)');
});

test('power', () => {
  const z = pow(Complex(1, 1), Complex(2, 0));
  assertComplexClose(z, Complex(0, 2), 'pow');
});

test('power with zero base and positive real exponent', () => {
  assertComplexClose(pow(Complex(0, 0), Complex(2, 0)), Complex(0, 0), '0^2');
});

test('power with zero base and non-positive exponent throws', () => {
  assert.throws(() => pow(Complex(0, 0), Complex(0, 0)), RangeError);
  assert.throws(() => pow(Complex(0, 0), Complex(-1, 0)), RangeError);
});

test('square root', () => {
  const z = sqrt(Complex(4, 0));
  assertComplexClose(z, Complex(2, 0), 'sqrt(4)');
});

test('square root of zero', () => {
  assertComplexClose(sqrt(Complex(0, 0)), Complex(0, 0), 'sqrt(0)');
});

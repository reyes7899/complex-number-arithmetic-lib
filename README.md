# complex-number-arithmetic-lib

A small, dependency-free library for arithmetic, trigonometric, exponential, and logarithmic operations on complex numbers represented as `{ re, im }` objects.

## Usage

```js
import {
  Complex,
  add,
  mul,
  abs,
  exp,
  log,
  sqrt,
} from './src/index.js';

const a = Complex(1, 2);
const b = Complex(3, 4);

console.log(add(a, b)); // { re: 4, im: 6 }
console.log(mul(a, b)); // { re: -5, im: 10 }
console.log(abs(a)); // 2.23606797749979
console.log(exp(Complex(0, Math.PI))); // { re: -1, im: 1.2246467991473532e-16 }
console.log(log(Complex(Math.E, 0))); // { re: 1, im: 0 }
console.log(sqrt(Complex(4, 0))); // { re: 2, im: 0 }
```

## Why this library exists

Many small programs need complex arithmetic but not a full numerical stack. This library provides the core operations as plain functions on plain objects, with no dependencies and no prototype machinery. The trade-off is that it does not attempt to be a complete complex analysis package; it covers the operations listed above with the principal branch for multivalued functions.

## Edge cases

- `div` and `tan`/`tanh` throw a `RangeError` when the denominator is exactly zero.
- `log` throws a `RangeError` for zero input.
- `pow` with a zero base throws a `RangeError` unless the exponent is a positive real number, in which case it returns zero.
- `sqrt` of zero returns zero.
- The branch cut for `log` is along the negative real axis, so the imaginary part is in `(-pi, pi]`.

## Design notes

The window stores values eagerly rather than keeping running aggregates. Running
sums drift with floating point over long streams, and recomputing from a small
buffer is cheap enough that the drift is not worth the speed.

## Limitations

Values are coerced to floats, so very large integers lose precision. If you need
exact integer aggregates over a window, this is the wrong tool.


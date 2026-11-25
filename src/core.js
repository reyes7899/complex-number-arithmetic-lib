/**
 * Complex number arithmetic.
 *
 * A complex number is represented as a plain object `{ re, im }` with
 * numbers for the real and imaginary parts. This keeps the representation
 * transparent and dependency-free. Operations are provided as functions
 * that accept and return such objects.
 *
 * Why a factory function `Complex` instead of a class? Using a class would
 * introduce `instanceof` checks and prototype chains. The library is small
 * and the data is simple, so a plain object is sufficient and avoids
 * surprising behaviour when values cross module boundaries.
 */

/**
 * Creates a complex number from real and imaginary parts.
 *
 * @param {number} re - real part
 * @param {number} im - imaginary part
 * @returns {{re: number, im: number}}
 */
export function Complex(re, im) {
  return { re, im };
}

/**
 * Adds two complex numbers.
 *
 * @param {{re: number, im: number}} a
 * @param {{re: number, im: number}} b
 * @returns {{re: number, im: number}}
 */
export function add(a, b) {
  return { re: a.re + b.re, im: a.im + b.im };
}

/**
 * Subtracts two complex numbers.
 *
 * @param {{re: number, im: number}} a
 * @param {{re: number, im: number}} b
 * @returns {{re: number, im: number}}
 */
export function sub(a, b) {
  return { re: a.re - b.re, im: a.im - b.im };
}

/**
 * Multiplies two complex numbers.
 *
 * Uses the standard formula (ac - bd) + (ad + bc)i.
 *
 * @param {{re: number, im: number}} a
 * @param {{re: number, im: number}} b
 * @returns {{re: number, im: number}}
 */
export function mul(a, b) {
  return {
    re: a.re * b.re - a.im * b.im,
    im: a.re * b.im + a.im * b.re,
  };
}

/**
 * Divides two complex numbers.
 *
 * Uses the formula (a/b) = (a * conj(b)) / |b|^2. This avoids division by
 * zero when only the imaginary part of the denominator is zero.
 *
 * @param {{re: number, im: number}} a
 * @param {{re: number, im: number}} b
 * @returns {{re: number, im: number}}
 * @throws {RangeError} if b is zero.
 */
export function div(a, b) {
  const denom = b.re * b.re + b.im * b.im;
  if (denom === 0) {
    throw new RangeError('division by zero complex number');
  }
  return {
    re: (a.re * b.re + a.im * b.im) / denom,
    im: (a.im * b.re - a.re * b.im) / denom,
  };
}

/**
 * Returns the absolute value (modulus) of a complex number.
 *
 * @param {{re: number, im: number}} z
 * @returns {number}
 */
export function abs(z) {
  return Math.hypot(z.re, z.im);
}

/**
 * Returns the argument (phase angle in radians) of a complex number.
 *
 * @param {{re: number, im: number}} z
 * @returns {number}
 */
export function arg(z) {
  return Math.atan2(z.im, z.re);
}

/**
 * Returns the complex conjugate.
 *
 * @param {{re: number, im: number}} z
 * @returns {{re: number, im: number}}
 */
export function conj(z) {
  return { re: z.re, im: -z.im };
}

/**
 * Computes the exponential e^z.
 *
 * e^(x+iy) = e^x (cos y + i sin y).
 *
 * @param {{re: number, im: number}} z
 * @returns {{re: number, im: number}}
 */
export function exp(z) {
  const r = Math.exp(z.re);
  return { re: r * Math.cos(z.im), im: r * Math.sin(z.im) };
}

/**
 * Computes the principal natural logarithm.
 *
 * log(z) = ln|z| + i arg(z). The branch cut is along the negative real axis,
 * so the imaginary part lies in (-pi, pi].
 *
 * @param {{re: number, im: number}} z
 * @returns {{re: number, im: number}}
 * @throws {RangeError} if z is zero (log(0) is undefined).
 */
export function log(z) {
  const m = abs(z);
  if (m === 0) {
    throw new RangeError('logarithm of zero is undefined');
  }
  return { re: Math.log(m), im: arg(z) };
}

/**
 * Computes the sine of a complex number.
 *
 * sin(x+iy) = sin x cosh y + i cos x sinh y.
 *
 * @param {{re: number, im: number}} z
 * @returns {{re: number, im: number}}
 */
export function sin(z) {
  return {
    re: Math.sin(z.re) * Math.cosh(z.im),
    im: Math.cos(z.re) * Math.sinh(z.im),
  };
}

/**
 * Computes the cosine of a complex number.
 *
 * cos(x+iy) = cos x cosh y - i sin x sinh y.
 *
 * @param {{re: number, im: number}} z
 * @returns {{re: number, im: number}}
 */
export function cos(z) {
  return {
    re: Math.cos(z.re) * Math.cosh(z.im),
    im: -Math.sin(z.re) * Math.sinh(z.im),
  };
}

/**
 * Computes the tangent of a complex number.
 *
 * Uses tan(z) = sin(z)/cos(z).
 *
 * @param {{re: number, im: number}} z
 * @returns {{re: number, im: number}}
 * @throws {RangeError} if cos(z) is zero (division by zero).
 */
export function tan(z) {
  const s = sin(z);
  const c = cos(z);
  return div(s, c);
}

/**
 * Computes the hyperbolic sine of a complex number.
 *
 * sinh(x+iy) = sinh x cos y + i cosh x sin y.
 *
 * @param {{re: number, im: number}} z
 * @returns {{re: number, im: number}}
 */
export function sinh(z) {
  return {
    re: Math.sinh(z.re) * Math.cos(z.im),
    im: Math.cosh(z.re) * Math.sin(z.im),
  };
}

/**
 * Computes the hyperbolic cosine of a complex number.
 *
 * cosh(x+iy) = cosh x cos y + i sinh x sin y.
 *
 * @param {{re: number, im: number}} z
 * @returns {{re: number, im: number}}
 */
export function cosh(z) {
  return {
    re: Math.cosh(z.re) * Math.cos(z.im),
    im: Math.sinh(z.re) * Math.sin(z.im),
  };
}

/**
 * Computes the hyperbolic tangent of a complex number.
 *
 * Uses tanh(z) = sinh(z)/cosh(z).
 *
 * @param {{re: number, im: number}} z
 * @returns {{re: number, im: number}}
 * @throws {RangeError} if cosh(z) is zero (division by zero).
 */
export function tanh(z) {
  return div(sinh(z), cosh(z));
}

/**
 * Raises a complex number to a complex power.
 *
 * Uses the principal branch: z^w = exp(w * log(z)).
 *
 * @param {{re: number, im: number}} z
 * @param {{re: number, im: number}} w
 * @returns {{re: number, im: number}}
 * @throws {RangeError} if z is zero and w is not a positive real number.
 */
export function pow(z, w) {
  if (z.re === 0 && z.im === 0) {
    if (w.re > 0 && w.im === 0) {
      return { re: 0, im: 0 };
    }
    throw new RangeError('zero raised to a non-positive or complex power is undefined');
  }
  return exp(mul(w, log(z)));
}

/**
 * Computes the principal square root.
 *
 * Uses the formula sqrt(z) = exp(0.5 * log(z)).
 *
 * @param {{re: number, im: number}} z
 * @returns {{re: number, im: number}}
 * @throws {RangeError} if z is zero (argument of log).
 */
export function sqrt(z) {
  if (z.re === 0 && z.im === 0) {
    return { re: 0, im: 0 };
  }
  return exp({ re: 0.5 * Math.log(abs(z)), im: 0.5 * arg(z) });
}

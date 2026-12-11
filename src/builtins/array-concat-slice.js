// L047-array-concat-slice: array.concat, array.slice. Its row is in DESIGN.md "Leaves".
//
// `array.concat` joins two arrays. `array.slice` takes the elements from the start index up to the stop index,
// each clamped into the array's bounds, so an out-of-range or reversed pair gives the empty array. Operands of
// the wrong type are refused in OPA's words.

import { decimalOf } from '../core/number.js';
import { builtinError, operandOf } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { arrayOf } from '../core/value.js';

function concat([a, b], { name }) {
  operandOf(name, 1, a, 'array');
  operandOf(name, 2, b, 'array');
  return arrayOf([...a, ...b]);
}

// The integer a Rego number names, clamped to [0, length]; a number that is not an integer is refused.
function bound(name, pos, v, length) {
  operandOf(name, pos, v, 'number');
  const d = decimalOf(v);
  const shift = d.exp - BigInt(d.digits.length);
  if (shift < 0n) throw builtinError(name, `operand ${pos} must be integer`);
  const n = Number(BigInt(d.sign) * BigInt(d.digits || '0') * 10n ** shift);
  return Math.min(Math.max(n, 0), length);
}

function slice([a, start, stop], { name }) {
  operandOf(name, 1, a, 'array');
  const from = bound(name, 2, start, a.length);
  const to = bound(name, 3, stop, a.length);
  return arrayOf(a.slice(from, to));
}

defineBuiltin('array.concat', { fn: concat });
defineBuiltin('array.slice', { fn: slice });

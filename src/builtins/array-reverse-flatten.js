// L048-array-reverse-flatten: array.reverse, array.flatten. Its row is in DESIGN.md "Leaves".
//
// `array.reverse` gives the operand's elements in reverse order. `array.flatten` splices each element that is
// itself an array into the result, one level only: an array inside a spliced array stays whole. Any other
// operand is refused in OPA's words.

import { operandOf } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { arrayOf, isArray } from '../core/value.js';

function reverse([a], { name }) {
  operandOf(name, 1, a, 'array');
  return arrayOf([...a].reverse());
}

function flatten([a], { name }) {
  operandOf(name, 1, a, 'array');
  const out = [];
  for (const item of a) {
    if (isArray(item)) out.push(...item);
    else out.push(item);
  }
  return arrayOf(out);
}

defineBuiltin('array.reverse', { fn: reverse });
defineBuiltin('array.flatten', { fn: flatten });

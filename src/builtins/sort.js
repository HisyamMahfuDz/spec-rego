// L046-sort: sort. Its row is in DESIGN.md "Leaves".
//
// The operand's elements as an array in OPA's value order (core/value.js compare): an array's elements sorted, a
// set's elements in their sorted order. Any other operand is refused in OPA's words.

import { operandOf } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { arrayOf, compare, isArray } from '../core/value.js';

function sort([v], { name }) {
  operandOf(name, 1, v, 'array', 'set');
  const items = isArray(v) ? [...v] : [...v.values()];
  return arrayOf(items.sort(compare));
}

defineBuiltin('sort', { fn: sort });

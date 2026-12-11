// L043-count: count over arrays, objects, sets and strings (code points). Its row is in DESIGN.md "Leaves".
//
// The count of a string is its number of code points (OPA counts runes, not UTF-16 units); of an array its
// length; of an object its keys; of a set its elements. Any other operand is refused in OPA's words.

import { num } from '../core/number.js';
import { operandOf } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { isArray, isObject, isSet, isString } from '../core/value.js';

function count([v], { name }) {
  operandOf(name, 1, v, 'string', 'array', 'object', 'set');
  if (isString(v)) return num(String([...v].length));
  if (isArray(v)) return num(String(v.length));
  if (isObject(v)) return num(String(v.size));
  if (isSet(v)) return num(String(v.size));
  return num('0');
}

defineBuiltin('count', { fn: count });

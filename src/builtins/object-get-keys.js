// L050-object-get-keys: object.get (a key or a path), object.keys. Its row is in DESIGN.md "Leaves".
//
// `object.get` looks its second operand up in the object: a single key, or an array path walked key by key —
// into nested objects by key, into arrays by number index, into sets by membership (the member itself). A step
// that finds nothing gives the default, the third operand; an empty path gives the object. `object.keys` gives
// the object's keys as a set. A first operand that is not an object is refused in OPA's words.

import { decimalOf } from '../core/number.js';
import { operandOf } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { isArray, isNumber, isObject, isSet, setOf } from '../core/value.js';

// The value `key` finds in `value`, or undefined: an object's entry, an array's element at a number index, a
// set's member itself.
function step(value, key) {
  if (isObject(value)) return value.get(key);
  if (isArray(value)) {
    if (!isNumber(key)) return undefined;
    const d = decimalOf(key);
    const shift = d.exp - BigInt(d.digits.length);
    if (shift < 0n) return undefined;
    const i = Number(BigInt(d.sign) * BigInt(d.digits || '0') * 10n ** shift);
    return i >= 0 && i < value.length ? value[i] : undefined;
  }
  if (isSet(value)) return value.has(key) ? key : undefined;
  return undefined;
}

function get([obj, key, fallback], { name }) {
  operandOf(name, 1, obj, 'object');
  const path = isArray(key) ? key : [key];
  let value = obj;
  for (const k of path) {
    value = step(value, k);
    if (value === undefined) return fallback;
  }
  return value;
}

function keys([obj], { name }) {
  operandOf(name, 1, obj, 'object');
  return setOf([...obj].map(([k]) => k));
}

defineBuiltin('object.get', { fn: get });
defineBuiltin('object.keys', { fn: keys });

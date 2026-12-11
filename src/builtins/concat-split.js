// L055-concat-split: concat, split, strings.split_n. Its row is in DESIGN.md "Leaves".
//
// `concat` joins the strings of an array or set with the separator. `split` cuts a string at every occurrence
// of the separator; an empty separator cuts between code points, and cutting the empty string that way gives
// no parts. `strings.split_n` cuts the same way, then keeps the first n parts for positive n, the last |n|
// for negative n, and none for zero. Operands of the wrong type are refused in OPA's words.

import { decimalOf } from '../core/number.js';
import { operandElementError, operandError, operandOf } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { arrayOf, isString } from '../core/value.js';

function concat([sep, coll], { name }) {
  operandOf(name, 1, sep, 'string');
  operandOf(name, 2, coll, 'array', 'set');
  for (const item of coll) {
    if (!isString(item)) throw operandElementError(name, 2, coll, item, 'string');
  }
  return [...coll].join(sep);
}

function parts(s, sep) {
  if (sep !== '') return s.split(sep);
  return s === '' ? [] : [...s];
}

function split([s, sep], { name }) {
  operandOf(name, 1, s, 'string');
  operandOf(name, 2, sep, 'string');
  return arrayOf(parts(s, sep));
}

function splitN([s, sep, n], { name }) {
  operandOf(name, 1, s, 'string');
  operandOf(name, 2, sep, 'string');
  operandOf(name, 3, n, 'number');
  const d = decimalOf(n);
  const shift = d.exp - BigInt(d.digits.length);
  if (shift < 0n) throw operandError(name, 3, 'must be integer');
  const count = Number(BigInt(d.sign) * BigInt(d.digits || '0') * 10n ** shift);
  const all = parts(s, sep);
  if (count === 0) return arrayOf();
  return arrayOf(count > 0 ? all.slice(0, count) : all.slice(count));
}

defineBuiltin('concat', { fn: concat });
defineBuiltin('split', { fn: split });
defineBuiltin('strings.split_n', { fn: splitN });

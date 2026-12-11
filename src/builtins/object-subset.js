// L053-object-subset: object.subset. Its row is in DESIGN.md "Leaves".
//
// `object.subset(a, b)` answers whether `b` is contained in `a`: equal values are subsets of each other; an
// object is a subset of an object holding every key of the first with a subset value; an array or set is a
// subset of an array or set when every element of the first is a subset of some element of the second. Any
// other pairing is not a subset.

import { defineBuiltin } from '../core/registry.js';
import { compare, isArray, isObject, isSet } from '../core/value.js';

function subset(a, b) {
  if (compare(a, b) === 0) return true;
  if (isObject(a) && isObject(b)) {
    for (const [k, v] of a) {
      const bv = b.get(k);
      if (bv === undefined || !subset(v, bv)) return false;
    }
    return true;
  }
  if ((isArray(a) || isSet(a)) && (isArray(b) || isSet(b))) {
    const bs = [...b];
    return [...a].every((x) => bs.some((y) => subset(x, y)));
  }
  return false;
}

defineBuiltin('object.subset', { fn: ([a, b]) => subset(b, a) });

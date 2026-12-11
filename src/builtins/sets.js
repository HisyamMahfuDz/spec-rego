// L049-sets: `&`, `|`, intersection, union. Its row is in DESIGN.md "Leaves".
//
// `&` and `|` are set intersection and union of two sets. `intersection` and `union` fold a set of sets: the
// elements common to every member set, and the elements of any member set; the empty set of sets gives the
// empty set. Operands that are not sets, or a set holding a non-set, are refused in OPA's words.

import { operandElementError, operandOf } from '../core/operands.js';
import { defineBuiltin } from '../core/registry.js';
import { isSet, setOf } from '../core/value.js';

function members(name, v) {
  operandOf(name, 1, v, 'set');
  for (const item of v) {
    if (!isSet(item)) throw operandElementError(name, 1, v, item, 'set');
  }
  return [...v];
}

function intersect([a, b], { name }) {
  operandOf(name, 1, a, 'set');
  operandOf(name, 2, b, 'set');
  return setOf([...a].filter((x) => b.has(x)));
}

function unionTwo([a, b], { name }) {
  operandOf(name, 1, a, 'set');
  operandOf(name, 2, b, 'set');
  return setOf([...a, ...b]);
}

function intersection([v], { name }) {
  const sets = members(name, v);
  if (sets.length === 0) return setOf();
  return setOf([...sets[0]].filter((x) => sets.every((s) => s.has(x))));
}

function union([v], { name }) {
  return setOf(members(name, v).flatMap((s) => [...s]));
}

defineBuiltin('and', { fn: intersect });
defineBuiltin('or', { fn: unionTwo });
defineBuiltin('intersection', { fn: intersection });
defineBuiltin('union', { fn: union });

function deepClone(value, seen = new WeakMap()) {
  if (value === null || typeof value !== 'object') {
    return value;
  }

  if (seen.has(value)) {
    return seen.get(value);
  }

  let clone;

  if (value instanceof Date) {
    clone = new Date(value.getTime());
    if (Object.getPrototypeOf(value) !== Date.prototype) {
      Object.setPrototypeOf(clone, Object.getPrototypeOf(value));
    }
    seen.set(value, clone);
  } else if (value instanceof RegExp) {
    clone = new RegExp(value.source, value.flags);
    clone.lastIndex = value.lastIndex;
    if (Object.getPrototypeOf(value) !== RegExp.prototype) {
      Object.setPrototypeOf(clone, Object.getPrototypeOf(value));
    }
    seen.set(value, clone);
  } else if (value instanceof Map) {
    clone = new Map();
    if (Object.getPrototypeOf(value) !== Map.prototype) {
      Object.setPrototypeOf(clone, Object.getPrototypeOf(value));
    }
    seen.set(value, clone);
    value.forEach((v, k) => {
      clone.set(deepClone(k, seen), deepClone(v, seen));
    });
  } else if (value instanceof Set) {
    clone = new Set();
    if (Object.getPrototypeOf(value) !== Set.prototype) {
      Object.setPrototypeOf(clone, Object.getPrototypeOf(value));
    }
    seen.set(value, clone);
    value.forEach((v) => {
      clone.add(deepClone(v, seen));
    });
  } else if (Array.isArray(value)) {
    clone = [];
    if (Object.getPrototypeOf(value) !== Array.prototype) {
      Object.setPrototypeOf(clone, Object.getPrototypeOf(value));
    }
    seen.set(value, clone);
  } else {
    clone = Object.create(Object.getPrototypeOf(value));
    seen.set(value, clone);
  }

  for (const key of Reflect.ownKeys(value)) {
    if (Array.isArray(value) && key === 'length') {
      continue;
    }

    const descriptor = Object.getOwnPropertyDescriptor(value, key);
    if (!descriptor) continue;

    if ('value' in descriptor) {
      Object.defineProperty(clone, key, {
        ...descriptor,
        value: deepClone(descriptor.value, seen),
      });
    } else {
      Object.defineProperty(clone, key, descriptor);
    }
  }

  return clone;
}

module.exports = { deepClone };
function rawGet(key) {
  try {
    if (typeof GM_getValue === 'function') {
      const val = GM_getValue(key, null);
      if (val !== null && val !== undefined) return val;
    }
  } catch (_) {
    /* fallback to localStorage */
  }
  try {
    return localStorage.getItem(key);
  } catch (_) {
    return null;
  }
}

function rawSet(key, value) {
  try {
    if (typeof GM_setValue === 'function') {
      GM_setValue(key, value);
    }
  } catch (_) {
    /* ignore */
  }
  try {
    localStorage.setItem(key, value);
  } catch (_) {
    /* ignore */
  }
}

export function migrateLegacyPrefs(raw, defaults) {
  if (!raw || typeof raw !== 'object') return { ...defaults };
  const merged = { ...defaults };
  for (const key of Object.keys(defaults)) {
    if (raw[key] !== undefined && raw[key] !== null) {
      merged[key] = raw[key];
    }
  }
  return merged;
}

export function createStore(storageKey, defaults, legacyKeys = []) {
  let state = null;
  const listeners = new Set();

  function load() {
    if (state) return state;
    let parsed = null;
    const raw = rawGet(storageKey);
    if (raw) {
      try {
        parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
      } catch (_) {
        parsed = null;
      }
    }
    if (!parsed && Array.isArray(legacyKeys)) {
      for (const lk of legacyKeys) {
        const lraw = rawGet(lk);
        if (!lraw) continue;
        try {
          parsed = typeof lraw === 'string' ? JSON.parse(lraw) : lraw;
          if (parsed) break;
        } catch (_) {
          parsed = null;
        }
      }
    }
    state = migrateLegacyPrefs(parsed, defaults);
    return state;
  }

  function persist() {
    try {
      rawSet(storageKey, JSON.stringify(state));
    } catch (_) {
      /* ignore */
    }
  }

  return {
    all() {
      return { ...load() };
    },
    get(key) {
      const s = load();
      return key in s ? s[key] : defaults[key];
    },
    set(key, value) {
      const s = load();
      if (s[key] === value) return;
      s[key] = value;
      persist();
      listeners.forEach((fn) => {
        try { fn(s, key, value); } catch (_) { /* ignore */ }
      });
    },
    patch(partial) {
      const s = load();
      let changed = false;
      for (const [k, v] of Object.entries(partial || {})) {
        if (s[k] !== v) {
          s[k] = v;
          changed = true;
        }
      }
      if (!changed) return;
      persist();
      listeners.forEach((fn) => {
        try { fn(s, '*', partial); } catch (_) { /* ignore */ }
      });
    },
    onChange(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }
  };
}

export function createCacheBox(storageKey) {
  return {
    get(fallback = null) {
      const raw = rawGet(storageKey);
      if (!raw) return fallback;
      try {
        return typeof raw === 'string' ? JSON.parse(raw) : raw;
      } catch (_) {
        return fallback;
      }
    },
    set(val) {
      try {
        rawSet(storageKey, JSON.stringify(val));
      } catch (_) {
        /* ignore */
      }
    }
  };
}

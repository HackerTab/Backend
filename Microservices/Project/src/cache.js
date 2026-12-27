export class LRUTTLCache {
  constructor(capacity = 4, ttlMs = 30_000) {
    this.capacity = capacity;
    this.ttlMs = ttlMs;
    this.store = new Map();
  }

  get(key) {
    const entry = this.store.get(key);
    if (!entry) return null;

    if (performance.now() >= entry.expiresAt) {
      this.store.delete(key);
      return null;
    }

    // Refresh recency
    this.store.delete(key);
    this.store.set(key, entry);
    return entry.value;
  }

  put(key, value) {
    let evicted = null;
    if (this.store.has(key)) {
      this.store.delete(key);
    } else if (this.store.size >= this.capacity) {
      evicted = this.store.keys().next().value;
      this.store.delete(evicted);
    }

    this.store.set(key, {
      value,
      expiresAt: performance.now() + this.ttlMs,
    });
    return evicted;
  }

  clear() {
    this.store.clear();
  }
}

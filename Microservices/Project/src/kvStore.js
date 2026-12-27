import { LRUTTLCache } from "./cache.js";
import { ConsistentHashRing } from "./consistentHash.js";
import { StorageNode } from "./storageNode.js";

export class DistributedKVStore {
  constructor({
    nodeIds,
    replicationFactor = 2,
    vnodes = 3,
    cacheCapacity = 4,
    cacheTtlMs = 30_000,
  }) {
    this.replicationFactor = replicationFactor;
    this.ring = new ConsistentHashRing(vnodes);
    this.nodes = new Map();
    this.cache = new LRUTTLCache(cacheCapacity, cacheTtlMs);

    for (const nodeId of nodeIds) {
      this.nodes.set(nodeId, new StorageNode(nodeId));
      this.ring.addNode(nodeId);
    }
  }

  put(key, value) {
    const prefs = this.ring.getPreferenceList(key, this.replicationFactor);
    const writtenTo = [];

    for (const nodeId of prefs) {
      const node = this.nodes.get(nodeId);
      if (node?.alive) {
        node.data.set(key, value);
        writtenTo.push(nodeId);
      }
    }

    if (writtenTo.length === 0) {
      throw new Error(`Unavailable: all replicas down for ${key}`);
    }

    this.cache.put(key, value);
    const mode = writtenTo.length === this.replicationFactor ? "OK" : "DEGRADED";
    return `${mode} (replicas=[${writtenTo.join(", ")}])`;
  }

  get(key) {
    const cached = this.cache.get(key);
    if (cached !== null) {
      return { value: cached, source: "CACHE_HIT" };
    }

    const prefs = this.ring.getPreferenceList(key, this.replicationFactor);
    for (let i = 0; i < prefs.length; i += 1) {
      const nodeId = prefs[i];
      const node = this.nodes.get(nodeId);
      if (node?.alive && node.data.has(key)) {
        const value = node.data.get(key);
        this.cache.put(key, value);
        const source = i === 0 ? "PRIMARY" : `FALLBACK_REPLICA:${nodeId}`;
        return { value, source };
      }
    }

    return { value: null, source: "MISS_OR_UNAVAILABLE" };
  }

  addNode(nodeId) {
    const snapshot = new Map();
    for (const node of this.nodes.values()) {
      for (const [k, v] of node.data.entries()) {
        snapshot.set(k, v);
      }
    }

    const oldPrimary = new Map();
    for (const key of snapshot.keys()) {
      oldPrimary.set(key, this.ring.getPreferenceList(key, 1)[0]);
    }

    this.nodes.set(nodeId, new StorageNode(nodeId));
    this.ring.addNode(nodeId);

    let primaryChanges = 0;
    for (const [key, value] of snapshot.entries()) {
      const prefs = this.ring.getPreferenceList(key, this.replicationFactor);
      if (prefs[0] && prefs[0] !== oldPrimary.get(key)) {
        primaryChanges += 1;
      }
      for (const targetId of prefs) {
        const target = this.nodes.get(targetId);
        if (target?.alive) target.data.set(key, value);
      }
    }
    return primaryChanges;
  }

  removeNode(nodeId) {
    const departing = this.nodes.get(nodeId);
    if (!departing) return 0;

    this.nodes.delete(nodeId);
    this.ring.removeNode(nodeId);

    let copied = 0;
    for (const [key, value] of departing.data.entries()) {
      const prefs = this.ring.getPreferenceList(key, this.replicationFactor);
      for (const targetId of prefs) {
        const target = this.nodes.get(targetId);
        if (target?.alive && !target.data.has(key)) {
          target.data.set(key, value);
          copied += 1;
        }
      }
    }
    return copied;
  }

  setNodeAlive(nodeId, alive) {
    const node = this.nodes.get(nodeId);
    if (node) node.alive = alive;
  }

  dumpDistribution() {
    const result = {};
    for (const [nodeId, node] of [...this.nodes.entries()].sort()) {
      result[nodeId] = [...node.data.keys()].sort();
    }
    return result;
  }
}

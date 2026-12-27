import { createHash } from "node:crypto";

function hashToBigInt(input) {
  const hex = createHash("sha256").update(input).digest("hex");
  return BigInt(`0x${hex}`);
}

export class ConsistentHashRing {
  constructor(replicas = 3) {
    this.replicas = replicas;
    this.ring = []; // Sorted BigInt hashes
    this.ringToNode = new Map();
    this.nodes = new Set();
  }

  #lowerBound(target) {
    let lo = 0;
    let hi = this.ring.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.ring[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }

  #upperBound(target) {
    let lo = 0;
    let hi = this.ring.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (this.ring[mid] <= target) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  }

  addNode(nodeId) {
    if (this.nodes.has(nodeId)) return;
    this.nodes.add(nodeId);

    for (let i = 0; i < this.replicas; i += 1) {
      const h = hashToBigInt(`${nodeId}#v${i}`);
      const idx = this.#lowerBound(h);
      this.ring.splice(idx, 0, h);
      this.ringToNode.set(h, nodeId);
    }
  }

  removeNode(nodeId) {
    if (!this.nodes.has(nodeId)) return;
    this.nodes.delete(nodeId);

    for (let i = 0; i < this.replicas; i += 1) {
      const h = hashToBigInt(`${nodeId}#v${i}`);
      const idx = this.#lowerBound(h);
      if (idx < this.ring.length && this.ring[idx] === h) {
        this.ring.splice(idx, 1);
        this.ringToNode.delete(h);
      }
    }
  }

  getPreferenceList(key, count) {
    if (this.ring.length === 0) return [];
    const h = hashToBigInt(key);
    let idx = this.#upperBound(h) % this.ring.length;

    const ordered = [];
    let visited = 0;
    while (visited < this.ring.length && ordered.length < count) {
      const nodeId = this.ringToNode.get(this.ring[idx]);
      if (!ordered.includes(nodeId)) ordered.push(nodeId);
      idx = (idx + 1) % this.ring.length;
      visited += 1;
    }
    return ordered;
  }
}

import { DistributedKVStore } from "./kvStore.js";

const sampleData = [
  ["user:101", JSON.stringify({ name: "Alice" })],
  ["user:102", JSON.stringify({ name: "Bob" })],
  ["user:103", JSON.stringify({ name: "Charlie" })],
  ["user:104", JSON.stringify({ name: "Diana" })],
  ["user:105", JSON.stringify({ name: "Eve" })],
  ["user:106", JSON.stringify({ name: "Frank" })],
];

const kv = new DistributedKVStore({
  nodeIds: ["node-A", "node-B", "node-C"],
  replicationFactor: 2,
  vnodes: 4,
  cacheCapacity: 3,
  cacheTtlMs: 2_000,
});

console.log("=== 1. Initial Writes ===");
for (const [key, value] of sampleData) {
  console.log(`${key} -> ${kv.put(key, value)}`);
}
console.log("Distribution:", kv.dumpDistribution());

console.log("\n=== 2. Cache Hits & LRU Eviction ===");
for (const key of ["user:101", "user:102", "user:103", "user:104", "user:101"]) {
  const { value, source } = kv.get(key);
  console.log(`GET ${key}: ${source} (${value})`);
}

console.log("\n=== 3. Node Join (node-D) ===");
const changed = kv.addNode("node-D");
console.log(`Primary-ownership changes: ${changed}/${sampleData.length}`);
console.log("Distribution:", kv.dumpDistribution());

console.log("\n=== 4. Node Failure (node-B down) ===");
kv.setNodeAlive("node-B", false);
kv.cache.clear(); // Bypass cache to verify replica failover
for (const [key] of sampleData) {
  const { value, source } = kv.get(key);
  console.log(`GET ${key}: ${source} -> ${value}`);
}

console.log("\n=== 5. Node Leave (node-C) ===");
kv.setNodeAlive("node-B", true);
const copied = kv.removeNode("node-C");
console.log(`Keys copied to surviving replicas: ${copied}`);
console.log("Remaining nodes:", kv.dumpDistribution());

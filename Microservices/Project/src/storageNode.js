export class StorageNode {
  constructor(nodeId) {
    this.nodeId = nodeId;
    this.alive = true;
    this.data = new Map();
  }
}

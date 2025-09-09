class Node {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class Tree {
  constructor(array) {
    this.root = Tree.#buildTree(array); 
  }

  static #buildTree(array) {              // ③ 只供类内部用
    if (array.length === 0) return null;
    array = [...new Set(array)].sort((a, b) => a - b);
    const mid = Math.floor(array.length / 2);
    const node = new Node(array[mid]);
    node.left  = Tree.#buildTree(array.slice(0, mid));
    node.right = Tree.#buildTree(array.slice(mid + 1));
    return node;
  }
  rebalance() {                          // ② 正式实例方法
    const nodes = [];
    this.inOrderForEach(n => nodes.push(n.value));
    this.root = Tree.#buildTree(nodes);
  }
  insert(value) {
    this.root = this.#insertRec(this.root, value);
  }

  deleteItem(value) {
    this.root = this.#deleteItemRec(this.root, value);
  }

  find(value) {
    return this.#findRec(this.root, value);
  }

  levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("A callback function is required");
    }
    const q = [this.root];
    while (q.length) {
      const cur = q.shift();
      if (!cur) continue;
      callback(cur);
      if (cur.left) q.push(cur.left);
      if (cur.right) q.push(cur.right);
    }
  }


  isBalanced() {
  return this.#checkBalance(this.root) !== -Infinity;
}

#checkBalance(node) {
  if (node === null) return -1;          // 空子树高度 -1

  const leftH  = this.#checkBalance(node.left);
  const rightH = this.#checkBalance(node.right);

  // 子树已经不平衡，或者当前节点不平衡，直接向上传递失败标记
  if (leftH === -Infinity ||
      rightH === -Infinity ||
      Math.abs(leftH - rightH) > 1) {
    return -Infinity;
  }
  return 1 + Math.max(leftH, rightH);    // 正常返回高度
}

  height(value) {
  const node = this.find(value);
  if (node === null) return null;      // 值不存在
  return this.#heightRec(node);
}

#heightRec(node) {
  if (node === null) return -1;        // 空子树：边数为 -1，叶子节点两空子树会抵消成 0
  const leftH  = this.#heightRec(node.left);
  const rightH = this.#heightRec(node.right);
  return 1 + Math.max(leftH, rightH);  // 当前层贡献 1 条边
}

depth(value) {
  return this.#depthRec(this.root, value, 0);
}

#depthRec(node, value, currentDepth) {
  if (node === null) return null;               // 走到底也没找到
  if (node.value === value) return currentDepth;// 找到，返回当前深度（边数）
  // 先去左子树找，找不到再去右子树
  return this.#depthRec(node.left,  value, currentDepth + 1) ??
         this.#depthRec(node.right, value, currentDepth + 1);
}

  /* ===== 中序：左 → 根 → 右 ===== */
  inOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback function is required");
    this.#inOrderRec(this.root, callback);
  }
  #inOrderRec(node, cb) {
    if (node === null) return;
    this.#inOrderRec(node.left, cb);
    cb(node);
    this.#inOrderRec(node.right, cb);
  }

  /* ===== 前序：根 → 左 → 右 ===== */
  preOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback function is required");
    this.#preOrderRec(this.root, callback);
  }
  #preOrderRec(node, cb) {
    if (node === null) return;
    cb(node);
    this.#preOrderRec(node.left, cb);
    this.#preOrderRec(node.right, cb);
  }

  /* ===== 后序：左 → 右 → 根 ===== */
  postOrderForEach(callback) {
    if (typeof callback !== "function")
      throw new Error("A callback function is required");
    this.#postOrderRec(this.root, callback);
  }
  #postOrderRec(node, cb) {
    if (node === null) return;
    this.#postOrderRec(node.left, cb);
    this.#postOrderRec(node.right, cb);
    cb(node);
  }
  #insertRec(node, value) {
    if (node === null) return new Node(value);
    if (value === node.value) return node;

    if (value < node.value) {
      node.left = this.#insertRec(node.left, value);
    } else {
      node.right = this.#insertRec(node.right, value);
    }
    return node;
  }

  #deleteItemRec(node, value) {
    if (node === null) return null;

    if (value < node.value) {
      node.left = this.#deleteItemRec(node.left, value);
    } else if (value > node.value) {
      node.right = this.#deleteItemRec(node.right, value);
    } else {
      if (node.left === null) return node.right;
      if (node.right === null) return node.left;

      const minRight = this.#findMin(node.right);
      node.value = minRight.value;
      node.right = this.#deleteItemRec(node.right, minRight.value);
    }
    return node;
  }
  #findMin(node) {
    while (node.left !== null) node = node.left;
    return node;
  }

  #findRec(node, value) {
    if (node === null) return null;
    if (value === node.value) return node;
    return value < node.value
      ? this.#findRec(node.left, value)
      : this.#findRec(node.right, value);
  }
}

function buildTree(array) {
  if (array.length === 0) return null;
  array = [...new Set(array)].sort((a, b) => a - b);
  const mid = Math.floor(array.length / 2);
  const node = new Node(array[mid]);
  node.left = buildTree(array.slice(0, mid));
  node.right = buildTree(array.slice(mid + 1));
  return node;
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null) {
    return;
  }
  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  }
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.value}`);
  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
  }
};



export { Tree, Node,  prettyPrint};
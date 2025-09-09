import { Tree, Node } from './node.js';

/* ================= 驱动脚本 ================= */

// 1. 生成 <100 的随机数组
function randomArray(count = 15, max = 100) {
  const set = new Set();
  while (set.size < count) set.add(Math.floor(Math.random() * max));
  return [...set];
}

// 2. 统一打印四种遍历
function printOrders(label, tree) {
  const result = { level: [], pre: [], in: [], post: [] };

  tree.levelOrderForEach(n => result.level.push(n.value));
  tree.preOrderForEach(n  => result.pre.push(n.value));
  tree.inOrderForEach(n   => result.in.push(n.value));
  tree.postOrderForEach(n => result.post.push(n.value));

  console.log(`\n${label}`);
  console.log('level:', result.level.join(' '));
  console.log('pre:  ', result.pre.join(' '));
  console.log('in:   ', result.in.join(' '));
  console.log('post: ', result.post.join(' '));
}

// 3. 主流程
console.log('=== BST 平衡/再平衡演示 ===');

const arr = randomArray(15, 100);
console.log('初始随机数组 (<100):', arr.join(' '));

const tree = new Tree(arr);
console.log('\n初始树是否平衡？', tree.isBalanced());

printOrders('【初始树遍历】', tree);

// 4. 插入 >100 的大数，让树失衡
[150, 200, 250, 300].forEach(n => tree.insert(n));
console.log('\n插入大数后是否平衡？', tree.isBalanced());

printOrders('【失衡后遍历】', tree);

// 5. 再平衡
tree.rebalance();
console.log('\nrebalance 后是否平衡？', tree.isBalanced());

printOrders('【再平衡后遍历】', tree);
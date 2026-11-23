// 1660. Correct a Binary Tree
// https://leetcode.com/problems/correct-a-binary-tree/description/
// T.C.: O(n)
// S.C.: O(n)
/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {number} from
 * @param {number} to
 * @return {TreeNode}
 */
var correctBinaryTree = function (root) {
  // Queue for BFS. Every element stores [node, parent]
  const queue = [[root, null]];

  // Traverse Level by Level
  while (queue.length) {
    // Nodes in the current level
    const n = queue.length;

    // Hash Set to store nodes of the current level
    const visited = new Set();

    // Traverse all nodes in the current level
    for (let i = 0; i < n; i++) {
      // Pop the node and its parent from the queue
      const [node, parent] = queue.shift();

      // If node.right is already visited, then node is defective
      if (visited.has(node.right)) {
        // Replace the child of node's parent with null and return root
        if (parent.left === node) {
          parent.left = null;
        } else {
          parent.right = null;
        }
        return root;
      }

      // Add node to visited
      visited.add(node);

      // Add child in queue for traversal in next level
      // They won't get popped in this level because of "n"
      // Add right child first, so that we can explore right to left
      if (node.right) {
        queue.push([node.right, node]);
      }
      if (node.left) {
        queue.push([node.left, node]);
      }
    }
  }

  // For the sake of compilation
  return root;
};

// [1, 2, 3]
var root = {
    val: 1,
    left: {
      val: 2,
      left: null,
      right: null,
    },
    right: {
      val: 3,
      left: null,
      right: null,
    },
  },
  fromNode = 2,
  toNode = 3;
// [1, null, 3]
var expected = {
  val: 1,
  left: null,
  right: {
    val: 3,
    left: null,
    right: null,
  },
};
var result = correctBinaryTree(root, fromNode, toNode);
console.log(result, JSON.stringify(result) === JSON.stringify(expected));

// [8, 3, 1, 7, null, 9, 4, 2, null, null, null, 5, 6]
var root = {
    val: 8,
    left: {
      val: 3,
      left: {
        val: 7,
        left: {
          val: 2,
          left: null,
          right: null,
        },
        right: null,
      },
      right: null,
    },
    right: {
      val: 1,
      left: {
        val: 9,
        left: null,
        right: null,
      },
      right: {
        val: 4,
        left: {
          val: 5,
          left: null,
          right: null,
        },
        right: {
          val: 6,
          left: null,
          right: null,
        },
      },
    },
  },
  fromNode = 7,
  toNode = 4;
// [8, 3, 1, null, null, 9, 4, null, null, 5, 6];
var expected = {
  val: 8,
  left: {
    val: 3,
    left: null,
    right: null,
  },
  right: {
    val: 1,
    left: {
      val: 9,
      left: null,
      right: null,
    },
    right: {
      val: 4,
      left: {
        val: 5,
        left: null,
        right: null,
      },
      right: {
        val: 6,
        left: null,
        right: null,
      },
    },
  },
};
var result = correctBinaryTree(root, fromNode, toNode);
console.log(result, JSON.stringify(result) === JSON.stringify(expected));

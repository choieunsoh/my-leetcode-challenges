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
  // Hash Set to store node value of rightmost branch
  const visited = new Set();

  // Do Reverse Postorder Traversal.
  const buildCorrectTree = (node) => {
    // If Empty Node, return
    if (node === null) {
      return null;
    }

    // If node.right is already visited, then the node is defective
    // No need to build tree rooted at "node". Replace it with null
    if (node.right !== null && visited.has(node.right.val)) {
      return null;
    }

    // Add this node's value to the visited
    visited.add(node.val);

    // Recursively build tree rooted at "node"
    // Build the right subtree first, so that we can explore the right to left
    node.right = buildCorrectTree(node.right);
    node.left = buildCorrectTree(node.left);

    // Return root of built tree
    return node;
  };

  // Build entire tree
  return buildCorrectTree(root);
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

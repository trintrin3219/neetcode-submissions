/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    /**
     * @param {TreeNode} root
     * @param {number} val
     * @return {TreeNode}
     */
    searchBST(root, val) {
        if (root === null)
        return null; 

        if (val > root.val)
        return this.searchBST(root.right, val)

        if (val < root.val)
        return this.searchBST(root.left, val)

        else return root 
    }
}

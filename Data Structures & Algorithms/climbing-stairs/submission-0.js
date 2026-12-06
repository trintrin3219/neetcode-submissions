class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(n) {
        if (n <= 2) return n

        let last1 = 1; 
        let last2 = 2; 
        
        for (let i = 3; i <= n; i++) {
            const curr = last1 + last2; 
            last1 = last2; 
            last2=curr
        }

        return last2

    }
}

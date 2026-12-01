class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMaxConsecutiveOnes(nums) {
        let count = 0; 
        let maxCount = 0; 

        nums.forEach(num => {
            if (num === 1) {
                count++
                maxCount = Math.max(count, maxCount);
            }
            if (num === 0) {
                count = 0
            }
        });

        return maxCount
    }
}

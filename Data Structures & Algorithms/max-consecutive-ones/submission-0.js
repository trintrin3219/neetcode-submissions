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
                maxCount = Math.max(maxCount, count)
            } else { count = 0 }
        });

        return maxCount; 
    }
}

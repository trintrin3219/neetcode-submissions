class Solution {
    /**
     * @param {number[]} nums
     * @param {number} val
     * @return {number}
     */
    removeElement(nums, val) {
        let readIndex = 0; 
        let writeIndex = 0; 
        
        for (;readIndex < nums.length; readIndex++) {
            if (nums[readIndex] !== val) {
                nums[writeIndex] = nums[readIndex]
                writeIndex++
            }
        };

        return writeIndex
    }

    
}

class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    getConcatenation(nums) {
        
        nums.forEach(num => nums.push(num))
        return nums
    
    }
}

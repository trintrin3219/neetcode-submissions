class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */

    hoursNeeded(piles, k) {
        let totalHours = 0; 
        for (let i = 0; i < piles.length; i++) {
            totalHours += Math.ceil(piles[i] / k)
        }

        return totalHours 
    }

    minEatingSpeed(piles, h) {
        let low = 1;
        let high = Math.max(...piles);
        
    
        while (low < high) {
            let mid = Math.floor((low + high) / 2); 
            if (this.hoursNeeded(piles, mid) <= h) {
                high = mid
            } else {
                low = mid + 1
            }
        }

        return low
    }
}

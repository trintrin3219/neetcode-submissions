class Solution {
    /**
     * @param {string[]} operations
     * @return {number}
     */
    calPoints(operations) {
        let records = []; 
        let i = 0; 
        const n = operations.length 

        for (; i < n; i++) {

            if (operations[i] === '+') {
                records.push(records[records.length - 1] + records[records.length - 2]);
            } else if (operations[i] === 'D') {
                records.push(records[records.length - 1] * 2);
            } else if (operations[i] === 'C') {
                records.pop();
            } else {
                records.push(Number(operations[i]));
            }
        }

        return records.reduce((acc, current) => acc + current, 0)
    }
}

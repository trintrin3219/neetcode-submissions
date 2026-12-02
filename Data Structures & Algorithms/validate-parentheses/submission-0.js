class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        let stack = []; 
        const pairs = {
            '(' : ')',
            '{' : '}',
            '[' : ']'
            
        };

        for (const char of s) {
            if (pairs[char]) {
                stack.push(char)
            } else if (char === ')' || char === '}' || char === ']') {
                if (pairs[stack.pop()] !== char) {
                    return false 
                } 
            }
        };

        return stack.length===0;
    }
}

class MinStack {
    constructor() {
        this.stack = []; 
        this.minStack = []; 
        
    }

    /**
     * @param {number} val
     * @return {void}
     */
    push(val) {
        this.stack.push(val)
        const currentMin = this.minStack.length === 0 ? 
        val : Math.min(val, this.minStack[this.minStack.length -1])
        this.minStack.push(currentMin)

    }

    /**
     * @return {void}
     */
    pop() {
        this.minStack.pop()
        return this.stack.length !== 0 ? this.stack.pop() : null;
        
    }

    /**
     * @return {number}
     */
    top() {
        return this.stack.length !== 0 ? this.stack[this.stack.length -1] : null
    }

    /**
     * @return {number}
     */
    getMin() {
        return this.minStack.length !== 0 ? this.minStack[this.minStack.length - 1] : null;
    }
}

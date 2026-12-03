class ListNode {
    constructor(val) {
        this.val = val;
        this.next = null;
    }
}

class MyLinkedList {
    constructor() {
        this.head = null; 
        this.tail = null; 
        this.size = 0; 
    }

    /**
     * @param {number} index
     * @return {ListNode}
     */
    getPrev(index) {
        let current = this.head;  

        for (let i = 0; i < index - 1; i++) {
            current = current.next;
        }

        return current; 
    }

    /**
     * @param {number} index
     * @return {number}
     */
    get(index) {
        let current = this.head; 
        let count = 0; 

        while (current !== null) {
            if (count === index) {
                return current.val
            }
            current = current.next; 
            count++; 
        }
        return -1; 
    }

    /**
     * @param {number} val
     * @return {void}
     */
    addAtHead(val) {
        const newNode = new ListNode(val); 
        if (this.size === 0) {
            this.head = newNode; 
            this.tail = newNode; 
        } else {
        newNode.next = this.head;
        this.head = newNode; 
        }
        this.size++
    }

    /**
     * @param {number} val
     * @return {void}
     */
    addAtTail(val) {
        const newNode = new ListNode(val);

        if (this.size === 0) {
            this.tail = newNode; 
            this.head = newNode; 
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.size++;
    }

    /**
     * @param {number} index
     * @param {number} val
     * @return {void}
     */
    addAtIndex(index, val) {
        if (index > this.size || index < 0) return;
        if (index === 0) {
            this.addAtHead(val);
            return;
        }
        if (index === this.size) {
            this.addAtTail(val);
            return;
        }
        const newNode = new ListNode(val);
        const prevNode = this.getPrev(index);
        const nextNode = prevNode.next;
        newNode.next = nextNode;
        prevNode.next = newNode;
        this.size++;
    }

    /**
     * @param {number} index
     * @return {void}
     */
    deleteAtIndex(index) {
        if (index >= this.size || index < 0) return;
        if (index === 0) {
            this.head = this.head.next;
            if (this.size === 1) {
                this.tail = null;
            }
        } else {
            const prevNode = this.getPrev(index);
            prevNode.next = prevNode.next.next;
            if (index === this.size - 1) {
                this.tail = prevNode;
            }
        }
        this.size--;
    }
}

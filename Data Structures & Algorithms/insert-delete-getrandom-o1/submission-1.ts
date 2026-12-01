class RandomizedSet {
    size: number
    numMap:Set<number>;
    
    constructor() {
        this.numMap = new Set();
    }

    /**
     * @param {number} val
     * @return {boolean}
     */
    insert(val) {
        if (this.numMap.has(val)) return false;
        this.numMap.add(val);
        return true;
    }

    /**
     * @param {number} val
     * @return {boolean}
     */
    remove(val) {
        if (!this.numMap.has(val)) return false;
        this.numMap.delete(val);
        return true;
    }

    /**
     * @return {number}
     */
    getRandom() {
        const keys = [...this.numMap.keys()];
        console.log(keys);
        const idx = Math.floor(Math.random() * this.numMap.size);
        return keys[idx];
    }
}
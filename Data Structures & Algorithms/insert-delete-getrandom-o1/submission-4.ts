class RandomizedSet {
    private numMap: Map<number, number>;
    private nums: number[];

    constructor() {
        this.numMap = new Map();
        this.nums = [];
    }

    /**
     * @param {number} val
     * @return {boolean}
     */
    insert(val: number): boolean {
        if (this.numMap.has(val)) return false;
        this.numMap.set(val, this.nums.length);
        this.nums.push(val);
        return true;
    }

    /**
     * @param {number} val
     * @return {boolean}
     */
    remove(val: number): boolean {
        if (!this.numMap.has(val)) return false;
        const idx = this.numMap.get(val)!;
        const last = this.nums[this.nums.length - 1];
        this.nums[idx] = last;
        this.numMap.set(last, idx);
        this.nums.pop();
        this.numMap.delete(val);
        return true;
    }

    /**
     * @return {number}
     */
    getRandom(): number {
        return this.nums[Math.floor(Math.random() * this.nums.length)];
    }
}
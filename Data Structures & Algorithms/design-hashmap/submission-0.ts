class ListNode {
    key: number;
    val: number;
    next: ListNode | null;

    /**
     * @param {number} key
     * @param {number} val
     * @param {ListNode} next
     */
    constructor(key: number = -1, val: number = -1, next: ListNode | null = null) {
        this.key = key;
        this.val = val;
        this.next = next;
    }
}

class MyHashMap {
    private map: ListNode[];

    constructor() {
        this.map = Array.from({ length: 1000 }, () => new ListNode());
    }

    /**
     * @param {number} key
     * @return {number}
     */
    hash(key: number): number {
        return key % this.map.length;
    }

    /**
     * @param {number} key
     * @param {number} value
     * @return {void}
     */
    put(key: number, value: number): void {
        let cur = this.map[this.hash(key)];
        while (cur.next) {
            if (cur.next.key === key) {
                cur.next.val = value;
                return;
            }
            cur = cur.next;
        }
        cur.next = new ListNode(key, value);
    }

    /**
     * @param {number} key
     * @return {number}
     */
    get(key: number): number {
        let cur = this.map[this.hash(key)].next;
        while (cur) {
            if (cur.key === key) {
                return cur.val;
            }
            cur = cur.next;
        }
        return -1;
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key: number): void {
        let cur = this.map[this.hash(key)];
        while (cur.next) {
            if (cur.next.key === key) {
                cur.next = cur.next.next;
                return;
            }
            cur = cur.next;
        }
    }
}


// Boolean array

/*
class MyHashMap {
    private map: number[];

    constructor() {
        this.map = new Array(1000001).fill(-1);
    }


    put(key: number, value: number): void {
        this.map[key] = value;
    }


    get(key: number): number {
        return this.map[key];
    }


    remove(key: number): void {
        this.map[key] = -1;
    }
}
*/
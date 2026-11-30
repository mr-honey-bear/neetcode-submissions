class MyHashSet {
    set: { [key: string]: number } 
    constructor() {
        this.set = {};
    }

    /**
     * @param {number} key
     * @return {void}
     */
    add(key: number): void {
        if (!this.set[key]) {
            this.set[key] = 1;
        }
    }

    /**
     * @param {number} key
     * @return {void}
     */
    remove(key: number): void {
        if (this.set[key]) {
            delete this.set[key];
        }
    }

    /**
     * @param {number} key
     * @return {boolean}
     */
    contains(key: number): boolean {
        return Boolean(this.set[key]);
    }
}

/**
 * Your MyHashSet object will be instantiated and called as such:
 * var obj = new MyHashSet()
 * obj.add(key)
 * obj.remove(key)
 * var param_3 = obj.contains(key)
 */


// Boolean array - lots of memmory used.

/* 
class MyHashSet {
    private data: boolean[];

    constructor() {
        this.data = new Array(1000001).fill(false);
    }

    add(key: number): void {
        this.data[key] = true;
    }

    remove(key: number): void {
        this.data[key] = false;
    }

    contains(key: number): boolean {
        return this.data[key];
    }
}
*/

/*
class ListNode {
    key: number;
    next: ListNode | null;

    constructor(key: number) {
        this.key = key;
        this.next = null;
    }
}

class MyHashSet {
    private set: ListNode[];

    constructor() {
        this.set = Array.from({ length: 10000 }, () => new ListNode(0));
    }


    hash(key: number): number {
        return key % this.set.length;
    }

    add(key: number): void {
        let cur = this.set[this.hash(key)];
        while (cur.next) {
            if (cur.next.key === key) {
                return;
            }
            cur = cur.next;
        }
        cur.next = new ListNode(key);
    }

    remove(key: number): void {
        let cur = this.set[this.hash(key)];
        while (cur.next) {
            if (cur.next.key === key) {
                cur.next = cur.next.next;
                return;
            }
            cur = cur.next;
        }
    }

    contains(key: number): boolean {
        let cur = this.set[this.hash(key)];
        while (cur.next) {
            if (cur.next.key === key) {
                return true;
            }
            cur = cur.next;
        }
        return false;
    }
}
*/
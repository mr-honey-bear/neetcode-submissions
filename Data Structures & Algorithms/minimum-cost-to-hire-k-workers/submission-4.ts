class Solution {
    /**
     * @param {number[]} quality
     * @param {number[]} wage
     * @param {number} k
     * @return {number}
     */
    mincostToHireWorkers(quality: number[], wage: number[], k: number): number {
        // we calculate ratio (price/quality) as a unit of (quality of) work and pay
        // largest rate desides how much rest get paid.
        // we will multiply ratio by pay (add wages first then multiply)
        // max heap, we will remove largest quality, we store quality
        const n = quality.length;
        const ratios: [number, number][] = [];
        for (let i = 0; i < n; i++) {
            ratios.push([wage[i] / quality[i], quality[i]]);
        }

        ratios.sort((a, b) => a[0] - b[0]);
        const maxHeap = new MaxHeap([]);
        // max heap because we want to remove largest quality
        // idea is: smallest ratio * smallest quality = best price
        let totalQuality = 0,
            res = Number.MAX_VALUE;

        for (const [ratio, q] of ratios) {
            maxHeap.push(q);
            totalQuality += q;

            if (maxHeap.size > k) {
                totalQuality -= maxHeap.pop();
            }

            if (maxHeap.size === k) {
                res = Math.min(res, totalQuality * ratio);
            }
        }

        return res;
    }
}

class MaxHeap {
    list: number[];

    constructor(list = []) {
        this.list = list;
        this.heapify();
    }

    heapify(): void {
        this.list = this.list.sort((a,b) => b-a);
    }

    pop(): number {
        return this.list.shift();
    }

    push(el): void {
        this.list.push(el);
        this.heapify();
    }

    get size(): number {
        return this.list.length;
    }
}
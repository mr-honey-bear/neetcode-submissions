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
        const workers: [number, number][] = [];
        for (let i = 0; i < n; i++) {
            workers.push([wage[i] / quality[i], quality[i]]);
        }

        workers.sort((a, b) => a[0] - b[0]);
        const maxHeap = new MaxPriorityQueue();
        let totalQuality = 0,
            res = Number.MAX_VALUE;

        for (const [ratio, q] of workers) {
            maxHeap.enqueue(q);
            totalQuality += q;

            if (maxHeap.size() > k) {
                totalQuality -= maxHeap.dequeue();
            }

            if (maxHeap.size() === k) {
                res = Math.min(res, totalQuality * ratio);
            }
        }

        return res;
    }
}

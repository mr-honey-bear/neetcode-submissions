class Solution {
    /**
     * @param {number[][]} graph
     * @return {boolean}
     */
    isBipartite(graph: number[][]): boolean {
        let n = graph.length;
        // we start withh a node and make it even 
        // and connected ones will be odd
        // we will also use thhe array to see if node wasn't visited
        let map = new Map(); // Map node i -> even: 1, odd: -1.

        for (let i = 0; i < n; i++) {
            // skip if visited already.
            if (map.has(i)) continue;
            map.set(i,1);
            let queue = [i];

            while (queue.length > 0) {
                let node = queue.shift();
                // check if child node is same even/odd, if same, false
                // else assign oposite one. 
                for (let child of graph[node]) {
                    if (map.get(child) == map.get(node)) {
                        return false;
                    } else if (!map.has(child)) {
                        let oposite = -1 * map.get(node);
                        map.set(child, oposite);
                        queue.push(child);
                    }
                }
            }
        }
        return true;
    }
}

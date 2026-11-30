class Solution {
    /**
     * @param {number} numCourses
     * @param {number[][]} prerequisites
     * @return {number[]}
     */
    findOrder(numCourses: number, prerequisites: number[][]): number[] {
        const graph = new Map<number, number[]>();
        for (const [course, pre] of prerequisites) {
            if (!graph.has(course)) {
                graph.set(course, []);
            }
            graph.get(course)!.push(pre);
        }

        const output: number[] = [];
        // if we visit again, there is a cycle
        const visited = new Set<number>();

        for (let c = 0; c < numCourses; c++) {
            if (!this.dfs(c, graph, visited, output)) {
                return [];
            }
        }

        return output;
    }

    dfs(
        course: number,
        graph: Map<number, number[]>,
        visited: Set<number>,
        output: number[],
    ): boolean {
        if (visited.has(course)) {
            return false;
        }
        if (graph.get(course)?.length == 0) {
            return true;
        }

        visited.add(course);
        for (const pre of graph.get(course) || []) {
            if (!this.dfs(pre, graph, visited, output)) {
                return false;
            }
        }
        visited.delete(course);
        // once reach the end and we visited a node
        // we don't have to visit it again
        graph.set(course,[]);
        output.push(course);
        return true;
    }
}

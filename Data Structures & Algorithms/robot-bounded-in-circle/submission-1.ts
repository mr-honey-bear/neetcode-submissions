class Solution {
    /**
     * @param {string} instructions
     * @return {boolean}
     */
    isRobotBounded(instructions: string): boolean {
        const directions = [
            [-1, 0], // up
            [0, 1], // right
            [1, 0], // down
            [0, -1], // left
        ];

        let start = [0, 0];

        let direction = 0;

        for (let instruction of instructions) {
            if (instruction === "R") {
                direction = (direction + 1) % 4;
            } else if (instruction === "L") {
                // will always be one less or if dir === -1 then dir = 3
                direction = (direction + 3) % 4;
            } else {
                let x = directions[direction][0];
                let y = directions[direction][1];
                start = [start[0] + x, start[1] + y];
            }
        }

        // robot returns into initial position
        // or robot doesn't face north
        return (start[0] === 0 && start[1] === 0) || direction != 0;
    }
}

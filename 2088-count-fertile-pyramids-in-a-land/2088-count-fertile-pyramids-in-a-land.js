/**
 * @param {number[][]} grid
 * @return {number}
 */
var countPyramids = function(grid) {
    const countForGrid = (mat) => {
        const m = mat.length;
        const n = mat[0].length;
        const dp = Array.from({ length: m }, () => new Array(n).fill(0));
        let total = 0;

        for (let r = m - 1; r >= 0; r--) {
            for (let c = 0; c < n; c++) {
                if (mat[r][c] === 0) continue;

                if (r + 1 < m && c - 1 >= 0 && c + 1 < n) {
                    const minBelow = Math.min(
                        dp[r + 1][c - 1],
                        dp[r + 1][c],
                        dp[r + 1][c + 1]
                    );
                    dp[r][c] = 1 + minBelow;
                } else {
                    dp[r][c] = 1;
                }

                if (dp[r][c] > 1) {
                    total += dp[r][c] - 1;
                }
            }
        }

        return total;
    };

    const pyramidalCount = countForGrid(grid);
    const reversedGrid = [...grid].reverse();
    const inverseCount = countForGrid(reversedGrid);

    return pyramidalCount + inverseCount;
};

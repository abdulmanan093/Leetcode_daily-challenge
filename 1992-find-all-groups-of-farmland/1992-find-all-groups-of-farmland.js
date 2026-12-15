/**
 * @param {number[][]} land
 * @return {number[][]}
 */
var findFarmland = function(land) {
    const m = land.length;
    const n = land[0].length;
    const result = [];

    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (land[r][c] === 1) {
                let r2 = r;
                let c2 = c;

                // Extend right to find the rightmost column of this rectangle
                while (c2 + 1 < n && land[r][c2 + 1] === 1) {
                    c2++;
                }

                // Extend down to find the bottommost row of this rectangle
                while (r2 + 1 < m && land[r2 + 1][c] === 1) {
                    r2++;
                }

                // Mark the entire rectangle as visited so it isn't processed again
                for (let i = r; i <= r2; i++) {
                    for (let j = c; j <= c2; j++) {
                        land[i][j] = 0;
                    }
                }

                result.push([r, c, r2, c2]);
            }
        }
    }

    return result;
};

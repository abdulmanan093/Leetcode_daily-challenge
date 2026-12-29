/**
 * @param {number} n
 * @param {number[][]} edges
 * @param {number[]} score
 * @return {number}
 */
var maxProfit = function(n, edges, score) {
    // prereq[v] stores a bitmask of all nodes u that must come before v
    const prereq = new Int32Array(n);
    for (const [u, v] of edges) {
        prereq[v] |= (1 << u);
    }

    const totalStates = 1 << n;
    // Use Float64Array to safely store profits up to ~2.5 * 10^7 without precision loss
    const dp = new Float64Array(totalStates).fill(-1);
    dp[0] = 0;

    // Precompute popcount (number of set bits) for each mask
    const popcount = new Uint8Array(totalStates);
    for (let mask = 1; mask < totalStates; mask++) {
        popcount[mask] = popcount[mask >> 1] + (mask & 1);
    }

    for (let mask = 0; mask < totalStates; mask++) {
        if (dp[mask] === -1) continue;

        const nextPos = popcount[mask] + 1;
        const currentProfit = dp[mask];

        for (let v = 0; v < n; v++) {
            // Check if node v is not yet visited and all its prerequisites are met
            if ((mask & (1 << v)) === 0 && (mask & prereq[v]) === prereq[v]) {
                const nextMask = mask | (1 << v);
                const newProfit = currentProfit + score[v] * nextPos;
                if (newProfit > dp[nextMask]) {
                    dp[nextMask] = newProfit;
                }
            }
        }
    }

    return dp[totalStates - 1];
};

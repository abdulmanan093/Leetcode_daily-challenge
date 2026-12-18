/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @param {number} k
 * @return {number}
 */
var minimumCost = function(nums, cost, k) {
    const n = nums.length;
    
    // Prefix sums for nums and cost (1-indexed for convenience)
    const prefNum = new Array(n + 1).fill(0);
    const prefCost = new Array(n + 1).fill(0);
    
    for (let i = 0; i < n; i++) {
        prefNum[i + 1] = prefNum[i] + nums[i];
        prefCost[i + 1] = prefCost[i] + cost[i];
    }
    
    // dp[r] = min cost to partition prefix nums[0..r-1]
    const dp = new Array(n + 1).fill(Infinity);
    dp[0] = 0;
    
    for (let r = 1; r <= n; r++) {
        for (let l = 0; l < r; l++) {
            // Sum of nums[0..r-1] * Sum of cost[l..r-1]
            const baseCost = prefNum[r] * (prefCost[r] - prefCost[l]);
            
            // Contribution of k for starting a new subarray at index l
            const kContribution = k * (prefCost[n] - prefCost[l]);
            
            dp[r] = Math.min(dp[r], dp[l] + baseCost + kContribution);
        }
    }
    
    return dp[n];
};

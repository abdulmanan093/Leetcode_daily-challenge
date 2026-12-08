/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumAverageDifference = function(nums) {
    const n = nums.length;
    let totalSum = 0;
    for (let i = 0; i < n; i++) {
        totalSum += nums[i];
    }
    
    let leftSum = 0;
    let minDiff = Infinity;
    let minIndex = 0;
    
    for (let i = 0; i < n; i++) {
        leftSum += nums[i];
        const leftAvg = Math.floor(leftSum / (i + 1));
        
        const rightSum = totalSum - leftSum;
        const rightCount = n - i - 1;
        const rightAvg = rightCount === 0 ? 0 : Math.floor(rightSum / rightCount);
        
        const diff = Math.abs(leftAvg - rightAvg);
        if (diff < minDiff) {
            minDiff = diff;
            minIndex = i;
        }
    }
    
    return minIndex;
};

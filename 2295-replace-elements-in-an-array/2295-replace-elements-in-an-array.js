/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    const indexMap = new Map();

    for (let i = 0; i < nums.length; i++) {
        indexMap.set(nums[i], i);
    }

    for (const [oldVal, newVal] of operations) {
        const idx = indexMap.get(oldVal);
        indexMap.delete(oldVal);
        nums[idx] = newVal;
        indexMap.set(newVal, idx);
    }

    return nums;
};

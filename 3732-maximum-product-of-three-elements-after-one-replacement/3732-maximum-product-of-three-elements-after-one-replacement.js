/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function(nums) {
    let max1 = 0;
    let max2 = 0;

    for (let num of nums) {
        const absVal = Math.abs(num);
        if (absVal > max1) {
            max2 = max1;
            max1 = absVal;
        } else if (absVal > max2) {
            max2 = absVal;
        }
    }

    return max1 * max2 * 100000;
};

/**
 * @param {number[]} nums
 * @return {number}
 */
var subArrayRanges = function(nums) {
    const n = nums.length;

    const sumSubarrayContribution = (isMax) => {
        const stack = [];
        let total = 0;

        for (let i = 0; i <= n; i++) {
            const curr = i < n ? nums[i] : (isMax ? Infinity : -Infinity);

            while (stack.length > 0) {
                const top = stack[stack.length - 1];
                const shouldPop = isMax ? nums[top] <= curr : nums[top] >= curr;
                if (!shouldPop) break;

                stack.pop();
                const left = stack.length > 0 ? stack[stack.length - 1] : -1;
                const right = i;
                total += nums[top] * (top - left) * (right - top);
            }

            stack.push(i);
        }

        return total;
    };

    return sumSubarrayContribution(true) - sumSubarrayContribution(false);
};

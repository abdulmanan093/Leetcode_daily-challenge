/**
 * @param {number[]} nums
 * @return {number}
 */
var longestArithmetic = function(nums) {
    const n = nums.length;
    if (n <= 2) return n;

    const left = new Array(n).fill(1);
    const right = new Array(n).fill(1);

    // Longest arithmetic subarray ending at i
    left[1] = 2;
    for (let i = 2; i < n; i++) {
        if (nums[i] - nums[i - 1] === nums[i - 1] - nums[i - 2]) {
            left[i] = left[i - 1] + 1;
        } else {
            left[i] = 2;
        }
    }

    // Longest arithmetic subarray starting at i
    right[n - 2] = 2;
    for (let i = n - 3; i >= 0; i--) {
        if (nums[i + 2] - nums[i + 1] === nums[i + 1] - nums[i]) {
            right[i] = right[i + 1] + 1;
        } else {
            right[i] = 2;
        }
    }

    let ans = Math.max(...left);

    for (let i = 0; i < n; i++) {
        // Extend a single side by replacing nums[i]
        if (i > 0) ans = Math.max(ans, left[i - 1] + 1);
        if (i + 1 < n) ans = Math.max(ans, right[i + 1] + 1);

        // Bridge across nums[i] using a common difference d
        if (i > 0 && i + 1 < n) {
            const diff = nums[i + 1] - nums[i - 1];
            if (diff % 2 === 0) {
                const d = diff / 2;
                let leftLen = 1;
                if (i >= 2 && nums[i - 1] - nums[i - 2] === d) {
                    leftLen = left[i - 1];
                }

                let rightLen = 1;
                if (i + 2 < n && nums[i + 2] - nums[i + 1] === d) {
                    rightLen = right[i + 1];
                }

                ans = Math.max(ans, leftLen + 1 + rightLen);
            }
        }
    }

    return ans;
};

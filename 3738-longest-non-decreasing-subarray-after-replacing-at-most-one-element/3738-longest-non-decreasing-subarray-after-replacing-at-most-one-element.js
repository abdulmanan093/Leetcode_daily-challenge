/**
 * @param {number[]} nums
 * @return {number}
 */
var longestSubarray = function(nums) {
    const n = nums.length;
    if (n <= 2) return n;

    // pre[i]: length of longest non-decreasing subarray ending at i (no replacement)
    const pre = new Array(n).fill(1);
    for (let i = 1; i < n; i++) {
        if (nums[i] >= nums[i - 1]) {
            pre[i] = pre[i - 1] + 1;
        }
    }

    // suf[i]: length of longest non-decreasing subarray starting at i (no replacement)
    const suf = new Array(n).fill(1);
    for (let i = n - 2; i >= 0; i--) {
        if (nums[i] <= nums[i + 1]) {
            suf[i] = suf[i + 1] + 1;
        }
    }

    let ans = Math.max(...pre);

    for (let i = 0; i < n; i++) {
        const left = i > 0 ? pre[i - 1] : 0;
        const right = i + 1 < n ? suf[i + 1] : 0;

        if (i > 0 && i + 1 < n && nums[i - 1] <= nums[i + 1]) {
            // Replacing nums[i] bridges the left and right runs
            ans = Math.max(ans, left + right + 1);
        } else {
            // Extend whichever side is longer by replacing nums[i]
            ans = Math.max(ans, Math.max(left, right) + 1);
        }
    }

    return ans;
};

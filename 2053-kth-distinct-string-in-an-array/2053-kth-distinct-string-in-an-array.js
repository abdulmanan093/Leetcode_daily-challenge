/**
 * @param {string[]} arr
 * @param {number} k
 * @return {string}
 */
var kthDistinct = function(arr, k) {
    const counts = new Map();
    
    // First pass: count occurrences of each string
    for (const str of arr) {
        counts.set(str, (counts.get(str) || 0) + 1);
    }
    
    // Second pass: find the kth string with a count of 1
    for (const str of arr) {
        if (counts.get(str) === 1) {
            k--;
            if (k === 0) {
                return str;
            }
        }
    }
    
    return "";
};

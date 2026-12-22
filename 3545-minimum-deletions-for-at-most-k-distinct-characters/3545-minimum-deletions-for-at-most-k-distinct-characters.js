/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var minDeletion = function(s, k) {
    const freq = new Map();
    for (const ch of s) {
        freq.set(ch, (freq.get(ch) || 0) + 1);
    }

    if (freq.size <= k) {
        return 0;
    }

    const counts = Array.from(freq.values()).sort((a, b) => a - b);
    const toRemove = freq.size - k;
    let deletions = 0;

    for (let i = 0; i < toRemove; i++) {
        deletions += counts[i];
    }

    return deletions;
};

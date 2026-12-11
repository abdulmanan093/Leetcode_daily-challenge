/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function(s, t) {
    const m = s.length;
    const n = t.length;

    // Early exit: s cannot be longer than t
    if (m > n) return false;

    const pref = new Int32Array(m).fill(n);
    const suff = new Int32Array(m).fill(-1);

    // 1. Greedy prefix matching (left to right)
    let j = 0;
    for (let i = 0; i < m; i++) {
        while (j < n && t[j] !== s[i]) {
            j++;
        }
        if (j < n) {
            pref[i] = j;
            j++;
        } else {
            break;
        }
    }

    // Already a subsequence without any changes
    if (pref[m - 1] < n) return true;

    // 2. Greedy suffix matching (right to left)
    j = n - 1;
    for (let i = m - 1; i >= 0; i--) {
        while (j >= 0 && t[j] !== s[i]) {
            j--;
        }
        if (j >= 0) {
            suff[i] = j;
            j--;
        } else {
            break;
        }
    }

    // 3. Test replacing each index i in s
    for (let i = 0; i < m; i++) {
        const leftBound = i === 0 ? -1 : pref[i - 1];
        const rightBound = i === m - 1 ? n : suff[i + 1];

        // Check if there is at least one character in t between leftBound and rightBound
        if (leftBound + 1 < rightBound) {
            return true;
        }
    }

    return false;
};

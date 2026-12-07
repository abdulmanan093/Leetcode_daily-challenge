/**
 * @param {string} hamsters
 * @return {number}
 */
var minimumBuckets = function(hamsters) {
    const n = hamsters.length;
    let buckets = 0;
    let i = 0;

    while (i < n) {
        if (hamsters[i] === 'H') {
            if (i + 1 < n && hamsters[i + 1] === '.') {
                // Place bucket at i + 1; it can also feed a hamster at i + 2.
                buckets++;
                i += 3;
                continue;
            }
            if (i - 1 >= 0 && hamsters[i - 1] === '.') {
                // Fallback to left side.
                buckets++;
            } else {
                // No adjacent empty spot on either side.
                return -1;
            }
        }
        i++;
    }

    return buckets;
};

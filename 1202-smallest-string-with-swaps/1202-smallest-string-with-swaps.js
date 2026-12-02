/**
 * @param {string} s
 * @param {number[][]} pairs
 * @return {string}
 */
var smallestStringWithSwaps = function(s, pairs) {
    const n = s.length;
    const parent = Array.from({ length: n }, (_, i) => i);
    const rank = new Array(n).fill(1);

    // Find with path compression
    const find = (i) => {
        if (parent[i] !== i) {
            parent[i] = find(parent[i]);
        }
        return parent[i];
    };

    // Union by rank
    const union = (i, j) => {
        const rootI = find(i);
        const rootJ = find(j);
        if (rootI !== rootJ) {
            if (rank[rootI] > rank[rootJ]) {
                parent[rootJ] = rootI;
            } else if (rank[rootI] < rank[rootJ]) {
                parent[rootI] = rootJ;
            } else {
                parent[rootJ] = rootI;
                rank[rootI]++;
            }
        }
    };

    // 1. Group connected indices
    for (const [u, v] of pairs) {
        union(u, v);
    }

    // 2. Collect indices and characters for each connected component
    const components = new Map();
    for (let i = 0; i < n; i++) {
        const root = find(i);
        if (!components.has(root)) {
            components.set(root, { indices: [], chars: [] });
        }
        const comp = components.get(root);
        comp.indices.push(i);
        comp.chars.push(s[i]);
    }

    // 3. Sort characters within each component and reconstruct the string
    const result = new Array(n);
    for (const { indices, chars } of components.values()) {
        // Note: indices are already in ascending order because we iterated i from 0 to n - 1
        chars.sort();
        for (let i = 0; i < indices.length; i++) {
            result[indices[i]] = chars[i];
        }
    }

    return result.join('');
};


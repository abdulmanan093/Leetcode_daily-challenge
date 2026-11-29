/**
 * @param {number} n
 * @param {number[][]} restrictions
 * @param {number[][]} requests
 * @return {boolean[]}
 */
var friendRequests = function(n, restrictions, requests) {
    // Initialize Disjoint Set Union (DSU)
    const parent = Array.from({ length: n }, (_, i) => i);
    const rank = new Array(n).fill(0);

    // Find with path compression
    const find = (i) => {
        if (parent[i] !== i) {
            parent[i] = find(parent[i]);
        }
        return parent[i];
    };

    // Union by rank
    const union = (root1, root2) => {
        if (rank[root1] < rank[root2]) {
            parent[root1] = root2;
        } else if (rank[root1] > rank[root2]) {
            parent[root2] = root1;
        } else {
            parent[root2] = root1;
            rank[root1]++;
        }
    };

    const result = [];

    for (const [u, v] of requests) {
        const rootU = find(u);
        const rootV = find(v);

        // Already in the same friend group
        if (rootU === rootV) {
            result.push(true);
            continue;
        }

        let canBeFriends = true;

        // Check if merging rootU and rootV violates any restriction
        for (const [x, y] of restrictions) {
            const rootX = find(x);
            const rootY = find(y);

            if ((rootX === rootU && rootY === rootV) || 
                (rootX === rootV && rootY === rootU)) {
                canBeFriends = false;
                break;
            }
        }

        if (canBeFriends) {
            union(rootU, rootV);
            result.push(true);
        } else {
            result.push(false);
        }
    }

    return result;
};

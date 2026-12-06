/**
 * @param {number[][]} pairs
 * @return {number[][]}
 */
var validArrangement = function(pairs) {
    const adj = new Map();
    const outDegree = new Map();
    const inDegree = new Map();

    // Build adjacency list and track degrees
    for (const [u, v] of pairs) {
        if (!adj.has(u)) adj.set(u, []);
        adj.get(u).push(v);
        outDegree.set(u, (outDegree.get(u) || 0) + 1);
        inDegree.set(v, (inDegree.get(v) || 0) + 1);
    }

    // Find start node: outDegree - inDegree === 1 (Eulerian path)
    // Fallback to any node if it's an Eulerian circuit
    let start = pairs[0][0];
    for (const [u, deg] of outDegree.entries()) {
        if (deg - (inDegree.get(u) || 0) === 1) {
            start = u;
            break;
        }
    }

    // Iterative Hierholzer's algorithm (avoids recursion limit for n = 1e5)
    const stack = [start];
    const path = [];

    while (stack.length > 0) {
        const curr = stack[stack.length - 1];
        const neighbors = adj.get(curr);

        if (neighbors && neighbors.length > 0) {
            stack.push(neighbors.pop());
        } else {
            path.push(stack.pop());
        }
    }

    // Convert reversed vertex path into ordered pairs
    path.reverse();
    const result = [];
    for (let i = 0; i < path.length - 1; i++) {
        result.push([path[i], path[i + 1]]);
    }

    return result;
};

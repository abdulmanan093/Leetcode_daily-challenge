/**
 * @param {number} n
 * @param {number} m
 * @param {number[]} group
 * @param {number[][]} beforeItems
 * @return {number[]}
 */
var sortItems = function(n, m, group, beforeItems) {
    // 1. Assign unique group IDs to items with group -1
    let groupId = m;
    for (let i = 0; i < n; i++) {
        if (group[i] === -1) {
            group[i] = groupId++;
        }
    }

    // 2. Initialize adjacency lists and in-degree arrays for both items and groups
    const itemGraph = Array.from({ length: n }, () => []);
    const itemIndegree = new Array(n).fill(0);

    const groupGraph = Array.from({ length: groupId }, () => []);
    const groupIndegree = new Array(groupId).fill(0);

    // 3. Build the graphs
    for (let curr = 0; curr < n; curr++) {
        for (const prev of beforeItems[curr]) {
            // Item dependency: prev -> curr
            itemGraph[prev].push(curr);
            itemIndegree[curr]++;

            // Group dependency: group[prev] -> group[curr] (only if in different groups)
            if (group[prev] !== group[curr]) {
                groupGraph[group[prev]].push(group[curr]);
                groupIndegree[group[curr]]++;
            }
        }
    }

    // Helper function for Kahn's Algorithm (Topological Sort)
    const topologicalSort = (graph, indegree) => {
        const visited = [];
        const queue = [];

        for (let i = 0; i < indegree.length; i++) {
            if (indegree[i] === 0) {
                queue.push(i);
            }
        }

        let head = 0;
        while (head < queue.length) {
            const curr = queue[head++];
            visited.push(curr);

            for (const next of graph[curr]) {
                indegree[next]--;
                if (indegree[next] === 0) {
                    queue.push(next);
                }
            }
        }

        return visited.length === graph.length ? visited : [];
    };

    // 4. Perform topological sort on items and groups
    const sortedItems = topologicalSort(itemGraph, itemIndegree);
    const sortedGroups = topologicalSort(groupGraph, groupIndegree);

    // If either has a cycle, no valid ordering exists
    if (sortedItems.length === 0 || sortedGroups.length === 0) {
        return [];
    }

    // 5. Bucket sorted items by their group ID
    const orderedGroups = Array.from({ length: groupId }, () => []);
    for (const item of sortedItems) {
        orderedGroups[group[item]].push(item);
    }

    // 6. Flatten buckets according to the sorted group order
    const result = [];
    for (const grp of sortedGroups) {
        result.push(...orderedGroups[grp]);
    }

    return result;
};

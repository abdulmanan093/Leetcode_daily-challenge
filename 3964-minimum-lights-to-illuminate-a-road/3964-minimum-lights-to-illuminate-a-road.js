/**
 * @param {number[]} lights
 * @return {number}
 */
var minLights = function(lights) {
    const n = lights.length;
    const diff = new Int32Array(n + 1);

    // 1. Record illumination intervals from existing bulbs
    for (let i = 0; i < n; i++) {
        const v = lights[i];
        if (v > 0) {
            const left = Math.max(0, i - v);
            const right = Math.min(n - 1, i + v);
            diff[left] += 1;
            diff[right + 1] -= 1;
        }
    }

    // 2. Compute prefix sum to see which positions are already lit
    const isLit = new Uint8Array(n);
    let activeBulbs = 0;
    for (let i = 0; i < n; i++) {
        activeBulbs += diff[i];
        if (activeBulbs > 0) {
            isLit[i] = 1;
        }
    }

    // 3. Greedily place new bulbs (radius 1 -> covers 3 contiguous spots)
    let addedBulbs = 0;
    let i = 0;
    while (i < n) {
        if (isLit[i] === 1) {
            i++;
        } else {
            // Place bulb at i + 1 to cover i, i + 1, and i + 2
            addedBulbs++;
            i += 3;
        }
    }

    return addedBulbs;
};

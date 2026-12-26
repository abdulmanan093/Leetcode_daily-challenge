/**
 * @param {number[]} bulbs
 * @return {number[]}
 */
var toggleLightBulbs = function(bulbs) {
    // Bulbs are numbered 1 to 100, initially all false (off)
    const isOn = new Array(101).fill(false);
    
    // Toggle the state for each bulb in the input array
    for (const bulb of bulbs) {
        isOn[bulb] = !isOn[bulb];
    }
    
    // Collect all bulbs that are still on in ascending order
    const result = [];
    for (let i = 1; i <= 100; i++) {
        if (isOn[i]) {
            result.push(i);
        }
    }
    
    return result;
};

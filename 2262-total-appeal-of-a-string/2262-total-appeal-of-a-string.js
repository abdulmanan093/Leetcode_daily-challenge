/**
 * @param {string} s
 * @return {number}
 */
var appealSum = function(s) {
    const n = s.length;
    const lastPos = new Array(26).fill(-1);
    let totalAppeal = 0;

    for (let i = 0; i < n; i++) {
        const charIdx = s.charCodeAt(i) - 97;
        const leftChoices = i - lastPos[charIdx];
        const rightChoices = n - i;
        
        totalAppeal += leftChoices * rightChoices;
        lastPos[charIdx] = i;
    }

    return totalAppeal;
};

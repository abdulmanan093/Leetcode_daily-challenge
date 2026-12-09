/**
 * @param {string} s
 * @param {string} sub
 * @param {character[][]} mappings
 * @return {boolean}
 */
var matchReplacement = function(s, sub, mappings) {
    // Store valid transformations in a Map of Sets for O(1) lookup
    const map = new Map();
    for (const [oldChar, newChar] of mappings) {
        if (!map.has(oldChar)) {
            map.set(oldChar, new Set());
        }
        map.get(oldChar).add(newChar);
    }

    const n = s.length;
    const m = sub.length;

    // Slide window of length m across s
    for (let i = 0; i <= n - m; i++) {
        let isMatch = true;
        
        for (let j = 0; j < m; j++) {
            const sChar = s[i + j];
            const subChar = sub[j];
            
            // Check if characters match directly or via a single allowed mapping
            if (sChar !== subChar && (!map.has(subChar) || !map.get(subChar).has(sChar))) {
                isMatch = false;
                break;
            }
        }
        
        if (isMatch) return true;
    }

    return false;
};

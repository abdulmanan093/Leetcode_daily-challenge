/**
 * @param {string} s
 * @param {string[]} words
 * @return {boolean}
 */
var isPrefixString = function(s, words) {
    let current = "";
    
    for (const word of words) {
        current += word;
        
        if (current === s) {
            return true;
        }
        
        // Early exit if the built string is already longer than s
        if (current.length > s.length) {
            return false;
        }
    }
    
    return false;
};

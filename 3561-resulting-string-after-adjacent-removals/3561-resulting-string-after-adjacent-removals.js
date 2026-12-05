/**
 * @param {string} s
 * @return {string}
 */
var resultingString = function(s) {
    const stack = [];
    
    for (let i = 0; i < s.length; i++) {
        const currCode = s.charCodeAt(i);
        
        if (stack.length > 0) {
            const topCode = stack[stack.length - 1].charCodeAt(0);
            const diff = Math.abs(currCode - topCode);
            
            // Check if adjacent in circular alphabet ('a'-'b' has diff 1, 'a'-'z' has diff 25)
            if (diff === 1 || diff === 25) {
                stack.pop();
                continue;
            }
        }
        
        stack.push(s[i]);
    }
    
    return stack.join('');
};

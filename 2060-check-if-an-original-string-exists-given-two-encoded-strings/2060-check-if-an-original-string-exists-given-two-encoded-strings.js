/**
 * @param {string} s1
 * @param {string} s2
 * @return {boolean}
 */
var possiblyEquals = function(s1, s2) {
    const n1 = s1.length;
    const n2 = s2.length;
    const memo = new Set();
    
    const isDigit = (ch) => ch >= '1' && ch <= '9';

    const dfs = (i, j, diff) => {
        // Base case: both strings fully traversed
        if (i === n1 && j === n2) {
            return diff === 0;
        }
        
        // Memoization check (only need to store visited false states)
        const state = `${i},${j},${diff}`;
        if (memo.has(state)) return false;
        
        // Case 1: s1[i] is a digit -> expand possible numeric values (1 to 3 digits)
        if (i < n1 && isDigit(s1[i])) {
            let num = 0;
            for (let k = i; k < n1 && isDigit(s1[k]); k++) {
                num = num * 10 + Number(s1[k]);
                if (dfs(k + 1, j, diff + num)) return true;
            }
            memo.add(state);
            return false;
        }
        
        // Case 2: s2[j] is a digit -> expand possible numeric values (1 to 3 digits)
        if (j < n2 && isDigit(s2[j])) {
            let num = 0;
            for (let k = j; k < n2 && isDigit(s2[k]); k++) {
                num = num * 10 + Number(s2[k]);
                if (dfs(i, k + 1, diff - num)) return true;
            }
            memo.add(state);
            return false;
        }
        
        // Case 3: s1 has surplus wildcards; consume 1 with a letter from s2
        if (diff > 0 && j < n2) {
            if (dfs(i, j + 1, diff - 1)) return true;
        } 
        // Case 4: s2 has surplus wildcards; consume 1 with a letter from s1
        else if (diff < 0 && i < n1) {
            if (dfs(i + 1, j, diff + 1)) return true;
        } 
        // Case 5: Both are aligned (diff === 0) and pointing at letters
        else if (diff === 0 && i < n1 && j < n2 && s1[i] === s2[j]) {
            if (dfs(i + 1, j + 1, 0)) return true;
        }
        
        memo.add(state);
        return false;
    };

    return dfs(0, 0, 0);
};

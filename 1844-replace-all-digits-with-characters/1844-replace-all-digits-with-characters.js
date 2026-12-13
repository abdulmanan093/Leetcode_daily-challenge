/**
 * @param {string} s
 * @return {string}
 */
var replaceDigits = function(s) {
    const chars = s.split('');

    for (let i = 1; i < chars.length; i += 2) {
        const baseCharCode = chars[i - 1].charCodeAt(0);
        const shiftAmount = Number(chars[i]);
        chars[i] = String.fromCharCode(baseCharCode + shiftAmount);
    }

    return chars.join('');
};

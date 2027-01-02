/**
 * @param {string} s
 * @return {number}
 */
var secondHighest = function(s) {
    let largest = -1;
    let secondLargest = -1;

    for (let i = 0; i < s.length; i++) {
        const ch = s.charCodeAt(i);
        if (ch >= 48 && ch <= 57) { // '0' - '9'
            const digit = ch - 48;
            if (digit > largest) {
                secondLargest = largest;
                largest = digit;
            } else if (digit < largest && digit > secondLargest) {
                secondLargest = digit;
            }
        }
    }

    return secondLargest;
};

/**
 * @param {number} n
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
var nthUglyNumber = function(n, a, b, c) {
    // Convert inputs to BigInt to prevent overflow during LCM calculations
    const bigN = BigInt(n);
    const bigA = BigInt(a);
    const bigB = BigInt(b);
    const bigC = BigInt(c);

    // Greatest Common Divisor
    const gcd = (x, y) => {
        while (y > 0n) {
            let temp = y;
            y = x % y;
            x = temp;
        }
        return x;
    };

    // Least Common Multiple
    const lcm = (x, y) => (x * y) / gcd(x, y);

    // Precalculate pairwise and triple LCMs
    const ab = lcm(bigA, bigB);
    const ac = lcm(bigA, bigC);
    const bc = lcm(bigB, bigC);
    const abc = lcm(ab, bigC);

    // Count ugly numbers <= mid using Inclusion-Exclusion
    const countUgly = (mid) => {
        return (mid / bigA) + (mid / bigB) + (mid / bigC)
             - (mid / ab) - (mid / ac) - (mid / bc)
             + (mid / abc);
    };

    // Binary search in range [1, 2 * 10^9]
    let left = 1n;
    let right = 2000000000n;

    while (left < right) {
        let mid = left + (right - left) / 2n;
        if (countUgly(mid) < bigN) {
            left = mid + 1n;
        } else {
            right = mid;
        }
    }

    return Number(left);
};

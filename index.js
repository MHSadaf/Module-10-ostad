// 1) Calculate Difference
function calculateDifference(a, b) {
    return a - b;
}

// 2) Is Odd
function isOdd(num) {
    return num % 2 !== 0;
}

// 3) Find Minimum
function findMin(arr) {
    return Math.min(...arr);
}

// 4) Filter Even Numbers
function filterEvenNumbers(arr) {
    return arr.filter(num => num % 2 === 0);
}

// 5) Sort Array Descending
function sortArrayDescending(arr) {
    return [...arr].sort((a, b) => b - a);
}

// 6) Lowercase First Letter
function lowercaseFirstLetter(str) {
    if (!str) return str;
    return str.charAt(0).toLowerCase() + str.slice(1);
}

// 7) Find Average
function findAverage(arr) {
    if (arr.length === 0) return 0;
    const sum = arr.reduce((acc, curr) => acc + curr, 0);
    return sum / arr.length;
}

// 8) Is Leap Year
function isLeapYear(year) {
    return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

// --- Function Calls to show Output ---

console.log("1) Difference (10, 3):", calculateDifference(10, 3));
console.log("2) Is 7 Odd?:", isOdd(7));
console.log("3) Min of [5, 2, 8, 1]:", findMin([5, 2, 8, 1]));
console.log("4) Even numbers in [1, 2, 3, 4, 5, 6]:", filterEvenNumbers([1, 2, 3, 4, 5, 6]));
console.log("5) Sorted Descending [10, 50, 20, 40]:", sortArrayDescending([10, 50, 20, 40]));
console.log("6) Lowercase First ('Hello'):", lowercaseFirstLetter("Hello"));
console.log("7) Average of [10, 20, 30]:", findAverage([10, 20, 30]));
console.log("8) Is 2024 a Leap Year?:", isLeapYear(2024));
// Visola Inagamova

const readlineSync = require('readline-sync');

let n = parseInt(readlineSync.question("Enter a number (<=1000): "));

let primes = [];

// check if prime is working 
function isPrime(num) {
    if (num < 2) return false;

    for (let i = 2; i < num; i++) {
        if (num % i === 0) return false;
    }
    return true;
}

// find primes 
for (let i = 2; i <= n; i++) {
    if (isPrime(i)) {
        primes.push(i);
    }
}

console.log("Primes up to " + n + ": [" + primes.join(", ") + "]");

// find any gaps 
let maxGap = 0;
let gapStart = 0;
let gapEnd = 0;
let totalGap = 0;

for (let i = 0; i < primes.length - 1; i++) {
    let gap = primes[i + 1] - primes[i];

    totalGap += gap;

    if (gap > maxGap) {
        maxGap = gap;
        gapStart = primes[i];
        gapEnd = primes[i + 1];
    }
}

// to find the average 
let avgGap = totalGap / (primes.length - 1);

// check the final output 
console.log("Largest gap is " + maxGap + ", between " + gapStart + " and " + gapEnd);
console.log("Average gap is " + avgGap.toFixed(2));
// Visola Inagamova

const readlineSync = require('readline-sync');

let n = parseInt(readlineSync.question("Enter number of Fibonacci numbers: "));

let fib = [0, 1];

// sequence
for (let i = 2; i < n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
}

console.log("Full sequence: [" + fib.join(", ") + "]");

// filter odd numbers
let odd = [];

for (let i = 0; i < fib.length; i++) {
    if (fib[i] % 2 !== 0) {
        odd.push(fib[i]);
    }
}

console.log("Odd Fibonacci numbers: [" + odd.join(", ") + "]");
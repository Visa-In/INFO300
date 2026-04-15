// Visola Inagamova 

const readlineSync = require('readline-sync');

// Fixed this part needed to convert input to number using parseInt 
//turns text into number
let start = parseInt(readlineSync.question("Enter start number: "));
let end = parseInt(readlineSync.question("Enter end number: "));

let count = 0;

for (let i = start; i <= end; i++) {

    // Fixed, used modulus (%) to check even numbers, not a division 
    if (i % 2 === 0) {

        // Fixed the increment operator
        count += 1;
    }
}

console.log("Even numbers between " + start + " and " + end + ": " + count);
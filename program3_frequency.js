// Visola Inagamova 

const readlineSync = require('readline-sync');

let input = readlineSync.question("Enter a string: ").toLowerCase();

let freq = {};
let firstRepeat = ""; // case sensitive 

// count letters
for (let i = 0; i < input.length; i++) {
    let char = input[i];

    if (char >= 'a' && char <= 'z') {
        if (!freq[char]) {
            freq[char] = 1;
        } else {
            freq[char]++;

            // first repeated letter
            if (firstRepeat === "") {
                firstRepeat = char;
            }
        }
    }
}

// print frequencies
console.log("Letter frequencies:");
for (let key in freq) {
    console.log(key + ": " + freq[key]);
}

// print the final answer 
console.log("First repeated letter: " + firstRepeat);
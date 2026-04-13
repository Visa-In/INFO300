const readline = require('readline-sync');

// get current average
let current = Number(readline.question("Enter your current average: "));

// validate current average
while (current < 0 || current > 100 || isNaN(current)) {
  console.log("Average must be between 0 and 100");
  current = Number(readline.question("Enter your current average: "));
}

// ask how many scores
let count = Number(readline.question("How many final exam scores do you want to test? "));

while (count <= 0 || isNaN(count)) {
  console.log("Enter a valid number");
  count = Number(readline.question("How many final exam scores do you want to test? "));
}

// loop through scores
for (let i = 0; i < count; i++) {
  console.log("\nTest Score #" + (i + 1));

  let finalExam = Number(readline.question("Enter final exam score: "));

  // validate score
  while (finalExam < 0 || finalExam > 100 || isNaN(finalExam)) {
    console.log("Score must be between 0 and 100");
    finalExam = Number(readline.question("Enter final exam score: "));
  }

  // calculate final grade
  let finalAverage = (current * 0.75) + (finalExam * 0.25);

  // letter grade
  let letter = "";
  if (finalAverage >= 90) {
    letter = "A";
  } else if (finalAverage >= 80) {
    letter = "B";
  } else if (finalAverage >= 70) {
    letter = "C";
  } else if (finalAverage >= 60) {
    letter = "D";
  } else {
    letter = "F";
  }

  // improvement check
  let result = "";
  if (finalAverage > current) {
    result = "Improved";
  } else if (finalAverage < current) {
    result = "Declined";
  } else {
    result = "Stayed the same";
  }

  // print result
  console.log("Final Exam Score:", finalExam);
  console.log("Final Course Average:", finalAverage.toFixed(2));
  console.log("Letter Grade:", letter);
  console.log("Result:", result);
}
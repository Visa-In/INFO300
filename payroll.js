const readline = require('readline-sync');

let employees = []; 

for(let i = 0; i < 3; i++){
	console.log("\nEmployee #" + (i + 1)); 

	let name = readline.question("Name: ");
  	let wage = Number(readline.question("Wage: "));
  	let hours = Number(readline.question("Hours: ")); 

  	while(wage <= 0) {
  		console.log("Wage should be positive: "); 
  		wage = Number(readline.question("Wage: ")); 
  	}

  	while(hours < 0 || hours > 80) {
  		console.log("Hours must be between 0 and 80"); 
  		hours = Number(readline.question("Hours: ")); 
  	}

  	let regularPay = 0; 
  	let overtimePay = 0; 

  	if (hours <= 40) {
  		regularPay = hours * wage; 
  	} else { 
  		regularPay = 40 * wage; 
  		overtimePay = (hours - 40) * wage * 1.5; 
  	}

  	let totalPay = regularPay + overtimePay; 

  	employees.push({
    name: name,
    hours: hours,
    regularPay: regularPay,
    overtimePay: overtimePay,
    totalPay: totalPay
  		});

  	// find highest paid 
  	let highest = employees[0]; 

  	for (let i = 1; i < employees.length; i++) {
  		if (employees[i].totalPay > highest.totalPay) {
  			highest = employees[i]; 
  		}
  	}

  	// print report 
  	console.log("\n--- Payroll Report ---"); 

  	for (let i = 0; i < employees.length; i++) {
  		console.log("\nName: " + employees[i].name); 
  		console.log("Hours: " + employees[i].hours); 
  		console.log("Regular Pay: $" + employees[i].regularPay.toFixed(2)); 
  		console.log("Overtime Pay: $" + employees[i].overtimePay.toFixed(2));
        console.log("Total Pay: $" + employees[i].totalPay.toFixed(2));

  	}

  	console.log("\nHighest Paid: " + highest.name + " ($" + highest.totalPay.toFixed(2) + ")");
} 

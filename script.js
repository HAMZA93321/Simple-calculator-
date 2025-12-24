 let firstNumber = prompt("Enter first number:");
 let operation = prompt("Enter operation (+, -, *, /):");
 let secondNumber = prompt("Enter second number:");
    firstNumber = Number(firstNumber);
    secondNumber = Number(secondNumber);
    if (operation === "+") {
        document.getElementById("output").innerText = `The sum is: ${firstNumber + secondNumber}`;
    } else if (operation === "-") {
        document.getElementById("output").innerText = `The difference is: ${firstNumber - secondNumber}`;
    } else if (operation === "*") {
        document.getElementById("output").innerText = `The product is: ${firstNumber * secondNumber}`;
    } else if (operation === "/") {
        document.getElementById("output").innerText = `The quotient is: ${firstNumber / secondNumber}`;
    } else {
        document.getElementById("output").innerText = "Invalid operation!";
    }
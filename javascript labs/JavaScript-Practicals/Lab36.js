function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
    if (b == 0) return "Cannot divide by zero";
    return a / b;
}

console.log("Addition:", add(12, 4));
console.log("Subtraction:", subtract(12, 4));
console.log("Multiplication:", multiply(12, 4));
console.log("Division:", divide(12, 4));

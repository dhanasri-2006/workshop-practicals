const numbers = [45, 12, 89, 34, 67, 23];

const ascending = [...numbers].sort((a, b) => a - b);
const descending = [...numbers].sort((a, b) => b - a);

console.log("Ascending order:", ascending);
console.log("Descending order:", descending);
console.log("Position of 34 (1-based):", numbers.indexOf(34) + 1);
console.log("Includes 67:", numbers.includes(67));
console.log("Total elements:", numbers.length);

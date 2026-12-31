const numbers = [12, 45, 7, 89, 23, 56, 34, 10, 67, 91];
let sum = 0;
let largest = numbers[0];

for (let i = 0; i < numbers.length; i++) {
    console.log("Number:", numbers[i]);
    sum += numbers[i];
    if (numbers[i] > largest) largest = numbers[i];
}

const average = sum / numbers.length;
console.log("Sum:", sum);
console.log("Average:", average);
console.log("Largest number:", largest);

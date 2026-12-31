const numbers = [34, 12, 89, 5, 67, 23, 91, 18];
let smallest = numbers[0];
let largest = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] < smallest) smallest = numbers[i];
    if (numbers[i] > largest) largest = numbers[i];
}

console.log("Smallest number:", smallest);
console.log("Largest number:", largest);

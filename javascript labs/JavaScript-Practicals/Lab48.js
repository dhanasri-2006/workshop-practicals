function calculateTotal(numbers) {
    let total = 0;
    for (let i = 0; i < numbers.length; i++) {
        total += numbers[i];
    }
    return total;
}

console.log("Total of first array:", calculateTotal([10, 20, 30]));
console.log("Total of second array:", calculateTotal([5, 15, 25, 35]));

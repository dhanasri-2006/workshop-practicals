let number = 126;

if (number > 0) {
    console.log("The number is positive");
} else if (number < 0) {
    console.log("The number is negative");
} else {
    console.log("The number is zero");
}

if (number % 2 == 0) {
    console.log("The number is even");
} else {
    console.log("The number is odd");
}

console.log(number > 100 ? "Greater than 100" : "Not greater than 100");

const add = (a, b) => a + b;

const checkEvenOdd = number => {
    if (number % 2 == 0) return "Even";
    return "Odd";
};

const greet = name => "Hello, " + name + "!";

console.log("Sum:", add(10, 15));
console.log("Is 8:", checkEvenOdd(8));
console.log("Is 7:", checkEvenOdd(7));
console.log(greet("Aarav"));

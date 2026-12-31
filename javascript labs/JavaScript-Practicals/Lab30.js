const secretNumber = 42;
const guessedNumber = 35;

if (guessedNumber === secretNumber) {
    console.log("Correct guess!");
} else if (guessedNumber > secretNumber) {
    console.log("Your guess is greater than the secret number");
} else {
    console.log("Your guess is less than the secret number");
}

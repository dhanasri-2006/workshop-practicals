let first = 45;
let second = 72;
let third = 63;

if (first == second && second == third) {
    console.log("All three numbers are equal");
} else if (first >= second && first >= third) {
    console.log("Largest number:", first);
} else if (second >= first && second >= third) {
    console.log("Largest number:", second);
} else {
    console.log("Largest number:", third);
}

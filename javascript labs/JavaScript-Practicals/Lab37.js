function checkEligibility(age) {
    if (age >= 18) return "Eligible";
    else return "Not Eligible";
}

console.log("Age 16:", checkEligibility(16));
console.log("Age 18:", checkEligibility(18));
console.log("Age 21:", checkEligibility(21));

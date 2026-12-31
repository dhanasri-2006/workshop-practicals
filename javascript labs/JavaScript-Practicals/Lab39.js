const globalMessage = "I am a global variable";

function showScope() {
    let localMessage = "I am a local variable";
    console.log("Inside function - global:", globalMessage);
    console.log("Inside function - local:", localMessage);
}

showScope();
console.log("Outside function - global:", globalMessage);
console.log("Outside function - local variable type:", typeof localMessage);

let score = 10;
score = 20;
console.log("Reassigned let variable:", score);

const college = "ABC College";
console.log("Const variable:", college);

try {
    college = "XYZ College";
} catch (error) {
    console.log("A const variable cannot be reassigned.");
}

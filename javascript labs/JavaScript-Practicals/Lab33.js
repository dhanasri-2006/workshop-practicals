let favouriteThings = ["Python", "JavaScript", "C++", "Java", "SQL"];

console.log("Original array:", favouriteThings);
console.log("First element:", favouriteThings[0]);
console.log("Last element:", favouriteThings[favouriteThings.length - 1]);
console.log("Total elements:", favouriteThings.length);

favouriteThings[1] = "HTML";
favouriteThings.push("CSS");
console.log("Updated array:", favouriteThings);

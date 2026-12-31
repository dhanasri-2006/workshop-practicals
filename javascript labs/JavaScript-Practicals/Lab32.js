let sentence = "   JavaScript makes webpages interactive.   ";

console.log("Original sentence:", sentence);
console.log("Contains 'webpages':", sentence.includes("webpages"));
console.log("After replacement:", sentence.replace("interactive", "dynamic"));

let trimmedSentence = sentence.trim();
console.log("After removing extra spaces:", trimmedSentence);
console.log("Uppercase:", trimmedSentence.toUpperCase());

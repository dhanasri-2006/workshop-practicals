const sentence = "JavaScript is easy to learn";
const letterToCount = "a";
let letterCount = 0;
let spaceCount = 0;

for (let i = 0; i < sentence.length; i++) {
    if (sentence[i].toLowerCase() === letterToCount.toLowerCase()) {
        letterCount++;
    }
    if (sentence[i] === " ") spaceCount++;
}

console.log("Sentence:", sentence);
console.log("Total characters:", sentence.length);
console.log("Occurrences of letter '" + letterToCount + "':", letterCount);
console.log("Number of spaces:", spaceCount);

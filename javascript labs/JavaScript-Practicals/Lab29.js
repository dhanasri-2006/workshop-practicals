console.log("Numbers from 1 to 20:");
for (let i = 1; i <= 20; i++) console.log(i);

console.log("Even numbers from 1 to 50:");
for (let i = 1; i <= 50; i++) {
    if (i % 2 == 0) console.log(i);
}

let sum = 0;
for (let i = 1; i <= 100; i++) sum += i;
console.log("Sum from 1 to 100:", sum);

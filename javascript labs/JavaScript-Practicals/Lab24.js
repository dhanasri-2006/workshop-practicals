const productName = "Backpack";
const productPrice = 600;
const quantity = 2;
const originalAmount = productPrice * quantity;
let discount = 0;

if (originalAmount >= 1000) {
    discount = originalAmount * 0.10;
}

const finalAmount = originalAmount - discount;
console.log("Product:", productName);
console.log("Quantity:", quantity);
console.log("Original amount: Rs.", originalAmount);
console.log("Discount: Rs.", discount);
console.log("Final amount: Rs.", finalAmount);

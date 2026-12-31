const product = {
    name: "Wireless Mouse",
    price: 799,
    stock: 12
};

console.log("Product:", product.name);
console.log("Price: Rs.", product.price);
console.log("Available stock:", product.stock);

if (product.stock > 0) console.log("Product is in stock");
else console.log("Product is out of stock");

product.stock = 8;
console.log("Updated product details:", product);

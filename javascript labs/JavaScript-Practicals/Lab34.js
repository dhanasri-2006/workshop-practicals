let shoppingList = ["Rice", "Milk", "Bread", "Apples", "Tea"];

shoppingList.push("Sugar");
console.log("After adding at end:", shoppingList);
shoppingList.unshift("Eggs");
console.log("After adding at beginning:", shoppingList);
shoppingList.pop();
console.log("After removing last item:", shoppingList);
shoppingList.shift();
console.log("After removing first item:", shoppingList);
console.log("Contains Milk:", shoppingList.includes("Milk"));
console.log("Final shopping list:", shoppingList);
console.log("List length:", shoppingList.length);

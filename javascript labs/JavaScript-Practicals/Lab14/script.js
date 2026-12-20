function calculate(operation) {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let result;

    if (operation == "add") {
        result = a + b;
    } else if (operation == "sub") {
        result = a - b;
    } else if (operation == "mul") {
        result = a * b;
    } else if (operation == "div") {
        result = b == 0 ? "Cannot divide by zero" : a / b;
    }

    document.getElementById("result").textContent = "Result: " + result;
}

document.getElementById("add").addEventListener("click", function() {
    calculate("add");
});
document.getElementById("sub").addEventListener("click", function() {
    calculate("sub");
});
document.getElementById("mul").addEventListener("click", function() {
    calculate("mul");
});
document.getElementById("div").addEventListener("click", function() {
    calculate("div");
});

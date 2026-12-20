document.getElementById("calculateBtn").addEventListener("click", function() {
    let year = Number(document.getElementById("year").value);
    let currentYear = new Date().getFullYear();

    if (year > 0 && year <= currentYear) {
        document.getElementById("result").textContent =
            "Your approximate age is " + (currentYear - year);
    } else {
        document.getElementById("result").textContent = "Enter a valid year";
    }
});

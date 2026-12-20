document.getElementById("greetBtn").addEventListener("click", function() {
    let name = document.getElementById("name").value.trim();
    document.getElementById("result").textContent =
        name ? "Hello " + name + "!" : "Please enter your name.";
});

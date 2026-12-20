document.getElementById("language").addEventListener("change", function() {
    let language = this.value;
    document.getElementById("result").textContent =
        language ? "Selected: " + language : "";
});

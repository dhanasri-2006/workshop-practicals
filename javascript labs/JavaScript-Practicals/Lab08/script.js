let textInput = document.getElementById("textInput");

textInput.addEventListener("input", function() {
    document.getElementById("count").textContent = textInput.value.length;
});

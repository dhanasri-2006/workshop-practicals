let message = document.getElementById("message");

message.addEventListener("input", function() {
    let remaining = 100 - message.value.length;
    document.getElementById("remaining").textContent =
        "Remaining Characters: " + remaining;
});

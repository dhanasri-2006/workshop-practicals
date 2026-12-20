document.getElementById("toggleBtn").addEventListener("click", function() {
    let password = document.getElementById("password");
    let button = document.getElementById("toggleBtn");

    if (password.type == "password") {
        password.type = "text";
        button.textContent = "Hide";
    } else {
        password.type = "password";
        button.textContent = "Show";
    }
});

document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;

    if (name == "" || email == "" || password == "") {
        document.getElementById("result").textContent = "Please fill all fields";
    } else {
        document.getElementById("result").textContent = "Registration successful!";
    }
});

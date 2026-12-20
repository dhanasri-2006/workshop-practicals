document.getElementById("dateBtn").addEventListener("click", function() {
    let today = new Date();
    document.getElementById("result").textContent = today.toDateString();
});

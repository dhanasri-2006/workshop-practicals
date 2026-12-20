function showTab(tabName) {
    document.getElementById("home").style.display = "none";
    document.getElementById("about").style.display = "none";
    document.getElementById("contact").style.display = "none";
    document.getElementById(tabName).style.display = "block";
}

document.getElementById("homeBtn").addEventListener("click", function() {
    showTab("home");
});
document.getElementById("aboutBtn").addEventListener("click", function() {
    showTab("about");
});
document.getElementById("contactBtn").addEventListener("click", function() {
    showTab("contact");
});

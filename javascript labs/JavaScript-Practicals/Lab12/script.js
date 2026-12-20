let buttons = document.querySelectorAll("#list button");

buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        button.parentElement.remove();
    });
});

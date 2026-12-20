let colors = ["red", "blue", "yellow", "pink", "lightgreen"];
let index = 0;

document.getElementById("changeBtn").addEventListener("click", function() {
    document.body.style.backgroundColor = colors[index];
    index++;
    if (index == colors.length) {
        index = 0;
    }
});

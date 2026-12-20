document.getElementById("addBtn").addEventListener("click", function() {
    let item = document.getElementById("item").value.trim();

    if (item != "") {
        let li = document.createElement("li");
        li.textContent = item;
        document.getElementById("list").appendChild(li);
        document.getElementById("item").value = "";
    }
});

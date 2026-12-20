document.getElementById("addBtn").addEventListener("click", function() {
    let name = document.getElementById("name").value.trim();
    let age = document.getElementById("age").value;

    if (name != "" && age != "") {
        let row = document.createElement("tr");
        let nameCell = document.createElement("td");
        let ageCell = document.createElement("td");

        nameCell.textContent = name;
        ageCell.textContent = age;

        row.appendChild(nameCell);
        row.appendChild(ageCell);
        document.getElementById("tableBody").appendChild(row);

        document.getElementById("name").value = "";
        document.getElementById("age").value = "";
    }
});



function addStudent() {

    const id = document.getElementById("sid").value.trim();
    const name = document.getElementById("name").value.trim();
    const address = document.getElementById("address").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const studentClass = document.getElementById("class").value.trim();

    if (id === "" || name === "") {
        alert("Student ID and Name are required!");
        return;
    }

    const table = document.getElementById("studentList");

    const row = document.createElement("tr");

    [id, name, address, phone, studentClass].forEach(value => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.appendChild(cell);
    });

    table.appendChild(row);

    document.querySelectorAll("input").forEach(input => {
        input.value = "";
    });

    alert("Student Added Successfully!");
}

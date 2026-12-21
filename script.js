
let students = JSON.parse(localStorage.getItem("students")) || [];

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents() {

    const table = document.getElementById("studentList");
    table.innerHTML = "";

    students.forEach(student => {

        const row = document.createElement("tr");

        [
            student.id,
            student.name,
            student.address,
            student.phone,
            student.class
        ].forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        table.appendChild(row);
    });
}

function addStudent() {

    const id = document.getElementById("sid").value.trim();
    const name = document.getElementById("name").value.trim();
    const address = document.getElementById("address").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const studentClass = document.getElementById("class").value.trim();

    if (!id || !name) {
        alert("Student ID and Name required!");
        return;
    }

    if (students.some(student => student.id === id)) {
        alert("This Student ID already exists!");
        return;
    }

    students.push({
        id: id,
        name: name,
        address: address,
        phone: phone,
        class: studentClass
    });

    saveStudents();
    displayStudents();

    document.querySelectorAll("input").forEach(input => {
        input.value = "";
    });

    alert("Student Saved Successfully!");
}

// Load saved data when website opens
displayStudents();



let students = JSON.parse(localStorage.getItem("students")) || [];

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents() {

    const table = document.getElementById("studentList");
    table.innerHTML = "";

    students.forEach((student, index) => {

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

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editStudent(index);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteStudent(index);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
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
        alert("Student ID already exists!");
        return;
    }

    students.push({
        id,
        name,
        address,
        phone,
        class: studentClass
    });

    saveStudents();
    displayStudents();

    document.querySelectorAll("input").forEach(input => {
        input.value = "";
    });

    alert("Student Added!");
}

function editStudent(index) {

    const student = students[index];

    const newName = prompt("Enter New Name:", student.name);

    if (newName === null || newName.trim() === "") {
        return;
    }

    student.name = newName.trim();

    saveStudents();
    displayStudents();

    alert("Student Updated!");
}

function deleteStudent(index) {

    const confirmDelete = confirm("Delete this Student?");

    if (!confirmDelete) {
        return;
    }

    students.splice(index, 1);

    saveStudents();
    displayStudents();

    alert("Student Deleted!");
}

displayStudents();

function searchStudent() {

    const searchText = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    const table = document.getElementById("studentList");

    table.innerHTML = "";

    const filteredStudents = students.filter(student => {

        return (
            student.id.toLowerCase().includes(searchText) ||
            student.name.toLowerCase().includes(searchText)
        );

    });

    filteredStudents.forEach(student => {

        const index = students.indexOf(student);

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

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editStudent(index);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteStudent(index);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        table.appendChild(row);

    });
}


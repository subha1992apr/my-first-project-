

let students = [];

function addStudent() {

    let id = document.getElementById("sid").value;
    let name = document.getElementById("name").value;
    let address = document.getElementById("address").value;
    let phone = document.getElementById("phone").value;
    let studentClass = document.getElementById("class").value;

    if (!id || !name) {
        alert("Please enter Student ID and Name");
        return;
    }

    let student = {
        id: id,
        name: name,
        address: address,
        phone: phone,
        class: studentClass
    };

    students.push(student);

    displayStudents();

    document.querySelectorAll("input").forEach(input => {
        input.value = "";
    });
}

function displayStudents() {

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach(student => {

        let row = `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.address}</td>
            <td>${student.phone}</td>
            <td>${student.class}</td>
        </tr>`;

        list.innerHTML += row;
    });
}

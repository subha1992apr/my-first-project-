// Load Students
let students = JSON.parse(
    localStorage.getItem("students") || "[]"
);

// Load Results
let results = JSON.parse(
    localStorage.getItem("results") || "[]"
);


// Load Student Dropdown
function loadMarksheetStudents() {

    const select = document.getElementById("marksheetStudent");

    students.forEach(student => {

        const option = document.createElement("option");

        option.value = student.id;

        option.textContent =
            student.name + " (" + student.id + ")";

        select.appendChild(option);

    });

}


// Initial Load
loadMarksheetStudents();
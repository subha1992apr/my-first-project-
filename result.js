// Load Data
let students = JSON.parse(
    localStorage.getItem("students") || "[]"
);

let exams = JSON.parse(
    localStorage.getItem("exams") || "[]"
);

let results = JSON.parse(
    localStorage.getItem("results") || "[]"
);


// Load Student Dropdown
function loadResultStudents() {

    const select = document.getElementById("resultStudent");

    students.forEach(student => {

        const option = document.createElement("option");

        option.value = student.id;
        option.textContent = student.name + " (" + student.id + ")";

        select.appendChild(option);

    });
}


// Load Exam Dropdown
function loadResultExams() {

    const select = document.getElementById("resultExam");

    exams.forEach(exam => {

        const option = document.createElement("option");

        option.value = exam.id;
        option.textContent = exam.name + " - " + exam.subject;

        select.appendChild(option);

    });
}


// Initial Load
loadResultStudents();
loadResultExams();
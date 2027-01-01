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

// Save Result
function saveResult() {

    const studentId =
        document.getElementById("resultStudent").value;

    const examId =
        document.getElementById("resultExam").value;

    const subject =
        document.getElementById("resultSubject").value.trim();

    const fullMarks =
        Number(document.getElementById("fullMarks").value);

    const obtainedMarks =
        Number(document.getElementById("obtainedMarks").value);

    if (!studentId || !examId || !subject ||
        !document.getElementById("fullMarks").value ||
        !document.getElementById("obtainedMarks").value) {

        alert("Please fill all fields!");
        return;
    }

    if (
        !Number.isFinite(fullMarks) ||
        !Number.isFinite(obtainedMarks) ||
        fullMarks <= 0 ||
        obtainedMarks < 0 ||
        obtainedMarks > fullMarks
    ) {
        alert("Please enter valid marks!");
        return;
    }

    const student = students.find(
        item => String(item.id) === String(studentId)
    );

    const exam = exams.find(
        item => String(item.id) === String(examId)
    );

    if (!student || !exam) {
        alert("Student or Exam not found!");
        return;
    }

    const result = {
        id: Date.now(),
        studentId: student.id,
        studentName: student.name,
        examId: exam.id,
        examName: exam.name,
        subject: subject,
        fullMarks: fullMarks,
        obtainedMarks: obtainedMarks,
        percentage: (obtainedMarks / fullMarks) * 100
    };

    results.push(result);

    localStorage.setItem(
        "results",
        JSON.stringify(results)
    );

    alert("Result Saved Successfully!");

}
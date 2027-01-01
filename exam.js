// Load Exams
let exams = JSON.parse(
    localStorage.getItem("exams") || "[]"
);
let editingExamId = null;

// Add Exam
function addExam() {

    const name =
        document.getElementById("examName").value.trim();

    const subject =
        document.getElementById("examSubject").value.trim();

    const examClass =
        document.getElementById("examClass").value;

    const date =
        document.getElementById("examDate").value;

    if (!name || !subject || !examClass || !date) {
        alert("Please fill all fields!");
        return;
    }

    const exam = {
        id: Date.now(),
        name: name,
        subject: subject,
        class: examClass,
        date: date
    };

    if (editingExamId !== null) {

    const index = exams.findIndex(
        item => item.id === editingExamId
    );

    if (index !== -1) {
        exams[index] = exam;
    }

    editingExamId = null;
document.getElementById("examSubmitBtn").textContent =
    "Add Exam";

} else {

    exams.push(exam);

}

    localStorage.setItem(
        "exams",
        JSON.stringify(exams)
    );

    displayExams();

    document.getElementById("examName").value = "";
    document.getElementById("examSubject").value = "";
    document.getElementById("examClass").value = "";
    document.getElementById("examDate").value = "";

    alert("Exam Added Successfully!");
}

function displayExams() {

    const table = document.getElementById("examList");

    table.innerHTML = "";

    exams.forEach((item, index) => {

        const row = document.createElement("tr");

        [
            item.name,
            item.subject,
            item.class,
            item.date
        ].forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        // Edit Button
        const editButton = document.createElement("button");

        editButton.textContent = "Edit";

        editButton.onclick = function() {
            editExam(index);
        };

        actionCell.appendChild(editButton);

        // Delete Button
        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            deleteExam(index);
        };

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        table.appendChild(row);

    });
}

// Delete Exam
function deleteExam(index) {

    if (confirm("Delete this exam?")) {

        exams.splice(index, 1);

        localStorage.setItem(
            "exams",
            JSON.stringify(exams)
        );

        displayExams();
    }
}

// Initial Display
displayExams();

// Edit Exam
function editExam(index) {

    const item = exams[index];

    document.getElementById("examName").value = item.name;
    document.getElementById("examSubject").value = item.subject;
    document.getElementById("examClass").value = item.class;
    document.getElementById("examDate").value = item.date;

    editingExamId = item.id;

document.getElementById("examSubmitBtn").textContent =
    "Update Exam";
}
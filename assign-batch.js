// Load Students
let students = JSON.parse(
    localStorage.getItem("students") || "[]"
);

// Load Batches
let batches = JSON.parse(
    localStorage.getItem("batches") || "[]"
);

// Load Assignments
let assignments = JSON.parse(
    localStorage.getItem("assignments") || "[]"
);


// Show Students in Dropdown
function loadStudents() {

    const select = document.getElementById("studentSelect");

    students.forEach(student => {

        const option = document.createElement("option");

        option.value = student.id;
        option.textContent = student.name;

        select.appendChild(option);

    });
}


// Show Batches in Dropdown
function loadBatches() {

    const select = document.getElementById("batchSelect");

    batches.forEach(batch => {

        const option = document.createElement("option");

        option.value = batch.id;
        option.textContent = batch.name;

        select.appendChild(option);

    });
}


// Assign Student
function assignStudent() {

    const studentId =
        document.getElementById("studentSelect").value;

    const batchId =
        document.getElementById("batchSelect").value;

    if (!studentId || !batchId) {
        alert("Please select Student and Batch!");
        return;
    }

    const student = students.find(
        s => String(s.id) === String(studentId)
    );

    const batch = batches.find(
        b => String(b.id) === String(batchId)
    );

    if (!student || !batch) {
        alert("Student or Batch not found!");
        return;
    }

    const existing = assignments.find(
        a => String(a.studentId) === String(studentId)
    );

    if (existing) {
        existing.batchId = batchId;
        existing.batchName = batch.name;
    } else {
        assignments.push({
            studentId: studentId,
            studentName: student.name,
            batchId: batchId,
            batchName: batch.name
        });
    }

    localStorage.setItem(
        "assignments",
        JSON.stringify(assignments)
    );

    displayAssignments();

}


// Display Assignments
function displayAssignments() {

    const table = document.getElementById("assignmentList");

    table.innerHTML = "";

    assignments.forEach((item, index) => {

        const row = document.createElement("tr");

        [item.studentName, item.batchName].forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Remove";

        deleteButton.onclick = function() {

            assignments.splice(index, 1);

            localStorage.setItem(
                "assignments",
                JSON.stringify(assignments)
            );

            displayAssignments();

        };

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        table.appendChild(row);

    });
}


// Start
loadStudents();
loadBatches();
displayAssignments();
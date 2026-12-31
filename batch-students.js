
// Load Batches
let batches = JSON.parse(
    localStorage.getItem("batches") || "[]"
);

// Load Assignments
let assignments = JSON.parse(
    localStorage.getItem("assignments") || "[]"
);

// Load Students
let students = JSON.parse(
    localStorage.getItem("students") || "[]"
);


// Load Batch Dropdown
function loadBatchDropdown() {

    const select = document.getElementById("batchSelect");

    batches.forEach(batch => {

        const option = document.createElement("option");

        option.value = batch.id;
        option.textContent = batch.name;

        select.appendChild(option);

    });
}


// Show Students of Selected Batch
function showBatchStudents() {

    const batchId =
        document.getElementById("batchSelect").value;

    const table =
        document.getElementById("batchStudentList");

    table.innerHTML = "";

    if (!batchId) {
        alert("Please select a batch!");
        return;
    }

    const batchAssignments = assignments.filter(
        item => String(item.batchId) === String(batchId)
    );

    batchAssignments.forEach(item => {

        const student = students.find(
            s => String(s.id) === String(item.studentId)
        );

        if (!student) return;

        const row = document.createElement("tr");

        [
            student.id,
            student.name,
            student.class
        ].forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value || "";

            row.appendChild(cell);

        });

        table.appendChild(row);

    });
}


// Start
loadBatchDropdown();

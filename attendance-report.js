
// Load Data
let batches = JSON.parse(
    localStorage.getItem("batches") || "[]"
);

let assignments = JSON.parse(
    localStorage.getItem("assignments") || "[]"
);

let students = JSON.parse(
    localStorage.getItem("students") || "[]"
);

let attendance = JSON.parse(
    localStorage.getItem("attendance") || "[]"
);


// Load Batch Dropdown
function loadReportBatches() {

    const select = document.getElementById("reportBatch");

    batches.forEach(batch => {

        const option = document.createElement("option");

        option.value = batch.id;
        option.textContent = batch.name;

        select.appendChild(option);

    });

}


// Generate Report
function generateReport() {

    const batchId =
        document.getElementById("reportBatch").value;

    const date =
        document.getElementById("reportDate").value;

    const summary =
        document.getElementById("reportSummary");

    const table =
        document.getElementById("reportList");

    if (!batchId || !date) {
        alert("Please select Batch and Date!");
        return;
    }

    table.innerHTML = "";

    const records = attendance.filter(item =>
        String(item.batchId) === String(batchId) &&
        item.date === date
    );

    let present = 0;
    let absent = 0;

    records.forEach(record => {

        const student = students.find(s =>
            String(s.id) === String(record.studentId)
        );

        if (!student) return;

        if (record.status === "Present") {
            present++;
        } else if (record.status === "Absent") {
            absent++;
        }

        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = student.name;

        const statusCell = document.createElement("td");
        statusCell.textContent = record.status;

        row.appendChild(nameCell);
        row.appendChild(statusCell);

        table.appendChild(row);

    });

    const total = present + absent;

    const percentage = total > 0
        ? ((present / total) * 100).toFixed(2)
        : 0;

    summary.innerHTML = `
        <p>Total Students: ${total}</p>
        <p>Present: ${present}</p>
        <p>Absent: ${absent}</p>
        <p>Attendance Percentage: ${percentage}%</p>
    `;

    if (total === 0) {
        summary.textContent =
            "No attendance records found for this date.";
    }

}


// Start
loadReportBatches();

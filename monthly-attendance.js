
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
function loadMonthlyBatches() {

    const select = document.getElementById("monthlyBatch");

    batches.forEach(batch => {

        const option = document.createElement("option");

        option.value = batch.id;
        option.textContent = batch.name;

        select.appendChild(option);

    });

}


// Generate Monthly Report
function generateMonthlyReport() {

    const batchId =
        document.getElementById("monthlyBatch").value;

    const month =
        document.getElementById("attendanceMonth").value;

    const summary =
        document.getElementById("monthlySummary");

    const table =
        document.getElementById("monthlyReportList");

    if (!batchId || !month) {
        alert("Please select Batch and Month!");
        return;
    }

    table.innerHTML = "";

    const batchAssignments = assignments.filter(item =>
        String(item.batchId) === String(batchId)
    );

    let totalPresent = 0;
    let totalAbsent = 0;

    batchAssignments.forEach(item => {

        const student = students.find(s =>
            String(s.id) === String(item.studentId)
        );

        if (!student) return;

        const records = attendance.filter(record =>
            String(record.studentId) === String(student.id) &&
            String(record.batchId) === String(batchId) &&
            record.date.startsWith(month)
        );

        const presentDays = records.filter(
            record => record.status === "Present"
        ).length;

        const absentDays = records.filter(
            record => record.status === "Absent"
        ).length;

        const totalDays = presentDays + absentDays;

        const percentage = totalDays > 0
            ? ((presentDays / totalDays) * 100).toFixed(2)
            : 0;

        totalPresent += presentDays;
        totalAbsent += absentDays;

        const row = document.createElement("tr");

        [
            student.name,
            presentDays,
            absentDays,
            percentage + "%"
        ].forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        table.appendChild(row);

    });

    const total = totalPresent + totalAbsent;

    const overallPercentage = total > 0
        ? ((totalPresent / total) * 100).toFixed(2)
        : 0;

    summary.innerHTML = `
        <p>Total Present: ${totalPresent}</p>
        <p>Total Absent: ${totalAbsent}</p>
        <p>Overall Attendance: ${overallPercentage}%</p>
    `;

    if (batchAssignments.length === 0) {
        summary.textContent =
            "No students assigned to this batch.";
    }

}


// Start
loadMonthlyBatches();

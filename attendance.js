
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


// Load Batch Dropdown
function loadAttendanceBatches() {

    const select = document.getElementById("attendanceBatch");

    batches.forEach(batch => {

        const option = document.createElement("option");

        option.value = batch.id;
        option.textContent = batch.name;

        select.appendChild(option);

    });
}


// Load Students
function loadAttendanceStudents() {

    const batchId =
        document.getElementById("attendanceBatch").value;

    const date =
        document.getElementById("attendanceDate").value;

    const area =
        document.getElementById("attendanceArea");

    area.innerHTML = "";

    if (!batchId || !date) {
        alert("Please select Batch and Date!");
        return;
    }

    const batchAssignments = assignments.filter(
        item => String(item.batchId) === String(batchId)
    );

    if (batchAssignments.length === 0) {
        area.textContent = "No students assigned to this batch.";
        return;
    }

    // Load Saved Attendance
    const attendance = JSON.parse(
        localStorage.getItem("attendance") || "[]"
    );

    batchAssignments.forEach(item => {

        const student = students.find(
            s => String(s.id) === String(item.studentId)
        );

        if (!student) return;

        const div = document.createElement("div");

        const label = document.createElement("label");

        label.textContent =
            student.name + " (" + student.id + ") ";

        const select = document.createElement("select");

        select.dataset.studentId = student.id;

        select.innerHTML = `
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
        `;

        // Find Previous Attendance
        const savedRecord = attendance.find(record =>
            String(record.studentId) === String(student.id) &&
            String(record.batchId) === String(batchId) &&
            record.date === date
        );

        if (savedRecord) {
            select.value = savedRecord.status;
        }

        div.appendChild(label);
        div.appendChild(select);

        area.appendChild(div);

    });

    const saveButton = document.createElement("button");

    saveButton.textContent = "Save Attendance";

    saveButton.onclick = saveAttendance;

    area.appendChild(saveButton);
}


// Save Attendance
function saveAttendance() {

    const batchId =
        document.getElementById("attendanceBatch").value;

    const date =
        document.getElementById("attendanceDate").value;

    const records = [];

    document.querySelectorAll(
        "#attendanceArea select"
    ).forEach(select => {

        records.push({
            studentId: select.dataset.studentId,
            status: select.value
        });

    });

    let attendance = JSON.parse(
        localStorage.getItem("attendance") || "[]"
    );

    records.forEach(record => {

        const existing = attendance.find(item =>
            String(item.studentId) === String(record.studentId) &&
            String(item.batchId) === String(batchId) &&
            item.date === date
        );

        if (existing) {

            existing.status = record.status;

        } else {

            attendance.push({
                studentId: record.studentId,
                batchId: batchId,
                date: date,
                status: record.status
            });

        }

    });

    localStorage.setItem(
        "attendance",
        JSON.stringify(attendance)
    );

    alert("Attendance Saved Successfully!");

}


// Start
loadAttendanceBatches();
alert(
    "Total Batches: " + batches.length
);
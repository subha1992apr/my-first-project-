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

// Generate Marksheet
function generateMarksheet() {

    const studentId =
        document.getElementById("marksheetStudent").value;

    if (!studentId) {
        alert("Please select a student!");
        return;
    }

    const student = students.find(
        item => String(item.id) === String(studentId)
    );

    const studentResults = results.filter(
        item => String(item.studentId) === String(studentId)
    );

    if (studentResults.length === 0) {
        alert("No Result Found!");
        return;
    }

    let totalFullMarks = 0;
    let totalObtained = 0;

    let html = `
        <div class="container">
            <h2>YOUR INSTITUTE NAME</h2>
<h3>STUDENT MARKSHEET</h3>

${student.photo ? 
    `<img src="${student.photo}"
    width="100"
    height="100"
    style="border-radius:50%; object-fit:cover;">`
    : ""}
            <h3>Student Name: ${student.name}</h3>
            <p>Student ID: ${student.id}</p>

            <table>
                <tr>
                    <th>Exam</th>
                    <th>Subject</th>
                    <th>Full Marks</th>
                    <th>Obtained</th>
                    <th>Percentage</th>
                </tr>
    `;

    studentResults.forEach(item => {

        totalFullMarks += Number(item.fullMarks);
        totalObtained += Number(item.obtainedMarks);

        html += `
            <tr>
                <td>${item.examName}</td>
                <td>${item.subject}</td>
                <td>${item.fullMarks}</td>
                <td>${item.obtainedMarks}</td>
                <td>${Number(item.percentage).toFixed(2)}%</td>
            </tr>
        `;
    });

    const percentage =
        (totalObtained / totalFullMarks) * 100;

    html += `
            </table>

            <h3>Total Marks: ${totalObtained} / ${totalFullMarks}</h3>
            <h3>Overall Percentage: ${percentage.toFixed(2)}%</h3>
<div style="margin-top:60px; text-align:right;">
    <p>________________________</p>
    <p>Teacher's Signature</p>
</div>

            <button onclick="window.print()">Print Marksheet</button>
        </div>
    `;

    document.getElementById("marksheetArea").innerHTML = html;
}
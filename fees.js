
// Load Students
let students = JSON.parse(
    localStorage.getItem("students") || "[]"
);

// Load Fees
let fees = JSON.parse(
    localStorage.getItem("fees") || "[]"
);


// Load Student Dropdown
function loadFeesStudents() {

    const select = document.getElementById("feesStudent");

    select.innerHTML = '<option value="">Select Student</option>';

    students.forEach(student => {

        const option = document.createElement("option");

        option.value = student.id;
        option.textContent = student.name + " (" + student.id + ")";

        select.appendChild(option);

    });

}


// Save Fees
function saveFees() {

    const studentId =
        document.getElementById("feesStudent").value;

    const totalFees = Number(
        document.getElementById("totalFees").value
    );

    const paidAmount = Number(
        document.getElementById("paidAmount").value
    );

    const paymentDate =
        document.getElementById("paymentDate").value;

    if (!studentId || !paymentDate) {
        alert("Please select Student and Payment Date!");
        return;
    }

    if (
        !Number.isFinite(totalFees) ||
        !Number.isFinite(paidAmount) ||
        totalFees <= 0 ||
        paidAmount < 0
    ) {
        alert("Please enter valid fee amounts!");
        return;
    }

    const student = students.find(s =>
        String(s.id) === String(studentId)
    );

    if (!student) {
        alert("Student not found!");
        return;
    }

    const existing = fees.find(f =>
        String(f.studentId) === String(studentId)
    );

    if (existing) {

        const oldPaid = Number(existing.paidAmount) || 0;

        if (oldPaid + paidAmount > totalFees) {
            alert("Paid Amount cannot exceed Total Fees!");
            return;
        }

        existing.totalFees = totalFees;
        existing.paidAmount = oldPaid + paidAmount;

        if (!existing.payments) {
            existing.payments = [];
        }

        if (paidAmount > 0) {
            existing.payments.push({
                amount: paidAmount,
                date: paymentDate
            });
        }

    } else {

        if (paidAmount > totalFees) {
            alert("Paid Amount cannot exceed Total Fees!");
            return;
        }

        fees.push({
            studentId: studentId,
            studentName: student.name,
            totalFees: totalFees,
            paidAmount: paidAmount,
            payments: paidAmount > 0 ? [{
                amount: paidAmount,
                date: paymentDate
            }] : []
        });

    }

    localStorage.setItem(
        "fees",
        JSON.stringify(fees)
    );

    displayFees();
    displayDueFees();

    document.getElementById("paidAmount").value = "";
    document.getElementById("paymentDate").value = "";

    alert("Fees Saved Successfully!");

}



// Display Fees
function displayFees() {

    const table = document.getElementById("feesList");

    table.innerHTML = "";

    let total = 0;
    let paid = 0;
    let due = 0;

    fees.forEach((item, index) => {

        const remaining = item.totalFees - item.paidAmount;

        total += item.totalFees;
        paid += item.paidAmount;
        due += remaining;

        const row = document.createElement("tr");

        [
            item.studentName,
            item.totalFees,
            item.paidAmount,
            remaining
        ].forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        // History Button
        const historyButton = document.createElement("button");

        historyButton.textContent = "History";

        historyButton.onclick = function() {
            showPaymentHistory(index);
        };

        actionCell.appendChild(historyButton);

        // Receipt Button
        const receiptButton = document.createElement("button");

        receiptButton.textContent = "Receipt";

        receiptButton.onclick = function() {
            printFeeReceipt(index);
        };

        actionCell.appendChild(receiptButton);

        row.appendChild(actionCell);

        table.appendChild(row);

    });

    document.getElementById("feesSummary").innerHTML = `
        <p>Total Fees: ₹${total}</p>
        <p>Total Paid: ₹${paid}</p>
        <p>Total Due: ₹${due}</p>
    `;

}



// Payment History
function showPaymentHistory(index) {

    const item = fees[index];

    let message = "Payment History: " + item.studentName + "\n\n";

    (item.payments || []).forEach(payment => {

        message +=
            payment.date + " - ₹" + payment.amount + "\n";

    });

    alert(message);

}


// Start
loadFeesStudents();
displayFees();
console.log("Students:", students);
console.log("Total Students:", students.length);

// Display Due Fees Report
function displayDueFees() {

    const table = document.getElementById("dueFeesList");

    table.innerHTML = "";

    fees.forEach(fee => {

        const dueAmount = fee.totalFees - fee.paidAmount;

        if (dueAmount > 0) {

            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${fee.studentName}</td>
                <td>₹${fee.totalFees}</td>
                <td>₹${fee.paidAmount}</td>
                <td>₹${dueAmount}</td>
            `;

            table.appendChild(row);
        }
    });
}

// Load Due Fees Report
displayDueFees();


// Print Fee Receipt
function printFeeReceipt(index) {

    const item = fees[index];

    const receiptWindow = window.open("", "_blank");

    if (!receiptWindow) {
        alert("Please allow pop-ups to print receipt.");
        return;
    }

    receiptWindow.document.write(`
        <html>
        <head>
            <title>Fee Receipt</title>
        </head>
        <body>
            <h2>Fee Payment Receipt</h2>
            <hr>

            <p>Student Name: ${item.studentName}</p>
            <p>Student ID: ${item.studentId}</p>
            <p>Total Fees: ₹${item.totalFees}</p>
            <p>Total Paid: ₹${item.paidAmount}</p>
            <p>Due Amount: ₹${item.totalFees - item.paidAmount}</p>

            <hr>
            <h3>Payment History</h3>
            ${item.payments.map(payment => `
                <p>Date: ${payment.date} | Amount: ₹${payment.amount}</p>
            `).join("")}

            <script>
                window.onload = function() {
                    window.print();
                };
            <\/script>
        </body>
        </html>
    `);

    receiptWindow.document.close();

}


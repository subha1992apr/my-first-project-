
// Load Expenses
let expenses = JSON.parse(
    localStorage.getItem("expenses") || "[]"
);
let editingExpenseId = null;

// Add Expense
function addExpense() {

    const name = document.getElementById("expenseName").value.trim();

    const category = document.getElementById("expenseCategory").value;

    const amount = Number(document.getElementById("expenseAmount").value);

    const date = document.getElementById("expenseDate").value;

    if (!name || !category || !date || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter valid expense details!");
        return;
    }

    const expense = {
    id: editingExpenseId || Date.now(),
    name: name,
    category: category,
    amount: amount,
    date: date
};

if (editingExpenseId !== null) {

    const index = expenses.findIndex(
        item => item.id === editingExpenseId
    );

    if (index !== -1) {
        expenses[index] = expense;
    }

    editingExpenseId = null;

} else {

    expenses.push(expense);

}

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );

    displayExpenses();

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseCategory").value = "";
    document.getElementById("expenseAmount").value = "";
    document.getElementById("expenseDate").value = "";

    alert("Expense Added Successfully!");
}


// Display Expenses
function displayExpenses() {

    const table = document.getElementById("expenseList");

    table.innerHTML = "";

    let total = 0;

    expenses.forEach((item, index) => {

        total += item.amount;

        const row = document.createElement("tr");

        [
            item.name,
            item.category,
            "₹" + item.amount,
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
    editExpense(index);
};

actionCell.appendChild(editButton);

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            deleteExpense(index);
        };

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        table.appendChild(row);

    });

    document.getElementById("expenseSummary").textContent =
        "Total Expense: ₹" + total;

}


// Delete Expense
function deleteExpense(index) {

    if (confirm("Are you sure you want to delete this expense?")) {

        expenses.splice(index, 1);

        localStorage.setItem(
            "expenses",
            JSON.stringify(expenses)
        );

        displayExpenses();

    }

}


// Initial Display
displayExpenses();

// Edit Expense
function editExpense(index) {

    const item = expenses[index];

    document.getElementById("expenseName").value = item.name;
    document.getElementById("expenseCategory").value = item.category;
    document.getElementById("expenseAmount").value = item.amount;
    document.getElementById("expenseDate").value = item.date;

    editingExpenseId = item.id;

}
// Cancel Expense Edit
function cancelExpenseEdit() {

    editingExpenseId = null;

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseCategory").value = "";
    document.getElementById("expenseAmount").value = "";
    document.getElementById("expenseDate").value = "";

}

// Monthly Expense Report
function showMonthlyExpense() {

    const selectedMonth =
        document.getElementById("expenseMonth").value;

    if (!selectedMonth) {
        alert("Please select a month!");
        return;
    }

    let monthlyTotal = 0;
    let categoryTotals = {};

    expenses.forEach(item => {

        if (item.date.startsWith(selectedMonth)) {

            monthlyTotal += Number(item.amount);

            if (!categoryTotals[item.category]) {
                categoryTotals[item.category] = 0;
            }

            categoryTotals[item.category] += Number(item.amount);
        }
    });

    document.getElementById("monthlyExpenseResult").textContent =
        "Monthly Expense: ₹" + monthlyTotal;

    let details = "";

    for (let category in categoryTotals) {

        details += `
            <p>
                ${category}: ₹${categoryTotals[category]}
            </p>
        `;
    }

    document.getElementById("monthlyExpenseDetails").innerHTML =
        details || "No Expense Found!";
}

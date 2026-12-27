
let batches = JSON.parse(
    localStorage.getItem("batches")
) || [];

function addBatch() {

    const name = document.getElementById("batchName").value.trim();

    const subject = document.getElementById("batchSubject").value.trim();

    const studentClass = document.getElementById("batchClass").value;

    if (!name || !subject || !studentClass) {
        alert("Please fill all fields!");
        return;
    }

    const duplicate = batches.some(
        batch => batch.name.toLowerCase() === name.toLowerCase()
    );

    if (duplicate) {
        alert("Batch already exists!");
        return;
    }

    const batch = {
        id: Date.now().toString(),
        name: name,
        subject: subject,
        class: studentClass
    };

    batches.push(batch);

    localStorage.setItem(
        "batches",
        JSON.stringify(batches)
    );

    displayBatches();

    document.getElementById("batchName").value = "";
    document.getElementById("batchSubject").value = "";
    document.getElementById("batchClass").value = "";

    alert("Batch Added Successfully!");
}


function displayBatches() {

    const table = document.getElementById("batchList");

    table.innerHTML = "";

    batches.forEach((batch, index) => {

        const row = document.createElement("tr");

        [batch.name, batch.subject, batch.class].forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

const editButton = document.createElement("button");

editButton.textContent = "Edit";

editButton.onclick = function() {
    editBatch(index);
};

actionCell.appendChild(editButton);

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";

        deleteButton.onclick = function() {
            deleteBatch(index);
        };

        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        table.appendChild(row);

    });
}

function deleteBatch(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this batch?"
    );

    if (!confirmDelete) {
        return;
    }

    batches.splice(index, 1);

    localStorage.setItem(
        "batches",
        JSON.stringify(batches)
    );

    displayBatches();

    alert("Batch Deleted Successfully!");

}
displayBatches();

function editBatch(index) {

    const batch = batches[index];

    const newName = prompt(
        "Enter Batch Name:",
        batch.name
    );

    if (newName === null) return;

    const newSubject = prompt(
        "Enter Subject:",
        batch.subject
    );

    if (newSubject === null) return;

    const newClass = prompt(
        "Enter Class (XI/XII):",
        batch.class
    );

    if (newClass === null) return;

    if (
        !newName.trim() ||
        !newSubject.trim() ||
        !["XI", "XII"].includes(newClass.trim().toUpperCase())
    ) {
        alert("Please enter valid details!");
        return;
    }

    batch.name = newName.trim();
    batch.subject = newSubject.trim();
    batch.class = newClass.trim().toUpperCase();

    localStorage.setItem(
        "batches",
        JSON.stringify(batches)
    );

    displayBatches();

    alert("Batch Updated Successfully!");
}

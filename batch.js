let batches = JSON.parse(
    localStorage.getItem("batches") || "[]"
);

let editingBatchIndex = -1;

async function addBatch() {

    const name = document.getElementById("batchName").value.trim();

    const subject = document.getElementById("batchSubject").value.trim();

    const studentClass = document.getElementById("batchClass").value;

    if (!name || !subject || !studentClass) {
        alert("Please fill all fields!");
        return;
    }

    if (editingBatchIndex !== -1) {

        const duplicate = batches.some((batch, index) =>
            index !== editingBatchIndex &&
            batch.name.toLowerCase() === name.toLowerCase()
        );

        if (duplicate) {
            alert("Batch already exists!");
            return;
        }

        batches[editingBatchIndex].name = name;
        batches[editingBatchIndex].subject = subject;
        batches[editingBatchIndex].class = studentClass;

        editingBatchIndex = -1;

    } else {

        const duplicate = batches.some(
            batch => batch.name.toLowerCase() === name.toLowerCase()
        );

        if (duplicate) {
            alert("Batch already exists!");
            return;
        }

        batches.push({
            id: Date.now().toString(),
            name: name,
            subject: subject,
            class: studentClass
        });
    }

    localStorage.setItem(
        "batches",
        JSON.stringify(batches)
    );

    displayBatches();

    document.getElementById("batchName").value = "";
    document.getElementById("batchSubject").value = "";
    document.getElementById("batchClass").value = "";

    document.querySelector(
        'button[onclick="addBatch()"]'
    ).textContent = "Add Batch";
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


let editingBatchIndex = -1;

function editBatch(index) {

    const batch = batches[index];

    document.getElementById("batchName").value =
        batch.name;

    document.getElementById("batchSubject").value =
        batch.subject;

    document.getElementById("batchClass").value =
        batch.class;

    editingBatchIndex = index;

    document.querySelector(
        'button[onclick="addBatch()"]'
    ).textContent = "Update Batch";
}

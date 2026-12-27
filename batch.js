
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

    batches.forEach(batch => {

        const row = document.createElement("tr");

        [batch.name, batch.subject, batch.class].forEach(value => {

            const cell = document.createElement("td");

            cell.textContent = value;

            row.appendChild(cell);

        });

        table.appendChild(row);

    });
}

displayBatches();

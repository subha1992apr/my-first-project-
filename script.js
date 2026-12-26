

let students = JSON.parse(localStorage.getItem("students")) || [];

function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

window.displayStudents = function(studentList = students) {
students = studentList;

localStorage.setItem("students", JSON.stringify(students));

    const table = document.getElementById("studentList");
    table.innerHTML = "";

   studentList.forEach((student, index) => {

        const row = document.createElement("tr");
const photoCell = document.createElement("td");

if (student.photo) {
    const img = document.createElement("img");

    img.src = student.photo;
    img.width = 50;
    img.height = 50;
    img.style.borderRadius = "50%";
    img.style.objectFit = "cover";

    photoCell.appendChild(img);
} else {
    photoCell.textContent = "No Photo";
}

row.appendChild(photoCell);

 [
    student.id,
    student.name,
    student.address,
    student.phone,
    student.dob || "",
    student.email || "",
    student.class
].forEach(value => {

    const cell = document.createElement("td");
    cell.textContent = value || "";
    row.appendChild(cell);

});
        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editStudent(index);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteStudent(index);
const viewButton = document.createElement("button");

viewButton.textContent = "View Profile";

viewButton.onclick = () => viewStudent(index);

actionCell.appendChild(viewButton);
        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        table.appendChild(row);

    });
updateDashboard();
};



async function addStudent() {

    const id = document.getElementById("sid").value.trim();
    const name = document.getElementById("name").value.trim();
    const address = document.getElementById("address").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;
    const email = document.getElementById("email").value.trim();
    const studentClass = document.getElementById("class").value.trim();

    const photoInput = document.getElementById("photo");
    const photoFile = photoInput.files[0];

    if (!id || !name) {
        alert("Student ID and Name required!");
        return;
    }

    const duplicateInLocal = students.some(
        student => student.id === id
    );

    const duplicateInFirebase = (window.firebaseStudents || []).some(
        student => student.id === id
    );

    if (duplicateInLocal || duplicateInFirebase) {
        alert("Student ID already exists!");
        return;
    }

    async function saveStudent(photo) {

        const studentData = {
            studentId: id,
            name,
            address,
            phone,
            class: studentClass,
            dob,
            email
        };

        if (!window.saveStudentToFirebase) {
            alert("Firebase Save Function not found!");
            return;
        }

        const saved = await window.saveStudentToFirebase(studentData);

        if (!saved) {
            alert("Firebase Save Failed!");
            return;
        }

        alert("Student Saved to Firebase!");

        if (window.loadStudentsFromFirebase) {
            await window.loadStudentsFromFirebase();
        }

        document.querySelectorAll("input").forEach(input => {
            input.value = "";
        });
    }

    if (photoFile) {

        if (!photoFile.type.startsWith("image/")) {
            alert("Please select an image file!");
            return;
        }

        if (photoFile.size > 500 * 1024) {
            alert("Please select a photo smaller than 500 KB.");
            return;
        }

        const reader = new FileReader();

        reader.onload = function(event) {
            saveStudent(event.target.result);
        };

        reader.onerror = function() {
            alert("Photo could not be read!");
        };

        reader.readAsDataURL(photoFile);

    } else {
        saveStudent("");
    }
}

function updateStudent() {

    if (editingIndex === -1) return;

    const id = document.getElementById("editId").value.trim();
    const name = document.getElementById("editName").value.trim();

    const address = document.getElementById("editAddress").value.trim();
    const phone = document.getElementById("editPhone").value.trim();
    const studentClass = document.getElementById("editClass").value.trim();

    if (!id || !name) {
        alert("ID and Name are required!");
        return;
    }

    const duplicate = students.some((student, index) =>
        student.id === id && index !== editingIndex
    );

    if (duplicate) {
        alert("This Student ID already exists!");
        return;
    }

    students[editingIndex] = {
        id: id,
        name: name,
        address: address,
        phone: phone,
        dob: dob,
        email: email,
        class: studentClass
    };

    saveStudents();
    updateDashboard();
    document.getElementById("editForm").style.display = "none";

    editingIndex = -1;

    displayStudents();

    alert("Student Updated Successfully!");
}

function cancelEdit() {

    document.getElementById("editForm").style.display = "none";

    editingIndex = -1;
}

function deleteStudent(index) {

    const confirmDelete = confirm("Delete this Student?");

    if (!confirmDelete) {
        return;
    }

    students.splice(index, 1);

    saveStudents();
    updateDashboard();
    displayStudents();

    alert("Student Deleted!");
}

displayStudents();

function searchStudent() {

    const searchText = document
        .getElementById("searchInput")
        .value.toLowerCase()
        .trim();

    const table = document.getElementById("studentList");

    table.innerHTML = "";

    const filteredStudents = students.filter(student => {

        return (
            student.id.toLowerCase().includes(searchText) ||
            student.name.toLowerCase().includes(searchText)
        );

    });

    filteredStudents.forEach(student => {

        const index = students.indexOf(student);

        const row = document.createElement("tr");

        [
            student.id,
            student.name,
            student.address,
            student.phone,
            student.class
        ].forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editStudent(index);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteStudent(index);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        table.appendChild(row);

    });
}


function updateDashboard() {

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("classXI").textContent =
        students.filter(s => s.class.toUpperCase() === "XI").length;

    document.getElementById("classXII").textContent =
        students.filter(s => s.class.toUpperCase() === "XII").length;
}

function filterByClass() {

    const selectedClass =
        document.getElementById("classFilter").value;

    const filtered = selectedClass === "all"
        ? students
        : students.filter(s =>
            s.class.toUpperCase() === selectedClass
        );

    const table = document.getElementById("studentList");

    table.innerHTML = "";

    filtered.forEach(student => {

        const index = students.indexOf(student);

        const row = document.createElement("tr");

        [
            student.id,
            student.name,
            student.address,
            student.phone,
            student.class
        ].forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editStudent(index);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.onclick = () => deleteStudent(index);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);
        table.appendChild(row);
    });
}

updateDashboard();
function exportStudents() {

    if (students.length === 0) {
        alert("No student data available!");
        return;
    }

    let csv = "\uFEFF";

    csv += "Student ID,Name,Address,Phone,Class\n";

    students.forEach(student => {

        const row = [
            student.id,
            student.name,
            student.address,
            student.phone,
            student.class
        ].map(value =>
            '"' + String(value ?? "").replace(/"/g, '""') + '"'
        );

        csv += row.join(",") + "\n";
    });

    const blob = new Blob([csv], {
        type: "text/csv;charset=utf-8;"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "Student_Data.csv";

    link.click();

    URL.revokeObjectURL(url);
}


function importStudents() {

    const fileInput = document.getElementById("csvFile");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select CSV file!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        const text = event.target.result
            .replace(/^\uFEFF/, "")
            .trim();

        const lines = text.split(/\r?\n/);

        if (lines.length < 2) {
            alert("CSV file has no student records!");
            return;
        }

        let count = 0;
        let duplicate = 0;

        lines.slice(1).forEach(line => {

            if (!line.trim()) return;

            const data = line.split(",");

            if (data.length < 5) return;

            const id = data[0].trim().replace(/^"|"$/g, "");
            const name = data[1].trim().replace(/^"|"$/g, "");
            const address = data[2].trim().replace(/^"|"$/g, "");
            const phone = data[3].trim().replace(/^"|"$/g, "");
            const studentClass = data[4].trim().replace(/^"|"$/g, "");

            if (!id || !name) return;

            if (students.some(s => String(s.id) === id)) {
                duplicate++;
                return;
            }

            students.push({
                id,
                name,
                address,
                phone,
                class: studentClass
            });

            count++;
        });

        saveStudents();
        displayStudents();
        updateDashboard();

        alert(
            count + " students imported!\n" +
            duplicate + " duplicate students skipped."
        );
    };

    reader.readAsText(file, "UTF-8");
}
function backupData() {

    const backup = JSON.stringify(students, null, 2);

    const blob = new Blob([backup], {
        type: "application/json"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "Student_Backup.json";

    link.click();

    URL.revokeObjectURL(url);

    alert("Backup downloaded successfully!");
}
function restoreData() {

    const fileInput = document.getElementById("backupFile");
    const file = fileInput.files[0];

    if (!file) {
        alert("Please select backup file!");
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        try {

            const backup = JSON.parse(event.target.result);

            if (!Array.isArray(backup)) {
                throw new Error("Invalid backup");
            }

            const valid = backup.every(s =>
                s &&
                s.id !== undefined &&
                s.name &&
                s.address !== undefined &&
                s.phone !== undefined &&
                s.class !== undefined
            );

            if (!valid) {
                throw new Error("Invalid student data");
            }

            const ids = backup.map(s => String(s.id));

            if (new Set(ids).size !== ids.length) {
                throw new Error("Duplicate IDs found");
            }

            if (!confirm("Restore backup? Current student data will be replaced.")) {
                return;
            }

            students = backup;

            saveStudents();
            displayStudents();
            updateDashboard();

            alert("Backup restored successfully!");

            fileInput.value = "";

        } catch (error) {

            alert("Invalid backup file!");

        }
    };

    reader.readAsText(file);
}
async function login() {

    const email =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;

    const success = await window.firebaseAdminLogin(email, password);

    if (success) {

        sessionStorage.setItem("adminLoggedIn", "true");

        showDashboard();

        if (window.loadStudentsFromFirebase) {
            await window.loadStudentsFromFirebase();
        }

    } else {

        document.getElementById("loginMessage").textContent =
            "Invalid Email or Password!";

    }
}
function logout() {

    sessionStorage.removeItem("adminLoggedIn");

    document.getElementById("mainContent").style.display = "none";

    document.getElementById("loginSection").style.display = "block";

    document.getElementById("username").value = "";

    document.getElementById("password").value = "";

    document.getElementById("loginMessage").textContent = "";

    alert("Logged out successfully!");

}
async function showDashboard() {

    document.getElementById("loginSection").style.display = "none";

    document.getElementById("mainContent").style.display = "block";

    if (window.loadStudentsFromFirebase) {
        await window.loadStudentsFromFirebase();
    }

}

if (sessionStorage.getItem("adminLoggedIn") === "true") {
    showDashboard();
}
let adminPassword =
    localStorage.getItem("adminPassword") || "12345";

function changePassword() {

    const current = document.getElementById("currentPassword").value;
    const newPass = document.getElementById("newPassword").value;
    const confirmPass = document.getElementById("confirmPassword").value;

    const message = document.getElementById("passwordMessage");

    if (current !== adminPassword) {
        message.textContent = "Current password is incorrect!";
        return;
    }

    if (newPass.length < 6) {
        message.textContent = "Password must be at least 6 characters!";
        return;
    }

    if (newPass !== confirmPass) {
        message.textContent = "New passwords do not match!";
        return;
    }

    adminPassword = newPass;

localStorage.setItem("adminPassword", newPass);

    message.textContent = "Password changed successfully!";

    document.getElementById("currentPassword").value = "";
    document.getElementById("newPassword").value = "";
    document.getElementById("confirmPassword").value = "";
}
function viewStudent(index) {

    const student = students[index];

    localStorage.setItem(
        "currentStudentId",
        student.id
    );

    window.location.href = "profile.html";
}
const params = new URLSearchParams(window.location.search);

const editId = params.get("edit");

if (
    editId &&
    sessionStorage.getItem("adminLoggedIn") === "true"
) {

    const index = students.findIndex(
        s => String(s.id) === editId
    );

    if (index !== -1) {
        editStudent(index);
    }
}
function togglePasswordForm() {

    const form = document.getElementById("passwordForm");

    if (form.style.display === "none") {

        form.style.display = "block";

    } else {

        form.style.display = "none";

    }

}
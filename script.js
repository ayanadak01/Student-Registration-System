var form = document.getElementById("studentForm");
var tableBody = document.getElementById("tableBody");
var submitBtn = document.getElementById("submitBtn");
var tableContainer = document.getElementById("tableContainer");
var editIndex = -1;

window.onload = function () {
    showStudents();
};

form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("name").value.trim();
    var sid = document.getElementById("studentId").value.trim();
    var email = document.getElementById("email").value.trim();
    var contact = document.getElementById("contact").value.trim();

    if (!name || !sid || !email || !contact) {
        alert("Please fill all fields");
        return;
    }

    if (/^[a-zA-Z\s]+$/.test(name) == false) {
        alert("Name should only have letters");
        return;
    }

    if (/^[0-9]+$/.test(sid) == false) {
        alert("Student ID should be numbers only");
        return;
    }

    if (email.indexOf("@") == -1 || email.indexOf(".") == -1) {
        alert("Enter a valid email");
        return;
    }

    if (/^[0-9]+$/.test(contact) == false || contact.length < 10) {
        alert("Contact must be numbers and at least 10 digits");
        return;
    }

    var students = JSON.parse(localStorage.getItem("students")) || [];

    if (editIndex == -1) {
        students.push({ name: name, sid: sid, email: email, contact: contact });
    } else {
        students[editIndex] = { name: name, sid: sid, email: email, contact: contact };
        editIndex = -1;
        submitBtn.textContent = "Add";
    }

    localStorage.setItem("students", JSON.stringify(students));
    form.reset();
    showStudents();
});

function showStudents() {
    var students = JSON.parse(localStorage.getItem("students")) || [];
    tableBody.innerHTML = "";

    for (var i = 0; i < students.length; i++) {
        var row = "<tr>";
        row += "<td>" + students[i].name + "</td>";
        row += "<td>" + students[i].sid + "</td>";
        row += "<td>" + students[i].email + "</td>";
        row += "<td>" + students[i].contact + "</td>";
        row += "<td><button class='edit-btn' onclick='editStudent(" + i + ")'>Edit</button> ";
        row += "<button class='delete-btn' onclick='deleteStudent(" + i + ")'>Delete</button></td>";
        row += "</tr>";
        tableBody.innerHTML += row;
    }

    if (students.length > 5) {
        tableContainer.style.overflowY = "scroll";
    } else {
        tableContainer.style.overflowY = "auto";
    }
}

function editStudent(i) {
    var students = JSON.parse(localStorage.getItem("students")) || [];
    document.getElementById("name").value = students[i].name;
    document.getElementById("studentId").value = students[i].sid;
    document.getElementById("email").value = students[i].email;
    document.getElementById("contact").value = students[i].contact;
    editIndex = i;
    submitBtn.textContent = "Update";
}

function deleteStudent(i) {
    if (confirm("Delete this student?")) {
        var students = JSON.parse(localStorage.getItem("students")) || [];
        students.splice(i, 1);
        localStorage.setItem("students", JSON.stringify(students));
        if (editIndex == i) {
            editIndex = -1;
            submitBtn.textContent = "Add";
            form.reset();
        }
        showStudents();
    }
}

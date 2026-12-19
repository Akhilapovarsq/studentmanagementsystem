
let students = JSON.parse(localStorage.getItem("students")) || [];
let editIndex = -1;

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
    let roll = document.getElementById("roll").value;
    let name = document.getElementById("name").value.trim();
    let course = document.getElementById("course").value.trim();
    let marks = document.getElementById("marks").value;

    if (!roll || !name || !course || marks === "") {
        alert("Please fill all fields!");
        return;
    }

    if (Number(marks) < 0 || Number(marks) > 100) {
        alert("Marks must be between 0 and 100!");
        return;
    }

    if (editIndex === -1) {
        if (students.some(s => s.roll === roll)) {
            alert("Roll number already exists!");
            return;
        }

        students.push({ roll, name, course, marks });
        alert("Student Added Successfully!");
    } else {
        students[editIndex] = { roll, name, course, marks };
        editIndex = -1;
        alert("Student Updated Successfully!");
    }

    saveData();
    clearForm();
    displayStudents();
}

function displayStudents() {
    let list = document.getElementById("studentList");
    let search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    students.forEach((s, index) => {
        if (
            s.name.toLowerCase().includes(search) ||
            s.roll.toLowerCase().includes(search)
        ) {
            list.innerHTML += `
                <tr>
                    <td>${s.roll}</td>
                    <td>${s.name}</td>
                    <td>${s.course}</td>
                    <td>${s.marks}</td>
                    <td>
                        <button class="edit"
                        onclick="editStudent(${index})">Edit</button>

                        <button class="delete"
                        onclick="deleteStudent(${index})">Delete</button>
                    </td>
                </tr>
            `;
        }
    });
}

function editStudent(index) {
    let s = students[index];

    document.getElementById("roll").value = s.roll;
    document.getElementById("name").value = s.name;
    document.getElementById("course").value = s.course;
    document.getElementById("marks").value = s.marks;

    editIndex = index;
}

function deleteStudent(index) {
    if (confirm("Are you sure you want to delete?")) {
        students.splice(index, 1);
        saveData();
        displayStudents();
    }
}

function clearForm() {
    document.getElementById("roll").value = "";
    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
    document.getElementById("marks").value = "";
}

displayStudents();

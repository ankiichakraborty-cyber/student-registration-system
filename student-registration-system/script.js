let students = JSON.parse(localStorage.getItem("students")) || [];

// Load on page refresh
displayStudents();

function addStudent() {
    let name = document.getElementById("name").value;
    let id = document.getElementById("studentId").value;
    let email = document.getElementById("email").value;
    let contact = document.getElementById("contact").value;

    // VALIDATION
    if (!name || !id || !email || !contact) {
        alert("All fields are required");
        return;
    }

    if (!/^[A-Za-z ]+$/.test(name)) {
        alert("Name should contain only letters");
        return;
    }

    if (!/^\d+$/.test(id)) {
        alert("ID should be numbers only");
        return;
    }

    if (!/^\d{10,}$/.test(contact)) {
        alert("Contact must be at least 10 digits");
        return;
    }

    let student = { name, id, email, contact };
    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
    clearForm();
}

function displayStudents() {
    let list = document.getElementById("studentList");
    list.innerHTML = "";

    students.forEach((s, index) => {
        list.innerHTML += `
            <div class="student-card">
                <div>
                    <strong>${s.name}</strong><br>
                    ID: ${s.id}<br>
                    ${s.email}<br>
                    ${s.contact}
                </div>
                <div>
                    <button onclick="editStudent(${index})">Edit</button>
                    <button onclick="deleteStudent(${index})">Delete</button>
                </div>
            </div>
        `;
    });
}

function deleteStudent(index) {
    students.splice(index, 1);
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
}

function editStudent(index) {
    let s = students[index];

    document.getElementById("name").value = s.name;
    document.getElementById("studentId").value = s.id;
    document.getElementById("email").value = s.email;
    document.getElementById("contact").value = s.contact;

    deleteStudent(index);
}

function clearForm() {
    document.getElementById("name").value = "";
    document.getElementById("studentId").value = "";
    document.getElementById("email").value = "";
    document.getElementById("contact").value = "";
}

// function validateMobileNum() {
//     const mobileNum = document.getElementById("contact").value;

//     // Check if only numbers
//     if (!/^\d+$/.test(mobileNum)) {
//         alert("Contact number should contain only digits");
//         return;
//     }


    
// }
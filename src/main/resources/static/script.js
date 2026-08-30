const API_URL = "/students";

// ADD STUDENT
function addStudent() {
    const student = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value
    };

    fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    })
    .then(response => response.json())
    .then(data => {
        alert("Student added successfully!");
        getStudents();
    });
}

// GET STUDENTS
function getStudents() {
    fetch(API_URL)
        .then(response => response.json())
        .then(students => {
            let output = "";

            students.forEach(student => {
                output += `
                    <div>
                        ID: ${student.id} |
                        Name: ${student.name} |
                        Email: ${student.email} |
                        Course: ${student.course}

                        <button onclick="deleteStudent(${student.id})">
                            Delete
                        </button>

                        <button onclick="updateStudent(${student.id})">
                            Update
                        </button>
                    </div>
                    <hr>
                `;
            });

            document.getElementById("studentList").innerHTML = output;
        });
}

// DELETE STUDENT
function deleteStudent(id) {
    fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    })
    .then(() => {
        alert("Student deleted!");
        getStudents();
    });
}

// UPDATE STUDENT
function updateStudent(id) {

    const name = prompt("Enter new name:");
    const email = prompt("Enter new email:");
    const course = prompt("Enter new course:");

    const student = {
        name: name,
        email: email,
        course: course
    };

    fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    })
    .then(response => response.json())
    .then(data => {
        alert("Student updated!");
        getStudents();
    });
}
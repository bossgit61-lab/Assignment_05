let students = [];

let editingIndex = -1;


// Selecting Elements

let studentForm = document.getElementById("studentForm");

let studentName = document.getElementById("studentName");

let rollNumber = document.getElementById("rollNumber");

let age = document.getElementById("age");

let course = document.getElementById("course");

let email = document.getElementById("email");

let studentTable = document.getElementById("studentTable");

let studentCounter = document.getElementById("studentCounter");

let emptyMessage = document.getElementById("emptyMessage");

let message = document.getElementById("message");

let searchInput = document.getElementById("searchInput");

let submitBtn = document.getElementById("submitBtn");


// Add Student

studentForm.addEventListener("submit", function (event) {

    event.preventDefault();

    let nameValue = studentName.value.trim();

    let rollValue = rollNumber.value.trim();

    let ageValue = age.value.trim();

    let courseValue = course.value.trim();

    let emailValue = email.value.trim();


    // Empty Fields

    if (
        nameValue === "" ||
        rollValue === "" ||
        ageValue === "" ||
        courseValue === "" ||
        emailValue === ""
    ) {

        message.textContent = "Please fill all fields";

        return;
    }


    // Age Validation

    if (ageValue <= 15) {

        message.textContent = "Age must be greater than 15";

        return;
    }


    // Email Validation

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(emailValue)) {

        message.textContent = "Please enter a valid email";

        return;
    }


    // Duplicate Roll Number

    let duplicateRoll = students.find(function (student, index) {

        if (index === editingIndex) {

            return false;
        }

        return student.roll === rollValue;

    });


    if (duplicateRoll) {

        message.textContent = "Roll Number already exists";

        return;
    }


    let student = {

        name: nameValue,

        roll: rollValue,

        age: ageValue,

        course: courseValue,

        email: emailValue

    };


    // Update Student

    if (editingIndex !== -1) {

        students[editingIndex] = student;

        editingIndex = -1;

        submitBtn.textContent = "Add Student";

    }

    else {

        students.push(student);

    }


    studentForm.reset();

    message.textContent = "Student saved successfully";

    displayStudents(students);

});


// Display Students

function displayStudents(studentList) {

    studentTable.innerHTML = "";


    studentList.forEach(function (student) {

        let row = document.createElement("tr");


        let nameCell = document.createElement("td");

        nameCell.textContent = student.name;


        let rollCell = document.createElement("td");

        rollCell.textContent = student.roll;


        let ageCell = document.createElement("td");

        ageCell.textContent = student.age;


        let courseCell = document.createElement("td");

        courseCell.textContent = student.course;


        let emailCell = document.createElement("td");

        emailCell.textContent = student.email;


        let actionCell = document.createElement("td");


        let editButton = document.createElement("button");

        editButton.textContent = "Edit";


        let deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";


        // Edit

        editButton.addEventListener("click", function () {

            let index = students.findIndex(function (item) {

                return item.roll === student.roll;

            });


            studentName.value = student.name;

            rollNumber.value = student.roll;

            age.value = student.age;

            course.value = student.course;

            email.value = student.email;


            editingIndex = index;

            submitBtn.textContent = "Update Student";

        });


        // Delete

        deleteButton.addEventListener("click", function () {

            let confirmDelete = confirm(
                "Are you sure you want to delete this student?"
            );


            if (confirmDelete) {

                let index = students.findIndex(function (item) {

                    return item.roll === student.roll;

                });


                students.splice(index, 1);

                displayStudents(students);

            }

        });


        actionCell.appendChild(editButton);

        actionCell.appendChild(deleteButton);


        row.appendChild(nameCell);

        row.appendChild(rollCell);

        row.appendChild(ageCell);

        row.appendChild(courseCell);

        row.appendChild(emailCell);

        row.appendChild(actionCell);


        studentTable.appendChild(row);

    });


    updateCounter();

}


// Counter

function updateCounter() {

    studentCounter.textContent =
        "Total Students: " + students.length;


    if (students.length === 0) {

        emptyMessage.textContent = "No Students Found";

    }

    else {

        emptyMessage.textContent = "";

    }

}


// Search

searchInput.addEventListener("input", function () {

    let searchValue = searchInput.value.toLowerCase();


    let filteredStudents = students.filter(function (student) {

        return (

            student.name.toLowerCase().includes(searchValue) ||

            student.roll.toLowerCase().includes(searchValue) ||

            student.course.toLowerCase().includes(searchValue)

        );

    });


    displayStudents(filteredStudents);

});


// Sort A-Z

document.getElementById("sortAZ").addEventListener("click", function () {

    students.sort(function (a, b) {

        return a.name.localeCompare(b.name);

    });


    displayStudents(students);

});


// Sort Z-A

document.getElementById("sortZA").addEventListener("click", function () {

    students.sort(function (a, b) {

        return b.name.localeCompare(a.name);

    });


    displayStudents(students);

});


// Dark Mode

let darkModeBtn = document.getElementById("darkModeBtn");


darkModeBtn.addEventListener("click", function () {

    document.body.classList.toggle("dark");

});
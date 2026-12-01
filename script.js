
document.getElementById("studentForm").addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student details
    let name = document.getElementById("studentName").value;
    let usn = document.getElementById("studentUSN").value;
    let email = document.getElementById("studentEmail").value;
    let course = document.getElementById("studentCourse").value;

    // Create a new table row
    let row = document.createElement("tr");

    // Add student details to the row
    row.innerHTML = `
        <td>${name}</td>
        <td>${rollno}</td>
        <td>${email}</td>
        <td>${course}</td>
    `;

    // Display student details
    document.getElementById("studentList").appendChild(row);

    // Clear the form
    document.getElementById("studentForm").reset();

    alert("Student added successfully!");

});

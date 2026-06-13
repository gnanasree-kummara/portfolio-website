let totalStudents = 0;

function addStudent() {

    let name = document.getElementById("studentName").value.trim();

    if(name === ""){
        alert("Please enter a student name");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        <span>${name}</span>
        <button class="delete-btn"
                onclick="deleteStudent(this)">
            Delete
        </button>
    `;

    document.getElementById("studentList")
            .appendChild(li);

    totalStudents++;
    updateCount();

    document.getElementById("studentName").value = "";
}

function deleteStudent(button){

    button.parentElement.remove();

    totalStudents--;
    updateCount();
}

function updateCount(){

    document.getElementById("count").innerHTML =
        totalStudents;
}

function searchStudent(){

    let input =
        document.getElementById("searchBox")
        .value
        .toLowerCase();

    let students =
        document.querySelectorAll("#studentList li");

    students.forEach(student => {

        let name =
            student.innerText.toLowerCase();

        if(name.includes(input)){
            student.style.display = "flex";
        }
        else{
            student.style.display = "none";
        }
    });
}
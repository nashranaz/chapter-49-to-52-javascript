//problem 1

function displayData(e) {
  e.preventDefault(); 

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let pass = document.getElementById("pass").value;

  document.getElementById("output").innerHTML =
    "<h3>Submitted Data:</h3>" +
    "Name: " + name + "<br>" +
    "Email: " + email + "<br>" +
    "Password: " + pass;
}

document.getElementById("signupForm").addEventListener("submit", displayData);

//problem 2

function toggleRead() {
  let short = document.getElementById("shortText");
  let full = document.getElementById("fullText");
  let btn = event.target;

  if(full.style.display === "none") {
    short.style.display = "none";
    full.style.display = "block";
    btn.innerHTML = "Read less";
  } else {
    short.style.display = "block";
    full.style.display = "none";
    btn.innerHTML = "Read more";
  }
}

//problem 3

let currentRow = null;

function addStudent() {
  let name = document.getElementById("sName").value;
  let roll = document.getElementById("sRoll").value;

  if(name === "" || roll === "") {
    alert("Please fill both fields");
    return;
  }

  let table = document.getElementById("studentTable");
  let newRow = table.insertRow();

  newRow.insertCell(0).innerHTML = name;
  newRow.insertCell(1).innerHTML = roll;
  newRow.insertCell(2).innerHTML =
    '<button onclick="deleteRow(this)">Delete</button> ' +
    '<button onclick="editRow(this)">Edit</button>';

  document.getElementById("sName").value = "";
  document.getElementById("sRoll").value = "";
}

function deleteRow(btn) {
  let row = btn.parentNode.parentNode;
  row.remove();
}

function editRow(btn) {
  currentRow = btn.parentNode.parentNode;
  document.getElementById("editName").value = currentRow.cells[0].innerHTML;
  document.getElementById("editRoll").value = currentRow.cells[1].innerHTML;
  document.getElementById("editForm").style.display = "block";
}

function saveEdit() {
  currentRow.cells[0].innerHTML = document.getElementById("editName").value;
  currentRow.cells[1].innerHTML = document.getElementById("editRoll").value;
  document.getElementById("editForm").style.display = "none";
}

function cancelEdit() {
  document.getElementById("editForm").style.display = "none";
}
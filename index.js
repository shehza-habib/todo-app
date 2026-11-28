
let head = document.getElementById("main_head");
let input = document.getElementById("text_input");
let btn = document.getElementById("btn");
let ul = document.getElementById("list");
let msg = document.getElementById("msg");

function addtsk() {

    // VALIDATION CHECK
    let text = input.value;

    if (text.trim() === "") {
        msg.textContent = "Please enter a valid task!";
        return;
    }

    msg.textContent = "";

    // Create li
    let li = document.createElement("li");

    // Create separate task text
    let taskText = document.createElement("span");
    taskText.textContent = text;

    li.appendChild(taskText);

    // Create Edit button
    let editbtn = document.createElement("button");
    editbtn.textContent = "Edit";
    editbtn.classList.add("edit-btn");

    li.appendChild(editbtn);

    // Edit functionality
    editbtn.addEventListener("click", function () {
        taskText.contentEditable = "true";
        taskText.focus();
    });

    // Create Delete button
    let delbtn = document.createElement("button");
    delbtn.textContent = "Delete";
    delbtn.classList.add("delete-btn");

    li.appendChild(delbtn);

    // Delete functionality
    delbtn.addEventListener("click", function () {
        li.remove();
    });

    // Add task to list
    ul.appendChild(li);

    // Clear input
    input.value = "";
}

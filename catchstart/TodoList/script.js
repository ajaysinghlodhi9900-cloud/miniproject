
let taskInput = document.querySelector("#task");
let addBtn = document.querySelector("#button");
let taskList = document.querySelector("#taskList");

addBtn.addEventListener("click", function () {

    let text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    // Create task text
    let span = document.createElement("span");
    span.textContent = text;

    // Create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // Delete task when button is clicked
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });

    // Add elements inside li
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add li inside ul
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
    taskInput.focus();

});

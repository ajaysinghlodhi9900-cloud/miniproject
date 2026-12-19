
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
    
li.classList.toggle("completed");
    //create task using checkbox

    let checkbox =document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.textContent = text; 


checkbox.addEventListener("change", function () {
    li.classList.toggle("completed");
});
   //create delete button
   let EditBtn =document.createElement("button");
   EditBtn.textContent = "Edit";
   EditBtn.style.backgroundColor="greenyellow";

    // Create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    // Delete task when button is clicked
    deleteBtn.addEventListener("click", function () {
        li.remove();
    });
    //edit task when button is clicked
   EditBtn.addEventListener("click", function () {
    let newTask = prompt("Enter your updated task:", span.textContent);
    if (newTask !== null && newTask.trim() !== "") {
        span.textContent = newTask.trim();
    }

});
let allBtn = document.querySelector("#all");
let pendingBtn = document.querySelector("#pending");
let completedBtn = document.querySelector("#completed");
pendingBtn.addEventListener("click",function(){
    let tasks = taskList.querySelectorAll("li");
    tasks.forEach(function(li) {
let checkbox = li.querySelector("input[type='checkbox']");
if(checkbox.checked){
    li.style.display = "none"; // Hide

}
else{
li.style.display = "flex"; // Show
}
});
})
completedBtn.addEventListener("click", function () {
    let tasks = taskList.querySelectorAll("li");

    tasks.forEach(function (li) {
        let checkbox = li.querySelector("input[type='checkbox']");

        if (checkbox.checked) {
            li.style.display = "flex";
        } else {
            li.style.display = "none";
        }
    });
});
allBtn.addEventListener("click", function () {
    let tasks = taskList.querySelectorAll("li");

    tasks.forEach(function (li) {
            li.style.display = "flex";
    });
});
    // Add elements inside li
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    li.appendChild(EditBtn);
    li.style.display = "none";
    li.style.display = "flex";

    // Add li inside ul
    taskList.appendChild(li);

    // Clear input
    taskInput.value = "";
    taskInput.focus();

});

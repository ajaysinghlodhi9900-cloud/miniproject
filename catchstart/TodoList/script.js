
let taskInput = document.querySelector("#task");
let addBtn = document.querySelector("#button");
let taskList = document.querySelector("#taskList");

let allBtn = document.querySelector("#all");
let pendingBtn = document.querySelector("#pending");
let completedBtn = document.querySelector("#completed");

// STEP 1: Load saved tasks when website opens
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

// STEP 2: Save tasks in LocalStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// STEP 3: Display tasks
function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        // Apply filters
        if (currentFilter === "pending" && task.completed) return;
        if (currentFilter === "completed" && !task.completed) return;

        let li = document.createElement("li");

        // Checkbox
        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        // Task text
        let span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            li.classList.add("completed");
        }

        // Checkbox event
        checkbox.addEventListener("change", function() {
            tasks[index].completed = checkbox.checked;
            saveTasks();
            displayTasks();
        });

        // Edit button
        let editBtn = document.createElement("button");
        editBtn.textContent = "Edit";

        editBtn.addEventListener("click", function() {
            let newTask = prompt("Enter updated task:", task.text);

            if (newTask !== null && newTask.trim() !== "") {
                tasks[index].text = newTask.trim();
                saveTasks();
                displayTasks();
            }
        });

        // Delete button
        let deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {
            tasks.splice(index, 1);
            saveTasks();
            displayTasks();
        });

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);
    });
}

// STEP 4: Add new task
addBtn.addEventListener("click", function() {

    let text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    let newTask = {
        id: Date.now(),
        text: text,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    displayTasks();

    taskInput.value = "";
    taskInput.focus();
});

// STEP 5: Filters
allBtn.addEventListener("click", function() {
    currentFilter = "all";
    displayTasks();
});

pendingBtn.addEventListener("click", function() {
    currentFilter = "pending";
    displayTasks();
});

completedBtn.addEventListener("click", function() {
    currentFilter = "completed";
    displayTasks();
});

// STEP 6: Display saved tasks when page loads
displayTasks();

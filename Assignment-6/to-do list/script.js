
let taskInput = document.getElementById("taskInput");

let addBtn = document.getElementById("addBtn");

let taskList = document.getElementById("taskList");

let total = document.getElementById("total");

let completed = document.getElementById("completed");


function addTask() {

    let task = taskInput.value.trim();

    if (task === "") {

        alert("Please enter a task!");

        return;

    }

    let li = document.createElement("li");

    let taskDiv = document.createElement("div");

    taskDiv.className = "task";

    let checkbox = document.createElement("input");

    checkbox.type = "checkbox";

    let span = document.createElement("span");

    span.innerText = task;

    checkbox.addEventListener("change", function() {

        if (checkbox.checked) {

            span.classList.add("completed");

        }
        else {

            span.classList.remove("completed");

        }

        updateCount();

    });

    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "Delete";

    deleteBtn.className = "deleteBtn";

    deleteBtn.addEventListener("click", function() {

        li.remove();

        updateCount();

    });

    taskDiv.appendChild(checkbox);

    taskDiv.appendChild(span);

    li.appendChild(taskDiv);

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    taskInput.value = "";

    updateCount();

}


function updateCount() {

    let tasks = taskList.children;

    let totalTasks = tasks.length;

    let completedTasks = 0;

    for (let i = 0; i < tasks.length; i++) {

        let checkbox = tasks[i].querySelector(
            "input[type='checkbox']"
        );

        if (checkbox.checked) {

            completedTasks++;

        }

    }

    total.innerText = totalTasks;

    completed.innerText = completedTasks;

}


addBtn.addEventListener("click", addTask);


taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        addTask();

    }

});

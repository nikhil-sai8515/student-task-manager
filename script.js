

function updateStats() {
    const tasks = document.querySelectorAll("#taskList li");
    const completed = document.querySelectorAll("#taskList li.completed");

    const total = tasks.length;
    const completedCount = completed.length;
    const pending = total - completedCount;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completedCount;
    document.getElementById("pendingTasks").textContent = pending;

    const percentage = total === 0
        ? 0
        : Math.round((completedCount / total) * 100);

    document.getElementById("progressText").textContent = percentage + "%";
    document.getElementById("progressBar").style.width = percentage + "%";
}


function saveTasks() {
    const tasks = [];

    document.querySelectorAll("#taskList li").forEach(li => {
        tasks.push({
            text: li.querySelector("span").textContent,
            completed: li.classList.contains("completed")
        });
    });

    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function createTask(taskText, completed = false) {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;

    if (completed) {
        li.classList.add("completed");
    }

    span.onclick = function () {
        li.classList.toggle("completed");
        saveTasks();
        updateStats();
    };

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.onclick = function () {
        li.remove();
        saveTasks();
        updateStats();
    };

    li.appendChild(span);
    li.appendChild(deleteButton);

    document.getElementById("taskList").appendChild(li);
}

function addTask() {
    const input = document.getElementById("taskInput");
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    createTask(taskText);
    saveTasks();
    updateStats();
    input.value = "";
}

function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem("tasks")) || [];

    savedTasks.forEach(task => {
        createTask(task.text, task.completed);
    });

    updateStats();
}

loadTasks();

function clearAllTasks() {
    const confirmDelete = confirm("Are you sure you want to delete all tasks?");

    if (confirmDelete) {
        document.getElementById("taskList").innerHTML = "";

        localStorage.removeItem("tasks");

        updateStats();
    }
}

let currentFilter = "all";

function filterTasks(filter) {
    currentFilter = filter;

    const tasks = document.querySelectorAll("#taskList li");

    tasks.forEach(task => {
        const isCompleted = task.classList.contains("completed");

        if (filter === "all") {
            task.style.display = "flex";
        } 
        else if (filter === "completed") {
            task.style.display = isCompleted ? "flex" : "none";
        } 
        else if (filter === "pending") {
            task.style.display = isCompleted ? "none" : "flex";
        }
    });

    document.querySelectorAll(".filter-btn").forEach(button => {
        button.classList.remove("active");
    });

    document.querySelectorAll(".filter-btn").forEach(button => {
        if (button.textContent.trim().toLowerCase() === filter) {
            button.classList.add("active");
        }
    });
}



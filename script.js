
let tasks = [];
let currentFilter = "all";

const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;
    const pending = total - completed;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = pending;

    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);

    document.getElementById("progressText").textContent = percentage + "%";
    document.getElementById("progressBar").style.width = percentage + "%";
}

function renderTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "completed") return task.completed;
        if (currentFilter === "pending") return !task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.textContent = task.text;

        span.addEventListener("click", () => {
            toggleTask(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.type = "button";

        deleteButton.addEventListener("click", () => {
            deleteTask(task.id);
        });

        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);
    });

    emptyState.style.display = filteredTasks.length === 0 ? "block" : "none";

    if (tasks.length === 0) {
        emptyState.querySelector("h3").textContent = "No tasks yet!";
        emptyState.querySelector("p").textContent =
            "Add your first task and get productive.";
    } else if (filteredTasks.length === 0) {
        emptyState.querySelector("h3").textContent = "Nothing to show!";
        emptyState.querySelector("p").textContent =
            "There are no tasks in this category.";
    }

    updateStats();
}

function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        taskInput.focus();
        return;
    }

    tasks.push({
        id: Date.now().toString() + Math.random().toString(16).slice(2),
        text: text,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    renderTasks();
    taskInput.focus();
}

function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return { ...task, completed: !task.completed };
        }
        return task;
    });

    saveTasks();
    renderTasks();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}

function clearAllTasks() {
    if (tasks.length === 0) {
        alert("There are no tasks to clear!");
        return;
    }

    const confirmDelete = confirm(
        "Are you sure you want to delete all tasks?"
    );

    if (confirmDelete) {
        tasks = [];
        saveTasks();
        renderTasks();
    }
}

function filterTasks(filter) {
    currentFilter = filter;

    document.querySelectorAll(".filter-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.filter === filter
        );
    });

    renderTasks();
}

function loadTasks() {
    try {
        const savedTasks = JSON.parse(localStorage.getItem("tasks"));

        if (Array.isArray(savedTasks)) {
            tasks = savedTasks.filter(task =>
                task &&
                typeof task.id === "string" &&
                typeof task.text === "string" &&
                typeof task.completed === "boolean"
            );
        }
    } catch (error) {
        tasks = [];
    }

    renderTasks();
}

document.getElementById("addTaskBtn").addEventListener("click", addTask);

taskInput.addEventListener("keydown", event => {
    if (event.key === "Enter") {
        addTask();
    }
});

document.getElementById("clearAllBtn").addEventListener(
    "click",
    clearAllTasks
);

document.querySelectorAll(".filter-btn").forEach(button => {
    button.addEventListener("click", () => {
        filterTasks(button.dataset.filter);
    });
});

loadTasks();


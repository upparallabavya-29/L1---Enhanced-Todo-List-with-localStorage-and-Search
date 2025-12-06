let tasks = [];

window.onload = function () {
    let savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {
        tasks = JSON.parse(savedTasks);
    }

    renderTasks();
};

document.getElementById("addBtn").addEventListener("click", function () {
    let taskText = document.getElementById("taskInput").value.trim();

    if (taskText === "") {
        alert("Please enter a task");
        return;
    }

    let newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();

    document.getElementById("taskInput").value = "";
});


document.getElementById("searchInput").addEventListener("input", function () {
    renderTasks(this.value.toLowerCase());
});

function renderTasks(searchText = "") {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks
        .filter(task => task.text.toLowerCase().includes(searchText))
        .forEach(task => {
            let li = document.createElement("li");

            let taskText = document.createElement("span");
            taskText.textContent = task.text;

            if (task.completed) {
                taskText.classList.add("completed");
            }
            let completeBtn = document.createElement("button");
            completeBtn.textContent = task.completed ? "Undo" : "Complete";
            completeBtn.style.marginRight = "10px";
            completeBtn.onclick = () => toggleTask(task.id);

    
            let deleteBtn = document.createElement("button");
            deleteBtn.textContent = "Delete";
            deleteBtn.style.color = "white";
            deleteBtn.style.background = "red";
            deleteBtn.style.border = "none";
            deleteBtn.style.padding = "5px 10px";
            deleteBtn.style.borderRadius = "5px";
            deleteBtn.onclick = () => deleteTask(task.id);

            li.appendChild(taskText);
            li.appendChild(completeBtn);
            li.appendChild(deleteBtn);

            list.appendChild(li);
        });
}

function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            task.completed = !task.completed;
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

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

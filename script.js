const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// 1. Add Task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item (li)
    const li = document.createElement("li");

    // Create text span
    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskText;

    // Create button container
    const btnGroup = document.createElement("div");
    btnGroup.className = "btn-group";

    // 2. Edit Button Logic
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";
    editBtn.onclick = function () {
        const newText = prompt("Edit your task:", span.textContent);
        if (newText !== null && newText.trim() !== "") {
            span.textContent = newText.trim();
        }
    };

    // 3. Delete Button Logic
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = function () {
        taskList.removeChild(li);
    };

    // Assemble elements
    btnGroup.appendChild(editBtn);
    btnGroup.appendChild(deleteBtn);
    li.appendChild(span);
    li.appendChild(btnGroup);
    taskList.appendChild(li);

    // Clear input field
    taskInput.value = "";
}

// Event Listeners
addBtn.addEventListener("click", addTask);

// Allow pressing "Enter" key to add task
taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

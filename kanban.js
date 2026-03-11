
let tasks = JSON.parse(localStorage.getItem('tasks')) || [
    { id: 'task-1', content: 'GIT Setup', status: 'todo' },
    { id: 'task-2', content: 'Kanban board', status: 'inprogress' },
    { id: 'task-3', content: 'Cook Spaghetti 🍝', status: 'done' }
];


const columnColors = {
    'todo': '#e8e0c0',
    'inprogress': '#ddc99a',
    'done': '#b8ccb0'
};

document.addEventListener("DOMContentLoaded", function () {
    render();
});

// Save and redraw
function update() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    render();
}

// Wipes and redraws the entire board
function render() {
    const columns = ['todo', 'inprogress', 'done'];
    columns.forEach(function (columnId) {
        const column = document.getElementById(columnId);
        column.querySelector('.task-container').innerHTML = '';
        tasks.forEach(function (task) {
            if (task.status === columnId) {
                column.querySelector('.task-container').appendChild(
                    createTaskElement(task.content, task.id, task.status)
                );
            }
        });
    });
}

// Creates a single task card
function createTaskElement(content, id, status) {
    const task = document.createElement("div");
    task.id = id;
    task.className = "task";
    task.draggable = true;
    task.innerHTML = `
        <span class="task-dot" style="background-color: ${columnColors[status]}"></span>
        <span class="task-content">${content}</span>
        <span class="delete-btn" onclick="deleteTask('${id}')">✖</span>
    `;
    task.addEventListener("dragstart", drag);
    return task;
}

// Delete
function deleteTask(taskId) {
    tasks = tasks.filter(function (task) {return task.id !== taskId;});
    update();
}

// Add
function addTask(columnId) {
    const title = prompt('Enter task name:');
    if (title && title.trim() !== "") {
        tasks.push({ id: "task-" + Date.now(), content: title.trim(), status: columnId });
        update();
    }
}

// Move
function updateTaskStatus(taskId, newStatus) {
    tasks = tasks.map(function (task) {
        return task.id === taskId ? { task, status: newStatus } : task;
    });
    update();
}

// Drag and drop
function drag(event) {
    event.dataTransfer.setData("text/plain", event.target.id);
}

function allowDrop(event) {
    event.preventDefault();
}

function drop(event, columnId) {
    event.preventDefault();
    const data = event.dataTransfer.getData("text/plain");
    if (data) {
        updateTaskStatus(data, columnId);
    }
}

// Search
document.getElementById('search-header-input').addEventListener('input', function () {
    const query = this.value.toLowerCase();
    document.querySelectorAll('.task').forEach(function (task) {
        const content = task.querySelector('.task-content').textContent.toLowerCase();
        task.style.display = content.includes(query) ? 'flex' : 'none';
    });
});
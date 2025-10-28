const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

addTaskBtn.addEventListener('click', addTask);

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement('li');

    const taskDiv = document.createElement('div');
    taskDiv.classList.add('task');

    const circle = document.createElement('div');
    circle.classList.add('circle');

    const span = document.createElement('span');
    span.textContent = taskText;

    circle.addEventListener('click', () => {
        circle.classList.toggle('checked');
        li.classList.toggle('completed');
    });

    taskDiv.appendChild(circle);
    taskDiv.appendChild(span);

    const deleteBtn = document.createElement('i');
    deleteBtn.className = 'bi bi-x delete';
    deleteBtn.addEventListener('click', () => li.remove());

    li.appendChild(taskDiv);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    taskInput.value = "";
}

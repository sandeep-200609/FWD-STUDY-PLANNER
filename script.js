let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
  const taskName = document.getElementById("taskName").value;
  const taskDeadline = document.getElementById("taskDeadline").value;

  if (taskName === "") {
    alert("Enter a task!");
    return;
  }

  const task = { name: taskName, deadline: taskDeadline, completed: false };
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  document.getElementById("taskName").value = "";
  document.getElementById("taskDeadline").value = "";
  
  displayTasks();
}

function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  displayTasks();
}

function displayTasks() {
  const taskList = document.getElementById("taskList");
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    let li = document.createElement("li");
    li.innerHTML = `
      <span class="${task.completed ? 'completed' : ''}">
        ${task.name} ${task.deadline ? " (📅 " + task.deadline + ")" : ""}
      </span>
      <div>
        <button onclick="toggleTask(${index})">${task.completed ? 'Undo' : 'Done'}</button>
        <button onclick="deleteTask(${index})" style="background:red;">X</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  updateProgress();
}

function updateProgress() {
  let completedTasks = tasks.filter(t => t.completed).length;
  let percent = tasks.length ? (completedTasks / tasks.length) * 100 : 0;
  document.getElementById("progress").style.width = percent + "%";
  document.getElementById("progressPercent").innerText = Math.round(percent) + "%";
}

displayTasks();
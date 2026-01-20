const taskInput = document.getElementById("new-task");
const addButton = document.getElementById("add-task");
const taskList = document.getElementById("task-list");

function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText !== "") {
    const li = document.createElement("li");

    const span = document.createElement("span");
    span.textContent = taskText;


    li.appendChild(span);
    taskList.appendChild(li);
    taskInput.value = "";

    const deleteButton = document.createElement("button");
    deleteButton.innerHTML = '<i class="bi bi-trash3"></i>';
    deleteButton.onclick = function(){
      taskList.removeChild(li);
    }

    li.appendChild(deleteButton);

  }
}

addButton.addEventListener("click", addTask);
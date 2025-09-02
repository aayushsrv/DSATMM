// Add task
function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskDate = document.getElementById("taskDate").value;
  let taskTime = document.getElementById("taskTime").value;
  let taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Combine date and time
  let taskDateTime = taskDate && taskTime ? new Date(`${taskDate}T${taskTime}`) : null;
  let now = new Date();

  let taskStatus = "pending";
  if (taskDateTime && taskDateTime > now) {
    taskStatus = "upcoming";
  }

  let listId = taskStatus === "pending" ? "pendingList" : "upcomingList";
  let list = document.getElementById(listId);

  let li = document.createElement("li");
  li.classList.add(taskStatus);
  li.innerHTML = `
    ${taskText} ${taskDateTime ? `(${taskDate} ${taskTime})` : ""}
    <div class="task-buttons">
      <button class="edit" onclick="editTask(this)">✏ Edit</button>
      <button class="done" onclick="markDone(this)">✔ Done</button>
    </div>
  `;
  list.appendChild(li);

  // Reset input
  taskInput.value = "";
  document.getElementById("taskDate").value = "";
  document.getElementById("taskTime").value = "";
}

// Mark task as done
function markDone(button) {
  let li = button.closest("li");
  li.classList.remove("pending", "upcoming");
  li.classList.add("completed");
  li.querySelector(".task-buttons").remove();
  document.getElementById("completedList").appendChild(li);
}

// Edit task
function editTask(button) {
  let li = button.closest("li");
  let oldText = li.childNodes[0].textContent.trim();
  let newText = prompt("Edit your task:", oldText);
  if (newText) {
    li.childNodes[0].textContent = newText;
  }
}

// Toggle lists
function toggleList(listId) {
  let list = document.getElementById(listId);
  list.classList.toggle("hidden");
}

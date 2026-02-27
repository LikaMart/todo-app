const taskInput = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const themeBtn = document.querySelector("#themeBtn");

function addTask() {
  let taskText = taskInput.value.trim();

  if (taskText === "") {
    return;
  }

  let li = document.createElement("li");
  li.textContent = taskText;

  // delete button
  let deleteBtn = document.createElement("button");
  deleteBtn.textContent = "წაშლა";

  // წაშლის ღილაკზე დაჭერისას მხოლოდ წაშლა მოხდეს
  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // არ გადართოს completed კლასს
    li.remove();
  });

  li.appendChild(deleteBtn);

  // completed task logic
  li.addEventListener("click", () => li.classList.toggle("completed"));

  taskList.appendChild(li);
  taskInput.value = "";
}

// ღილაკით დავალების დამატება
addBtn.addEventListener("click", addTask);

// Enter ღილაკით დავალების დამატება
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

// Theme toggle ღილაკი
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
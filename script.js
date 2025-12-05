const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
    const taskText = input.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");

    li.innerHTML = `
        <span class="task-text">${taskText}</span>
        <button class="deleteBtn">Delete</button>
    `;

    li.addEventListener("click", function (e) {
        if (e.target.classList.contains("deleteBtn")) return;
        li.classList.toggle("completed");
    });

    li.querySelector(".deleteBtn").addEventListener("click", function () {
        li.remove();
    });

    taskList.appendChild(li);

    input.value = "";
}

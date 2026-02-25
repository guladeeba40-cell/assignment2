let todos = [];

const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");

addBtn.addEventListener("click", addTodo);

function addTodo() {
    const todoText = input.value.trim();   // ✅ fixed

    if (todoText) {
        todos.push({ text: todoText, completed: false });   // ✅ fixed
        input.value = "";
        renderTodos();
    }
}

function renderTodos() {
    todoList.innerHTML = "";

    todos.forEach((todo, index) => {   // ✅ fixed

        const li = document.createElement("li");
        li.textContent = todo.text;    // ✅ fixed
        li.className = todo.completed ? "completed" : "";

        li.addEventListener("click", () => toggleCompleted(index));

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", (e) => {
            e.stopPropagation();   // prevent toggle when deleting
            deleteTodo(index);
        });

        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });
}

function toggleCompleted(index) {
    todos[index].completed = !todos[index].completed;  // ✅ fixed
    renderTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    renderTodos();
}
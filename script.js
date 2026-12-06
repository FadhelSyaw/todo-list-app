const form = document.querySelector("#todo-form");
const input = document.querySelector("#todo-input");
const list = document.querySelector("#todo-list");
const message = document.querySelector("#message");

// Menyimpan data tugas
let todos = JSON.parse(localStorage.getItem("todos")) || [];

// Fungsi menyimpan data
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Menampilkan daftar tugas
function renderTodos() {
    list.innerHTML = "";

    todos.forEach((todo) => {
        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = todo.completed;

        const span = document.createElement("span");
        span.textContent = todo.text;

        if (todo.completed) {
            span.classList.add("completed");
        }

        // Menandai tugas selesai
        checkbox.addEventListener("change", () => {
            todo.completed = checkbox.checked;
            saveTodos();
            renderTodos();
        });

        // Tombol hapus
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Hapus";

        deleteButton.addEventListener("click", () => {
            todos = todos.filter(item => item.id !== todo.id);
            saveTodos();
            renderTodos();
        });

        li.append(checkbox, span, deleteButton);
        list.appendChild(li);
    });
}

// Menambahkan tugas
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const task = input.value.trim();

    // Validasi input kosong
    if (task === "") {
        message.textContent = "Tugas tidak boleh kosong!";
        return;
    }

    message.textContent = "";

    const newTodo = {
        id: Date.now(),
        text: task,
        completed: false
    };

    todos.push(newTodo);

    saveTodos();
    renderTodos();

    input.value = "";
});

// Menghilangkan pesan ketika mengetik
input.addEventListener("input", () => {
    message.textContent = "";
});

// Menampilkan data saat halaman dibuka
renderTodos();
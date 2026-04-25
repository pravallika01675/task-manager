const API = "http://localhost:3000";

function loadTasks() {
    fetch(`${API}/tasks`)
    .then(res => res.json())
    .then(data => {
        const list = document.getElementById("list");
        list.innerHTML = "";

        data.forEach(t => {
            const li = document.createElement("li");
            li.innerHTML = `${t.text}
            <button onclick="deleteTask(${t.id})">X</button>`;
            list.appendChild(li);
        });
    });
}

function addTask() {
    const input = document.getElementById("taskInput");

    fetch(`${API}/tasks`, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({text: input.value})
    }).then(() => {
        input.value = "";
        loadTasks();
    });
}

function deleteTask(id) {
    fetch(`${API}/tasks/${id}`, {method: "DELETE"})
    .then(loadTasks);
}

loadTasks();

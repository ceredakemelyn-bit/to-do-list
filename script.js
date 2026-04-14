// =====================
// DADOS
// =====================
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// =====================
// LOGIN
// =====================
function login() {
  const name = document.getElementById("username").value;
  if (!name) return alert("Digite seu nome");

  localStorage.setItem("user", name);
  startApp();
}

function startApp() {
  const name = localStorage.getItem("user");

  if (name) {
    document.getElementById("loginScreen").style.display = "none";
    document.getElementById("app").style.display = "block";
    document.getElementById("welcome").textContent = "Olá, " + name;
  }
}

// =====================
// SALVAR
// =====================
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// =====================
// ADICIONAR TAREFA
// =====================
function addTask() {
  const text = document.getElementById("taskInput").value;
  const date = document.getElementById("dateTime").value;
  const priority = document.getElementById("priority").value;

  if (!text) {
    alert("Digite uma tarefa!");
    return;
  }

  const task = {
    id: Date.now(),
    text,
    date,
    priority,
    color: "#ffffff",
    status: "todo"
  };

  tasks.push(task);
  save();
  render();

  document.getElementById("taskInput").value = "";
}

// =====================
// MOVER TAREFA
// =====================
function moveTask(id) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      if (task.status === "todo") {
        task.status = "doing";
      } else if (task.status === "doing") {
        task.status = "done";
        notify(task.text);
      }
    }
    return task;
  });

  save();
  render();
}

// =====================
// DELETAR
// =====================
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  save();
  render();
}

// =====================
// MUDAR COR
// =====================
function changeColor(id, color) {
  tasks = tasks.map(task => {
    if (task.id === id) {
      task.color = color;
    }
    return task;
  });

  save();
  render();
}

// =====================
// RENDER
// =====================
function render() {
  const todo = document.getElementById("todo");
  const doing = document.getElementById("doing");
  const done = document.getElementById("done");

  todo.innerHTML = "";
  doing.innerHTML = "";
  done.innerHTML = "";

  const filter = document.getElementById("filter").value;

  tasks.forEach(task => {
    if (filter !== "todas" && task.priority !== filter) return;

    const li = document.createElement("li");
    li.classList.add(task.priority);
    li.style.background = task.color;

    li.innerHTML = `
      <div>
        <strong>${task.text}</strong><br>
        <small>${task.date || ""}</small>
      </div>
    `;

    const actions = document.createElement("div");

    // MOVER
    const moveBtn = document.createElement("button");
    moveBtn.textContent = "➡";
    moveBtn.onclick = () => moveTask(task.id);

    // DELETAR
    const delBtn = document.createElement("button");
    delBtn.textContent = "🗑";
    delBtn.onclick = () => deleteTask(task.id);

    // BOTÃO COR (NOVO)
    const colorBtn = document.createElement("button");
    colorBtn.textContent = "Cor";
    colorBtn.style.background = "#ddd";

    const colorInput = document.createElement("input");
    colorInput.type = "color";
    colorInput.style.display = "none";

    colorBtn.onclick = () => colorInput.click();

    colorInput.oninput = (e) => {
      changeColor(task.id, e.target.value);
    };

    actions.appendChild(moveBtn);
    actions.appendChild(delBtn);
    actions.appendChild(colorBtn);
    actions.appendChild(colorInput);

    li.appendChild(actions);

    if (task.status === "todo") {
      todo.appendChild(li);
    } else if (task.status === "doing") {
      doing.appendChild(li);
    } else {
      done.appendChild(li);
    }
  });
}

// =====================
// NOTIFICAÇÃO
// =====================
function notify(text) {
  if ("Notification" in window && Notification.permission === "granted") {
    new Notification("Tarefa concluída!", {
      body: text
    });
  }
}

// pedir permissão
if ("Notification" in window) {
  Notification.requestPermission();
}

// =====================
// INICIAR
// =====================
startApp();
render();
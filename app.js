// --- Helperji za LocalStorage ---
const LS_KEYS = {
  todos: "demo_todos_v1",
  theme: "demo_theme_v1",
};

function loadTodos() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEYS.todos)) ?? [];
  } catch {
    return [];
  }
}
function saveTodos(todos) {
  localStorage.setItem(LS_KEYS.todos, JSON.stringify(todos));
}

function loadTheme() {
  return localStorage.getItem(LS_KEYS.theme) || "dark";
}
function setTheme(theme) {
  document.documentElement.dataset.theme = theme === "light" ? "light" : "dark";
  localStorage.setItem(LS_KEYS.theme, theme);
  // posodobi label na gumbu
  const btn = document.getElementById("btnTheme");
  const isLight = theme === "light";
  btn.textContent = isLight ? "☀️ Svetla tema" : "🌙 Temna tema";
  btn.setAttribute("aria-pressed", String(isLight));
}

// --- UI elementi ---
const btnHello = document.getElementById("btnHello");
const btnTheme = document.getElementById("btnTheme");
const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

let todos = loadTodos();

// --- Render ---
function renderTodos() {
  todoList.innerHTML = "";
  if (todos.length === 0) {
    const li = document.createElement("li");
    li.className = "item";
    li.innerHTML = `<span class="muted">Ni opravil. Dodaj eno zgoraj 👆</span>`;
    todoList.appendChild(li);
    return;
  }

  for (const t of todos) {
    const li = document.createElement("li");
    li.className = "item";

    const left = document.createElement("span");
    left.textContent = t.text;

    const del = document.createElement("button");
    del.textContent = "Izbriši";
    del.addEventListener("click", () => {
      todos = todos.filter(x => x.id !== t.id);
      saveTodos(todos);
      renderTodos();
    });

    li.append(left, del);
    todoList.appendChild(li);
  }
}

// --- Eventi ---
btnHello.addEventListener("click", () => {
  const now = new Date().toLocaleString("sl-SI");
  alert(`Živjo! 👋\nČas: ${now}`);
});

btnTheme.addEventListener("click", () => {
  const current = loadTheme();
  setTheme(current === "light" ? "dark" : "light");
});

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;

  todos.unshift({ id: crypto.randomUUID(), text });
  todoInput.value = "";
  saveTodos(todos);
  renderTodos();
});

// --- init ---
setTheme(loadTheme());
renderTodos();

// main.js
// Hafssa's To-Do — created fully with DOM methods, Tailwind classes, localStorage persistence,
// toggle complete, remove, edit on double-click, simple filters and counter.

const STORAGE_KEY = "Hafssa_todos_v1";

// root app div
const app = document.getElementById("app");

// create main container
const container = document.createElement("div");
container.className = "max-w-xl w-full mx-auto mt-8 p-6 bg-white rounded-2xl shadow-lg ring-1 ring-amber-100";

// Header row (title + small subtitle)
const header = document.createElement("div");
header.className = "mb-4";

const title = document.createElement("h1");
title.textContent = "Hafssa's To-Do";
title.className = "text-2xl md:text-3xl font-extrabold text-emerald-700";

const subtitle = document.createElement("p");
subtitle.textContent = "Simple, fast, and persistent — inspired by a modern to-do app.";
subtitle.className = "text-sm text-amber-600/80 mt-1";

header.appendChild(title);
header.appendChild(subtitle);

// input row
const inputRow = document.createElement("div");
inputRow.className = "flex items-center gap-2 mt-4 mb-4";

const input = document.createElement("input");
input.type = "text";
input.placeholder = "Add a task and press Add (or Enter)…";
input.className = "flex-1 border border-amber-200 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-emerald-200";

// add button
const addBtn = document.createElement("button");
addBtn.textContent = "Add";
addBtn.className = "ml-2 px-4 py-2 rounded-xl bg-emerald-600 text-white font-medium hover:bg-emerald-700 active:scale-[.99] transition";

// control row (filters + clear completed)
const controls = document.createElement("div");
controls.className = "flex items-center justify-between mb-4 gap-2 flex-wrap";

// filters group
const filters = document.createElement("div");
filters.className = "flex items-center gap-2";

// create filter buttons: All / Active / Completed
const filterButtons = ["All", "Active", "Completed"].map(name => {
  const b = document.createElement("button");
  b.textContent = name;
  b.dataset.filter = name.toLowerCase();
  b.className = "px-3 py-1 rounded-lg text-sm border border-amber-100 bg-amber-50 hover:bg-amber-100";
  return b;
});

// counter
const counter = document.createElement("div");
counter.className = "text-sm text-slate-600";

// clear completed button
const clearCompletedBtn = document.createElement("button");
clearCompletedBtn.textContent = "Clear completed";
clearCompletedBtn.className = "text-sm px-3 py-1 rounded-lg bg-rose-500 text-white hover:bg-rose-600";

// list
const list = document.createElement("ul");
list.className = "space-y-2";

controls.appendChild(filters);
controls.appendChild(counter);
controls.appendChild(clearCompletedBtn);

// footer small hint
const hint = document.createElement("p");
hint.className = "text-xs text-slate-400 mt-3";
hint.textContent = "Tip: click task to toggle complete • double-click text to edit";

// assemble DOM
filterButtons.forEach(b => filters.appendChild(b));
inputRow.appendChild(input);
inputRow.appendChild(addBtn);

container.appendChild(header);
container.appendChild(inputRow);
container.appendChild(controls);
container.appendChild(list);
container.appendChild(hint);
app.appendChild(container);

// State
let todos = []; // { id, text, completed }
let currentFilter = "all";

// Utilities
const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
const load = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try { return JSON.parse(raw); } catch { return []; }
};
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,6);

// Rendering
function render() {
  // clear list
  list.innerHTML = "";

  // apply filter
  const filtered = todos.filter(t => {
    if (currentFilter === "active") return !t.completed;
    if (currentFilter === "completed") return t.completed;
    return true;
  });

  filtered.forEach(todo => {
    const li = document.createElement("li");
    li.className = "flex items-center justify-between px-4 py-2 bg-amber-50 rounded-xl border border-amber-100";

    const left = document.createElement("div");
    left.className = "flex items-center gap-3";

    // checkbox (custom)
    const checkbox = document.createElement("button");
    checkbox.className = "w-6 h-6 rounded-md flex items-center justify-center border";
    checkbox.innerHTML = todo.completed ? "✓" : "";
    checkbox.title = "Toggle complete";

    // text span (editable)
    const span = document.createElement("span");
    span.textContent = todo.text;
    span.className = "text-slate-800";
    span.style.minWidth = "120px";
    if (todo.completed) {
      span.classList.add("line-through", "opacity-60");
    }
    span.classList.add("cursor-pointer", "select-none");

    left.appendChild(checkbox);
    left.appendChild(span);

    // right-side (remove)
    const right = document.createElement("div");
    right.className = "flex items-center gap-2";

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.className = "text-sm px-2 py-1 rounded-lg bg-rose-500 text-white hover:bg-rose-600";

    right.appendChild(removeBtn);

    li.appendChild(left);
    li.appendChild(right);
    list.appendChild(li);

    // events
    checkbox.addEventListener("click", () => {
      todo.completed = !todo.completed;
      save();
      render();
    });

    span.addEventListener("click", () => {
      todo.completed = !todo.completed;
      save();
      render();
    });

    removeBtn.addEventListener("click", () => {
      todos = todos.filter(t => t.id !== todo.id);
      save();
      render();
    });

    // double-click to edit
    span.addEventListener("dblclick", () => {
      const inputEdit = document.createElement("input");
      inputEdit.type = "text";
      inputEdit.value = todo.text;
      inputEdit.className = "px-2 py-1 rounded-md border border-amber-200";
      span.replaceWith(inputEdit);
      inputEdit.focus();
      // save on blur or Enter
      const finish = () => {
        const val = inputEdit.value.trim();
        if (val) {
          todo.text = val;
          save();
        }
        render();
      };
      inputEdit.addEventListener("blur", finish);
      inputEdit.addEventListener("keydown", (e) => {
        if (e.key === "Enter") inputEdit.blur();
        if (e.key === "Escape") render();
      });
    });
  });

  // update counter
  const total = todos.length;
  const remaining = todos.filter(t => !t.completed).length;
  counter.textContent = `${remaining} / ${total} remaining`;
  // highlight filter active
  filterButtons.forEach(b => {
    b.classList.toggle("bg-emerald-100", b.dataset.filter === currentFilter);
    b.classList.toggle("border-emerald-200", b.dataset.filter === currentFilter);
  });
}

// initial load
todos = load();
render();

// Handlers for adding task
function addTask(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    alert("Please enter a task.");
    return;
  }
  todos.unshift({ id: uid(), text: trimmed, completed: false });
  save();
  render();
}

// button click
addBtn.addEventListener("click", () => {
  addTask(input.value);
  input.value = "";
  input.focus();
});

// Enter key on input
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask(input.value);
    input.value = "";
  }
});

// filters
filterButtons.forEach(b => {
  b.addEventListener("click", () => {
    currentFilter = b.dataset.filter;
    render();
  });
});

// clear completed
clearCompletedBtn.addEventListener("click", () => {
  todos = todos.filter(t => !t.completed);
  save();
  render();
});

// Accessibility: focus input on container click when clicking empty areas
container.addEventListener("click", (e) => {
  if (e.target === container || e.target === header) {
    input.focus();
  }
});

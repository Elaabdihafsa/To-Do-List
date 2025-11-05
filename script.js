const app = document.getElementById("app");
// container
const container = document.createElement("div");
container.className = "max-w-xl mx-auto mt-12 p-6 bg-white rounded-2xl shadow";

// title
const title = document.createElement("h1");
title.textContent = "My To-Do List";
title.className = "text-2xl font-semibold mb-4 text-slate-800";

// input row wrapper
const inputRow = document.createElement("div");
inputRow.className = "flex items-center mb-4";

// input
const input = document.createElement("input");
input.type = "text";
input.placeholder = "Enter a task...";
input.className = "flex-1 border border-slate-300 rounded-xl px-4 py-2 outline-none focus:ring focus:ring-slate-200";

// button
const button = document.createElement("button");
button.textContent = "Add Task";
button.className = "ml-2 px-4 py-2 rounded-xl bg-indigo-600 text-white font-medium hover:bg-indigo-700 active:scale-[.99] transition";

// list
const list = document.createElement("ul");
list.className = "space-y-2";
inputRow.appendChild(input);
inputRow.appendChild(button);

container.appendChild(title);
container.appendChild(inputRow);
container.appendChild(list);

app.appendChild(container);
button.addEventListener("click", () => {
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task.");
    return;
  }

  // create li
  const li = document.createElement("li");
  li.className = "flex items-center justify-between px-4 py-2 bg-slate-50 rounded-xl border border-slate-200";

  // text span
  const span = document.createElement("span");
  span.textContent = taskText;
  span.className = "text-slate-700";

  // remove button (optional)
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove";
  removeBtn.className = "text-sm px-2 py-1 rounded-lg bg-rose-500 text-white hover:bg-rose-600";

  // remove event
  removeBtn.addEventListener("click", () => {
    li.remove();
  });

  li.appendChild(span);
  li.appendChild(removeBtn);
  list.appendChild(li);

  input.value = "";
});
span.addEventListener("click", () => {
  span.classList.toggle("line-through");
  span.classList.toggle("opacity-60");
});

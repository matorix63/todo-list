import {
    getProjects,
    addProject,
    addTodo,
    deleteTodo,
    toggleTodo,
    updateTodo,
} from "./app.js";
import { createTodo } from "./todo.js";

let currentProjectId = null;
let expandedTodoId = null;

export function initDom() {
    const projectForm = document.querySelector("#project-form");
    projectForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const input = document.querySelector("#project-name");
        addProject(input.value);
        input.value = "";
        render();
    });

    const todoForm = document.querySelector("#todo-form");
    todoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        addTodo(currentProjectId,
        document.querySelector("#todo-title").value,
        document.querySelector("#todo-description").value,
        document.querySelector("#todo-due-date").value,
        document.querySelector("#todo-priority").value
        );
        todoForm.reset();
        render();
    });
    render();
}

function render() {
    const projects = getProjects();
    if (!projects.find((project) => project.id === currentProjectId)) {
        currentProjectId = projects[0].id;
    }

    renderProjects(projects);
    renderTodos(projects.find((project) => project.id === currentProjectId));
}

function renderProjects(projects) {
    const list = document.querySelector("#project-list");
    list.textContent = "";

    projects.forEach((project) => {
        const li = document.createElement("li");
        const button = document.createElement("button");
        button.textContent = project.name;
        if (project.id === currentProjectId) button.classList.add("active");
        button.addEventListener("click", () => {
            currentProjectId = project.id;
            expandedTodoId = null;
            render();
        });
        li.appendChild(button);
        list.appendChild(li);
    });
}

function renderTodos(project) {
    document.querySelector("#current-project-name").textContent = project.name;
    const list = document.querySelector("#todo-list");
    list.textContent = "";

    project.todos.forEach((todo) => {
        list.appendChild(createTodoElement(project, todo));
    });
}

function createTodoElement(project, todo) {
  const li = document.createElement("li");
  li.classList.add("todo", `priority-${todo.priority}`);
  if (todo.completed) li.classList.add("completed");
  const header = document.createElement("div");
  header.classList.add("todo-header");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.completed;
  checkbox.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleTodo(project.id, todo.id);
    render();
  });

  const title = document.createElement("span");
  title.classList.add("todo-title");
  title.textContent = todo.title;
  const dueDate = document.createElement("span");
  dueDate.classList.add("todo-due-date");
  dueDate.textContent = todo.dueDate ? `Due: ${todo.dueDate}` : "No due date";
  const deleteButton = document.createElement("button");
  deleteButton.classList.add("delete-button");
  deleteButton.textContent = "X";
  deleteButton.addEventListener("click", (e) => {
    e.stopPropagation();
    deleteTodo(project.id, todo.id);
    render();
  });

  header.append(checkbox, title, dueDate, deleteButton);
  header.addEventListener("click", () => {
    expandedTodoId = expandedTodoId === todo.id ? null : todo.id;
    render();
  });
  li.appendChild(header);

  if (todo.id === expandedTodoId) {
    li.appendChild(createEditForm(project, todo));
  }
  return li;
}

function createEditForm(project, todo) {
  const form = document.createElement("form");
  form.classList.add("edit-form");
  form.innerHTML = `
    <label>Title <input name="title" required /></label>
    <label>Description <textarea name="description"></textarea></label>
    <label>Due date <input name="dueDate" type="date" /></label>
    <label>Priority
      <select name="priority">
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>
    </label>
    <label>Notes <textarea name="notes"></textarea></label>
    <button type="submit">Save</button>
  `;
  form.elements.title.value = todo.title;
  form.elements.description.value = todo.description;
  form.elements.dueDate.value = todo.dueDate;
  form.elements.priority.value = todo.priority;
  form.elements.notes.value = todo.notes;
  
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    updateTodo(project.id, todo.id, {
      title: form.elements.title.value,
      description: form.elements.description.value,
      dueDate: form.elements.dueDate.value,
      priority: form.elements.priority.value,
      notes: form.elements.notes.value,
    });
    expandedTodoId = null;
    render();
  });
  return form;
}

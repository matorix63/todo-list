import {createProject} from "./project.js";
import {createTodo} from "./todo.js";
import {saveProjects, loadProjects} from "./storage.js";

let projects = loadProjects();

if (projects.length === 0) {
    projects.push(createProject("Default"));
    saveProjects(projects);
}

export function getProjects() {
    return projects;
}

export function addProject(name) {
    projects.push(createProject(name));
    saveProjects(projects);
}

export function addTodo(projectId, title, description, dueDate, priority) {
    const project = findProject(projectId);
    project.todos.push(createTodo(title, description, dueDate, priority));
    saveProjects(project);
}

export function deleteTodo(projectId, todoId) {
    const project = findProject(projectId);
    project.todos = project.todos.filter((todo) => todo.id !== todoId);
    saveProjects(projects);
}

export function toggleTodo(projectId, todoId) {
    const todo = findTodo(projectId, todoId);
    todo.completed = !todo.completed;
    saveProjects(projects);
}

export function updateTodo(projectId, todoId, updates) {
    const todo = findTodo(projectId, todoId);
    Object.assign(todo, updates);
    saveProjects(projects);
}


function findProject(projectId) {
    return projects.find((project) => project.id === projectId);
}

function findTodo(projectId, todoId) {
    return findProject(projectId).todos.find((todo) => todo.id === todoId);
}
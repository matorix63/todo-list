const STORAGE_KEY = "todo-projects";

export function saveProjects(projects) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
}

export function loadProjects() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return [];
    try {
        const projects = JSON.parse(data);
        return Array.isArray(projects) ? projects : [];
    } catch {
        return [];
    }
}
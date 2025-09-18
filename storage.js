export let tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
// BUG 1: IDs collide if two tasks added quickly
export function createTask(title, priority) {
  return { id: crypto.randomUUID(), title, status: 'todo', priority }; // using crypto.randomUUID() to generate more unique id instead of using Date.now()
}
export function deleteTask(ind) {
  tasks = tasks.filter((_, i) => i !== ind);
}
export function save(tasks) {
    console.log('saved')
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

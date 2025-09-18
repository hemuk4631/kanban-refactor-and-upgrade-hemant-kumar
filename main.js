// CLUMSY GLOBALS
import { dragdrop } from './dragdrop.js';
import { tasks, save, createTask } from './storage.js';
import { render } from './render.js';
const form = document.getElementById('taskForm');
const input = document.getElementById('taskTitle');
const priorityInput = document.getElementById('priority');
dragdrop();
form.onsubmit = (e) => {
  e.preventDefault();
  const t = createTask(input.value, priorityInput.value);
  tasks.push(t);
  input.value = '';
  priorityInput.value = 'Low';
  save(tasks);
  render();
};
render();

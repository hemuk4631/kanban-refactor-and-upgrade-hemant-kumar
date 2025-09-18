import { tasks, save, deleteTask } from './storage.js';
export function render() {
  document.querySelectorAll('.dropzone').forEach((z) => (z.innerHTML = ''));
  const priorityOrder = { High: 1, Medium: 2, Low: 3 };
  tasks
    .sort((a, b) => {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    })
    .forEach((task, i) => {
      // passing the index here
      const div = document.createElement('div');
      div.className = 'task';
      div.textContent = `${task.title} (${task.priority})`;
      div.draggable = true;
      div.dataset.id = task.id;
      div.dataset.status = task.status;

      // Delete button (BUG 2: sometimes deletes wrong task)
      const btn = document.createElement('button');
      btn.textContent = 'x';
      btn.onclick = () => {
        deleteTask(i); // delete by index instead of id
        save(tasks);
        render();
      };
      div.appendChild(btn);

      div.addEventListener('dragstart', (e) => {
        div.classList.add('dragging');
        // Only set id if it is valid
        if (task && task.id) {
          e.dataTransfer.setData('text/plain', String(task.id)); // id will be always string
        } else {
          console.warn('Tryingg to drag a task without a valid id'); // using console.warn instead of console.error
          e.preventDefault(); // cancel dragging if invalid
        }
      });
      div.addEventListener('dragend', () => div.classList.remove('dragging'));

      document.getElementById(task.status).appendChild(div);
    });
}

import { tasks, save } from './storage.js';
import { render } from './render.js';
export function dragdrop() {
  document.querySelectorAll('.dropzone').forEach((zone) => {
    zone.addEventListener('dragover', (e) => {
      e.preventDefault();
    });
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      const id = e.dataTransfer.getData('text/plain');
      const task = tasks.find((t) => t.id === id);

      // BUG 3 (intentional): dropping into "inprogress" sometimes fails
      // because we forget to handle undefined task gracefully
      if (!task) {
        console.warn('Task not found for drop:', id); // using console.warn instead of console.error
        return;
      }

      task.status = zone.id;
      save(tasks);
      render();
    });
  });
}

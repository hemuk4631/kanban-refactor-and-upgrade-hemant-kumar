## Why I split the code into render, storage and dragdrop

When everything was in a single file it feels messy, so I broke it up into three small modules

- render.js – it only consists the part that is responsible for showing tasks on the screen and also connected to delete and drag events.
- storage.js – it is only responsible for creating tasks, saving tasks, loading tasks and deleting tasks from localStorage.
- dragdrop.js – handles the drag-and-drop behavior so I do not clutter my rendering logic with event listeners.

I did not change the logic I just moved code into separate files so each part has its own clear job so if I need to fix or add something new, I know exactly where have to modify the code.

## How only changed DOM elements are updated

it does not refresh the whole page every time something changes.
during render Clear only the dropzones z.innerHTML = '' so old tasks are removed without touching the rest of the DOM. Loop through the tasks array and rebuild just the task elements that belong in each column.  
---When deleting I don’t reassign the whole array I filter out the task by its index and then save the updated array back to localStorage.
This way the board feels smooth only the parts that actually need to change are updated and the rest of the DOM is left alone.


## Next feature I Would Add is adding task dependencies in each task.

--> Add a new field 'dependsOn' (default 'null') which stores the 'id' of another task.
-->  When creating a task include a dropdown of existing tasks so the user can choose a dependency.
--> If 'dependsOn' is not 'null' and that task’s status is not 'done' render the task as 'disabled' for example greyed out, non-draggable with a lock icon. Otherwise render it normally.
--> In 'drop' handlers check if the task is blocked. If yes then prevent the move and show a message like 'task is blocked by X'
--> On every render re-check dependencies. when dependency task is done then the blocked task is enabled automatically.

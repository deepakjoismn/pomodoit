import tasks from "../data/tasks.js";

export function getTaskList() {
    return tasks;
}

export function addNewTask(newTask) {
    tasks.push({
        id: tasks.length + 1,
        desc: newTask,
        completed: false
    });
}
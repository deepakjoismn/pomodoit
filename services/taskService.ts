
import tasks from "../data/tasks.js";
import type { Task } from "../models/task.ts"
import { v4 as uuid } from 'uuid'

export function getTaskList() : Task[] {
    return tasks;
}

export function addNewTask(task: Task) : Task {
    const newObj = {
        id: uuid(),
        desc: task.desc,
        completed: task.completed ? task.completed : false
    }; 
    tasks.push(newObj);
    return newObj;
}

export function updateExistingTask(updatedTask: Task) : Task | undefined {
    let obj = tasks.find(task => task.id === updatedTask.id);

    // find() returns 'undefined' if the matching object is not found
    if (obj) {
        obj.desc = updatedTask.desc;
        obj.completed = updatedTask.completed? updatedTask.completed : obj.completed;
    } 
    
    return obj;
}

export function deleteExistingTask(id: string) {
    let index = tasks.findIndex(task => task.id === id);
    let deletedObj : Task[] = [];
    if(index !== -1) {
        deletedObj = tasks.splice(index, 1);
    }
    return deletedObj;
}
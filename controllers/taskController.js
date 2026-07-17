import getTaskList from "../services/taskService.js";

export default function getAllTasks(request, response) {
    const tasks = getTaskList();
    
    response.json(tasks);
}

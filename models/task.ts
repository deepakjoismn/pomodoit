export interface Task {
    id: string;
    desc: string;
    completed: boolean;
}

export interface CreateTaskInput {
    desc: string;
    completed?: boolean;
}

export interface UpdateTaskInput {
    id: string;
    desc?: string;
    completed?: boolean;
}

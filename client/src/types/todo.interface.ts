
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE'


export type ITodo = {
    id?: number;
    title: string;
    description: string;
    status: TaskStatus;
    userId?: number;
}



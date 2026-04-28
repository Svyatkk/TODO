
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE'


export type ITodo = {
    id?: number | undefined;
    title: string;
    description: string;
    status: TaskStatus;
    userId?: number;
}



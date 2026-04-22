
type Status = 'todo' | 'in progress' | 'done';



export type ITodo = {
    id: number;
    title: string;
    description: string;
    status: Status;
    userId: number;
}


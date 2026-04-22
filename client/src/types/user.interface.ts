
import { ITodo } from "./todo.interface";

export type IUser = {
    id?: number | undefined;
    email: string;
    name: string;
    password: string;
    todos: ITodo[];


}
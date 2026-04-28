

import { ITodo } from "@/types/todo.interface";
import { API_URL } from "./config";
import { PAGES_URl } from "./config";
import axios from 'axios'
//createTask
//getTasks
export const taskService = {
    async createTask(title: string, description: string, status: string) {
        const token = localStorage.getItem('token');
        const response = await axios.post<ITodo>(`${API_URL}/createTask`, { title, description, status }, {
            headers: { Authorization: `Bearer ${token}` }
        })
        return response.data;

    },

    async getTasks() {
        const token = localStorage.getItem('token');
        const response = await axios.get<ITodo[]>(`${API_URL}/getTasks`, {
            headers: { Authorization: `Bearer ${token}` }
        })
        return response.data
    },
    async changeStatus(status: ITodo['status'], taskId: number) {
        const token = localStorage.getItem('token');
        const response = await axios.patch<ITodo>(`${API_URL}/changeStatus`, { status, taskId }, {
            headers: { Authorization: `Bearer ${token}` }
        })
        return response.data

    },

}


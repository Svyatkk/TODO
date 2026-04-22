

import { API_URL } from "./config";
import { PAGES_URl } from "./config";



export const taskService = {
    async createTask(title: string, description: string, status: string) {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/createTask`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ title, description, status })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Помилка при створенні таски');
        }

        const data = await response.json();

        return data;

    },

    async getTasks() {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/getTasks`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Помилка при отриманні тасок');
        }

        const data = await response.json();
        return data;
    },
    async changeStatus(status: string, taskId: number) {
        const token = localStorage.getItem('token');
        const response = await fetch(`${API_URL}/changeStatus`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({ status, taskId })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Помилка при зміні статусу');
        }

        const data = await response.json();


        return data;
    },

}


import { API_URL } from "./config";
import { PAGES_URl } from "./config";



export const authService = {
    async login(email: string, password: string) {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Помилка при вході');
        }
        const data = await response.json();

        localStorage.setItem('token', data.token);

        return data;
    },

    async register(name: string, email: string, password: string) {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, password })
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Помилка при реєстрації');
        }


        const data = await response.json();
        localStorage.setItem('token', data.token);

        return data;
    },

    async getUser(token: string) {
        const response = await fetch(`${API_URL}/auth/profile`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Помилка при отриманні даних користувача');
        }
        return response.json();
    },
    async logout() {
        localStorage.removeItem('token');
        window.location.href = PAGES_URl.LOGIN;
    }



}
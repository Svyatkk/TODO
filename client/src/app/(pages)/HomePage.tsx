'use client'
import { authService } from "@/api/auth.service";
import { IUser } from "@/types/user.interface";
import { useEffect, useState } from "react";

export default function HomePage() {
    const [user, setUser] = useState<IUser | null>(null);

    useEffect(() => {

        const token = localStorage.getItem('token');

        if (!token) return;

        authService.getUser(token)
            .then(data => setUser(data))
            .catch(() => {
                localStorage.removeItem('token');
            });
    }, []);


    const handleLogOut = () => {
        authService.logout()
            .catch(err => console.log(err))


    }

    return (
        <div>
            <h1>Головна сторінка</h1>
            {user ? (
                <div>
                    <p>Ласкаво просимо, {user.name}!</p>
                    <p>Email: {user.email}</p>
                    <button onClick={handleLogOut}>Вийти</button>
                </div>
            ) : (
                <p>Завантаження...</p>
            )}


        </div>
    );
}
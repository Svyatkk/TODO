'use client'
import { authService } from "@/api/auth.service";
import { IUser } from "@/types/user.interface";
import { useEffect, useState } from "react";
import TasksBoard from "@/components/TasksBoard";
import styles from './page.module.css'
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
        <div className={styles.homePage}>
            <div className={styles.header}>
                {
                    user ?
                        (
                            <div className={styles.userSection}>
                                <h1>Ласкаво просимо, {user.name}!</h1>
                            </div>
                        )
                        :
                        (
                            <div>Увійдіть в систему, щоб побачити таски!</div>
                        )
                }
            </div>

            {
                user && <TasksBoard></TasksBoard>
            }

        </div>
    );
}
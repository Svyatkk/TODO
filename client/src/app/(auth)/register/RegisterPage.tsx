'use client'

import styles from './styles.module.css'
import { useState } from "react";
import { IUser } from '@/types/user.interface';
import { authService } from '@/api/auth.service';
import Link from "next/link";
import { PAGES_URl } from '@/api/config';
import { useRouter } from 'next/navigation';

export default function RegisterForm() {
    const [name, setName] = useState<IUser['name']>('');
    const [email, setEmail] = useState<IUser['email']>('');
    const [password, setPassword] = useState<IUser['password']>('');
    const router = useRouter();

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await authService.register(name, email, password);
            router.push(PAGES_URl.MAIN);
        } catch (error) {
            console.error('Registration failed:', error);
            alert('Помилка реєстрації');
        }
    }



    return (
        <div className={styles.authCard}>
            <div className={styles.header}>
                <h1>Реєстрація</h1>
                <p>Створіть акаунт, щоб почати</p>
            </div>

            <form onSubmit={handleRegister} className={styles.form}>
                <div className={styles.inputGroup}>
                    <input
                        onChange={(e) => setName(e.target.value)}
                        type="text"
                        placeholder="Ваше ім'я"
                        required
                    />
                </div>

                <div className={styles.inputGroup}>
                    <input
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        placeholder="Email"
                        required
                    />
                </div>

                <div className={styles.inputGroup}>
                    <input
                        onChange={(e) => setPassword(e.target.value)}
                        type="password"
                        placeholder="Пароль"
                        required
                    />
                </div>

                <button className={styles.submitButton} type="submit">Зареєструватися</button>
            </form>

            <div className={styles.footer}>
                <span>Вже маєте акаунт?</span>
                <Link href={PAGES_URl.LOGIN} className={styles.link}>Увійти</Link>
            </div>
        </div >
    );
}
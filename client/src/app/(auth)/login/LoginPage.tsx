'use client'

import styles from './styles.module.css'
import { useState } from 'react';
import { authService } from '@/api/auth.service';
import { IUser } from '@/types/user.interface';
import { useRouter } from 'next/navigation';
import { PAGES_URl } from '@/api/config';
import Link from 'next/link';

export default function LoginForm() {
    const [email, setEmail] = useState<IUser['email']>('');
    const [password, setPassword] = useState<IUser['password']>('');
    const router = useRouter();

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await authService.login(email, password);
            router.push(PAGES_URl.MAIN);
        } catch (error) {
            console.error('Login failed:', error);
            alert('Невірний email або пароль');
        }
    }

    

    return (
        <div className={styles.authCard}>
            <div className={styles.header}>
                <h1>Вхід</h1>
                <p>З поверненням! Будь ласка, увійдіть</p>
            </div>

            <form onSubmit={handleLogin} className={styles.form}>
                <div className={styles.inputGroup}>
                    <input
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        placeholder='Email'
                        required
                    />
                </div>
                <div className={styles.inputGroup}>
                    <input
                        onChange={(e) => setPassword(e.target.value)}
                        type="password"
                        placeholder='Пароль'
                        required
                    />
                </div>
                <button className={styles.submitButton} type="submit">Увійти</button>
            </form>

            <div className={styles.footer}>
                <span>Немає акаунту?</span>
                <Link href={PAGES_URl.REGISTER} className={styles.link}>Зареєструватися</Link>
            </div>
        </div>
    );
}
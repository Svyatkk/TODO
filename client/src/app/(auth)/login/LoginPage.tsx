'use client'

import styles from './styles.module.css'
import { useState } from 'react';
import { authService } from '@/api/auth.service';
import { IUser } from '@/types/user.interface';
import { useRouter } from 'next/navigation';
import { PAGES_URl } from '@/api/config';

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
        }
    }


    return (
        <div>
            <h1>Вхід</h1>

            <form onSubmit={handleLogin}>
                <label>
                    <input
                        onChange={(e) => setEmail(e.target.value)}
                        type="email"
                        placeholder='Введіть email'
                        required
                    />
                </label>
                <label>
                    <input
                        onChange={(e) => setPassword(e.target.value)}
                        type="password"
                        placeholder='Введіть пароль'
                        required
                    />
                </label>
                <button type="submit">Увійти</button>
            </form>
        </div>
    );
}
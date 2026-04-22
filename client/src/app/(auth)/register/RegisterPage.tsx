'use client'
import styles from './styles.module.css'
import { useState } from "react";
import { useEffect } from "react";
import { IUser } from '@/types/user.interface';
import { authService } from '@/api/auth.service';
import { useRouter } from 'next/navigation';
import { PAGES_URl } from '@/api/config';
export default function RegisterForm() {

    const [name, setName] = useState<IUser['name']>('');
    const [email, setEmail] = useState<IUser['email']>('');
    const [password, setPassword] = useState<IUser['password']>('');
    const router = useRouter();


    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const response = await authService.register(name, email, password);
            console.log('Registration successful:', response);
            router.push(PAGES_URl.MAIN);
        } catch (error) {
            console.error('Registration failed:', error);
        }
    }




    return (
        <div className={styles.registerForm}>

            <div>
                <h1>Ласкаво просимо!</h1>
                <p>Будь ласка, заповніть форму реєстрації</p>
            </div>

            <form onSubmit={handleRegister} className={styles.formGroup}>

                <label >
                    <span>Ім'я</span>
                    <input onChange={(e) => {
                        setName(e.target.value)
                    }} type="text" name="name" placeholder="Введіть ваше ім'я" required />
                </label>

                <label >
                    <span>Email</span>
                    <input onChange={(e) => {
                        setEmail(e.target.value)
                    }} type="email" name="email" placeholder="Введіть ваш email" required />
                </label>

                <label >
                    <span>Пароль</span>
                    <input
                        onChange={(e) => {
                            setPassword(e.target.value)
                        }} type="password" name="password" placeholder="Введіть ваш пароль" required />
                </label>

                <button className={styles.submitButton} type="submit">Зареєструватися</button>
            </form>


        </div >
    );
}
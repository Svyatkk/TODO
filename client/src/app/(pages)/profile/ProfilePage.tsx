'use client'

import { authService } from "@/api/auth.service"
import { IUser } from "@/types/user.interface"
import { useEffect, useState } from "react"
import styles from './styles.module.css'
import Link from "next/link"
import { useRouter } from "next/navigation"
import { PAGES_URl } from "@/api/config"
import { Metadata } from "next"


export const metadata: Metadata = {
    title: "Профільм",

};

export default function ProfilePage() {
    const [user, setUser] = useState<IUser | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const router = useRouter()
    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            router.push(PAGES_URl.LOGIN)
            return;
        }

        authService.getUser(token)
            .then(data => {
                setUser(data)
                setIsLoading(false)
            })
            .catch(() => {
                localStorage.removeItem('token');
                router.push(PAGES_URl.LOGIN)
            });
    }, []);

    if (isLoading) {
        return <div className={styles.loader}>Завантаження...</div>
    }



    return (
        <div className={styles.profileWrapper}>
            <div className={styles.profileCard}>
                <div className={styles.avatar}>
                    {user?.name?.[0]?.toUpperCase() || 'U'}
                </div>

                <h1 className={styles.title}>Профіль користувача</h1>

                <div className={styles.infoList}>
                    <div className={styles.infoItem}>
                        <span className={styles.label}>Ім'я</span>
                        <span className={styles.value}>{user?.name || 'Не вказано'}</span>
                    </div>
                    <div className={styles.infoItem}>
                        <span className={styles.label}>Email</span>
                        <span className={styles.value}>{user?.email}</span>
                    </div>
                </div>

                <div className={styles.actions}>
                    <Link href={PAGES_URl.MAIN} className={styles.backButton}>
                        До списку тасок
                    </Link>
                    <button
                        onClick={() => authService.logout()}
                        className={styles.logoutButton}
                    >
                        Вийти з аккаунту
                    </button>
                </div>
            </div>
        </div>
    )
}
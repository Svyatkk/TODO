'use client'

import styles from './styles.module.css'
import { authService } from '@/api/auth.service'
import { useEffect, useState } from 'react'
import { IUser } from '@/types/user.interface'
import Link from 'next/link'
import { PAGES_URl } from '@/api/config'

export default function NavBar() {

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


    return (
        <>
            <nav className={styles.nav}>

                <Link href={PAGES_URl.MAIN} className={styles.logo}>
                    TODO
                </Link>


                <div className={styles.blockText}>
                    {

                        user ?
                            (
                                <div className={styles.blockProfile}>
                                    <Link className={styles.link} href={PAGES_URl.PROFIE}>Профіль</Link>
                                </div>
                            )
                            :
                            (
                                <div className={styles.blockTextAuth}>
                                    <Link className={styles.link} href={PAGES_URl.LOGIN}>Увійти</Link>
                                    <span>|</span>
                                    <Link className={styles.link} href={PAGES_URl.REGISTER}>Зареєструватися</Link>

                                </div>
                            )
                    }
                </div>

            </nav >
        </>
    )
}
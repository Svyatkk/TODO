import styles from './styles.module.css'

type Props = {
    children: React.ReactNode
}


export default function LayoutAuth({ children }: Props) {



    return (
        <>
            <div className={styles.authLayout}>
                {children}

            </div>

        </>
    )
}
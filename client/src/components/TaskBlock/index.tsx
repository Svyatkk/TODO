'use client'
import styles from './styles.module.css'
import { ITodo } from '@/types/todo.interface'
import { taskService } from '@/api/task.service'

type Props = {
    todo: ITodo;
    onStatusUpdate: (id: number, status: ITodo['status']) => void;
    first?: boolean | false,
    last?: boolean | false,

}

export default function TaskBlock({ todo, onStatusUpdate, first, last }: Props) {

    const handleStatusChange = async (newStatus: ITodo['status']) => {
        try {
            await taskService.changeStatus(newStatus, todo.id);
            onStatusUpdate(todo.id, newStatus);
        } catch (error) {
            console.error('Failed to change status:', error);
        }
    }

    const getStatusClass = (status: ITodo['status']) => {
        switch (status) {
            case 'TODO': return styles.todo;
            case 'IN_PROGRESS': return styles.in_progress;
            case 'DONE': return styles.done;
            default: return '';
        }
    }


    return (
        <div className={`${styles.taskBlock} ${last ? styles.last : first ? styles.first : ''}`}>



            <h3 className={styles.title}>{todo.title}</h3>


            <p className={styles.description}>
                {todo.description || "Опис відсутній..."}
            </p>

            <select
                className={`${styles.statusSelect} ${getStatusClass(todo.status)}`}
                value={todo.status}
                onChange={(e) => handleStatusChange(e.target.value as ITodo['status'])}
            >
                <option value="TODO">Треба зробити</option>
                <option value="IN_PROGRESS">В процесі</option>
                <option value="DONE">Завершено</option>
            </select>

        </div>
    )
}
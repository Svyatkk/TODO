'use client'

import { useState } from 'react'
import styles from './styles.module.css'
import { ITodo } from '@/types/todo.interface'
import { useEffect } from 'react'
import TaskBlock from '../TaskBlock'
import { taskService } from '@/api/task.service'
import { authService } from '@/api/auth.service'
import { IUser } from '@/types/user.interface'
import { useCreateTask } from '@/hooks/useCreateTask'
import { useUpdateStatusTask } from '@/hooks/useUpdateStatusTask'
export default function TasksBoard() {

    const [user, setUser] = useState<IUser | null>(null);
    const [tasks, setTasks] = useState<ITodo[]>([])
    const [filter, setFilter] = useState<ITodo['status'] | 'ALL'>('ALL')
    const [taskTitle, settaskTitle] = useState<ITodo['title'] | ''>('')
    const [description, setDescription] = useState<ITodo['description'] | ''>('')
    const [status, setStatus] = useState<ITodo['status']>('TODO')

    const [wider, setWider] = useState<boolean | null>(false)


    const { mutateAsync: createTaskMutation } = useCreateTask()

    const { mutateAsync: updateTaslMutation } = useUpdateStatusTask()



    const getTasks = async () => {
        try {
            const data = await taskService.getTasks();
            setTasks(data);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        }
    }

    useEffect(() => {

        const token = localStorage.getItem('token');

        if (!token) return;

        authService.getUser(token)
            .then(data => {
                setUser(data);
                getTasks();
            })
            .catch(() => {
                localStorage.removeItem('token');
            });
    }, []);

    const handleCreateTask = async () => {
        if (!taskTitle.trim()) {
            alert('Будь ласка, введіть назву таски');
            return;
        }
        try {
            const newTask = await createTaskMutation({
                title: taskTitle,
                description,
                status
            });


            setTasks(prev => [...prev, newTask]);
            settaskTitle('');
            setDescription('');
            setStatus('TODO');

        } catch (error) {
            console.error('Failed to create task:', error);
            alert('Не вдалося створити таску');
        }
    }

    const handleUpdateTaskStatus = async (taskId: number, newStatus: ITodo['status']) => {
        try {
            await updateTaslMutation({
                id: taskId,
                status: newStatus
            } as ITodo);

            setTasks(prev => prev.map(task =>
                task.id === taskId ? { ...task, status: newStatus } : task
            ));
        } catch (error) {
            console.error('Failed to update task status:', error);
        }
    }

    const filteredTasks = tasks.filter(task => {
        if (filter === 'ALL') return true;
        return task.status === filter;
    })

    return (
        <>
            <section className={styles.tasksBoard}>

                <div className={styles.addTask}>
                    <label>
                        <input
                            placeholder='Назва таски'
                            type="text"
                            onChange={(e) => {
                                settaskTitle(e.target.value)
                            }}
                        />
                    </label>
                    <label>
                        <textarea
                            className={`${styles.descriptionArea} ${wider ? styles.wider : ''}`}
                            placeholder='Опис'
                            value={description}
                            onChange={(e) => {
                                setDescription(e.target.value)
                                setWider(taskTitle.length > 20 || e.target.value.length > 40)
                            }}
                        />
                    </label>

                    <button onClick={handleCreateTask}>Додати</button>
                </div>

                <div className={styles.filterBar}>
                    <button
                        className={filter === 'ALL' ? styles.activeFilter : ''}
                        onClick={() => setFilter('ALL')}
                    >
                        Всі
                    </button>
                    <button
                        className={filter === 'TODO' ? styles.activeFilter : ''}
                        onClick={() => setFilter('TODO')}
                    >
                        Треба зробити
                    </button>
                    <button
                        className={filter === 'IN_PROGRESS' ? styles.activeFilter : ''}
                        onClick={() => setFilter('IN_PROGRESS')}
                    >
                        В процесі
                    </button>
                    <button
                        className={filter === 'DONE' ? styles.activeFilter : ''}
                        onClick={() => setFilter('DONE')}
                    >
                        Завершено
                    </button>
                </div>

                <div className={styles.taskList}>
                    {filteredTasks.length > 0 ? (
                        filteredTasks.map(task => (
                            <TaskBlock
                                key={task.id}
                                todo={task}
                                onStatusUpdate={handleUpdateTaskStatus}
                            />
                        ))
                    ) : (
                        <p className={styles.noTasks}>Тасок не знайдено...</p>
                    )}
                </div>

            </section>
        </>
    )
}
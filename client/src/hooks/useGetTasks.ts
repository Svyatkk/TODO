import { useQuery } from "@tanstack/react-query"
import { taskService } from "@/api/task.service"
import { authService } from "@/api/auth.service"




export function useGetTasks() {
    return useQuery({
        queryKey: ['tasks'],
        queryFn: taskService.getTasks,

        enabled: !!localStorage.getItem('token'),
    })
}
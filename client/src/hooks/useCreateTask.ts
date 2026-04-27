import { useQueryClient } from "@tanstack/react-query";
import { useMutation } from "@tanstack/react-query";
import { taskService } from "@/api/task.service";
import { ITodo } from "@/types/todo.interface";




export function useCreateTask() {
    const queryClient = useQueryClient()

    const mutation = useMutation({
        mutationFn: ({ title, description, status }: ITodo) =>
            taskService.createTask(title, description, status),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] })
        }
    })

    return mutation
}
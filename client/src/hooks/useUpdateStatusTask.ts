import { useMutation, useQueryClient } from "@tanstack/react-query";
import { taskService } from "@/api/task.service";
import { ITodo } from "@/types/todo.interface";

export function useUpdateStatusTask() {
    const queryClient = useQueryClient()

    const mutation = useMutation({
        mutationFn: ({ status, id }: ITodo) => {
            if (id === undefined) throw new Error("Task ID is required");
            return taskService.changeStatus(status, id);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['tasks'] })
        }
    })

    return mutation
}
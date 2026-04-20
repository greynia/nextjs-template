import { useQuery } from "@tanstack/react-query";
import TaskService from "../services/task.service";

export function useUsers() {
  return useQuery({
    queryKey: ["users"],
    queryFn: () => TaskService.listUsers(),
    staleTime: 5 * 60 * 1000,
  });
}

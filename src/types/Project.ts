export interface Project {
  id: number;
  name: string;
  description: string;
  status: string;
  taskCount: number;
  dueDate?: string;
}
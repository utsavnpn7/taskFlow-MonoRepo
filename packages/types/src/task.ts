export type TaskStatus = "pending" | "in-progress" | "done";

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  userId: string;
  createdAt: Date;
  updatedAt: Date;
}

export type CreateTaskDTO = Pick<Task, "title"> & { status?: TaskStatus };
export type UpdateTaskDTO = Partial<Pick<Task, "title" | "status">>;

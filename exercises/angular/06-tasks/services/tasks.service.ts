import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";

export type Priority = "Low" | "Medium" | "High";

export interface TaskDraft {
  name: string;
  description: string;
  priority: Priority;
  completed: boolean;
}

// Older records may contain only an ID and a name.
export interface Task extends Partial<TaskDraft> {
  id: string;
  name: string;
}

export const tasksUrl =
  "https://6b37ec5e8c3b7c24131979bd.mockapi.io/api/v1/tasks";

@Injectable()
export class TasksService {
  private readonly http = inject(HttpClient);
  list() {
    return this.http.get<Task[]>(tasksUrl);
  }
  add(draft: TaskDraft) {
    return this.http.post<Task>(tasksUrl, draft);
  }
  update(id: Task["id"], draft: TaskDraft) {
    return this.http.patch<Task>(tasksUrl + "/" + id, draft);
  }
  remove(id: Task["id"]) {
    return this.http.delete<void>(tasksUrl + "/" + id);
  }
}

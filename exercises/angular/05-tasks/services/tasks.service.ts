import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";

export interface Task {
  id: number | string;
  name: string;
}

// Replace this path with your MockAPI tasks URL to persist edits online.
export const tasksUrl = "/api/angular-05/tasks";

@Injectable()
export class TasksService {
  private readonly http = inject(HttpClient);
  list() {
    return this.http.get<Task[]>(tasksUrl);
  }
  add(name: string) {
    return this.http.post<Task>(tasksUrl, { name });
  }
  // PATCH sends only the field that changed.
  rename(id: Task["id"], name: string) {
    return this.http.patch<Task>(tasksUrl + "/" + id, { name });
  }
  remove(id: Task["id"]) {
    return this.http.delete<void>(tasksUrl + "/" + id);
  }
}

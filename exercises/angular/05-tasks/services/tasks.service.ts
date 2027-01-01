import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";

export interface Task {
  id: number;
  name: string;
}

@Injectable()
export class TasksService {
  private readonly http = inject(HttpClient);
  private readonly url = "/api/angular-05/tasks";
  list() {
    return this.http.get<Task[]>(this.url);
  }
  add(name: string) {
    return this.http.post<Task>(this.url, { name });
  }
  // PATCH sends only the field that changed.
  rename(id: number, name: string) {
    return this.http.patch<Task>(this.url + "/" + id, { name });
  }
  remove(id: number) {
    return this.http.delete<void>(this.url + "/" + id);
  }
}

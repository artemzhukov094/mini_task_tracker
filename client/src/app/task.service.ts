import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface TaskDto {
  id: string;
  title: string;
  completed: boolean;
}

export interface CreateTaskDto {
  title: string;
  completed?: boolean;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly baseUrl = '/api/tasks';

  constructor(private http: HttpClient) {}

  getTasks(): Observable<TaskDto[]> {
    return this.http.get<TaskDto[]>(this.baseUrl);
  }

  createTask(payload: CreateTaskDto): Observable<TaskDto> {
    return this.http.post<TaskDto>(this.baseUrl, payload);
  }

  updateTask(id: string, changes: Partial<CreateTaskDto & Pick<TaskDto, 'title' | 'completed'>>): Observable<TaskDto> {
    return this.http.patch<TaskDto>(`${this.baseUrl}/${id}`, changes);
  }

  deleteTask(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }
}



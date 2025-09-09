import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { FormsModule } from '@angular/forms';
import { TaskDto, TaskService } from './task.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, TableModule, CheckboxModule, ButtonModule, DialogModule, InputTextModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  private readonly taskService = inject(TaskService);
  title = 'client';

  tasks: TaskDto[] = [];
  loading = false;

  showAddDialog = false;
  newTaskTitle = '';

  ngOnInit() {
    this.refresh();
  }

  refresh() {
    this.loading = true;
    this.taskService.getTasks().subscribe({
      next: (data) => {
        this.tasks = this.sortTasks(data);
        this.loading = false;
      },
      error: () => (this.loading = false),
    });
  }

  toggleCompleted(task: TaskDto) {
    this.taskService.updateTask(task.id, { completed: !task.completed }).subscribe((updated) => {
      const idx = this.tasks.findIndex((t) => t.id === task.id);
      if (idx !== -1) {
        this.tasks[idx] = updated;
        this.tasks = this.sortTasks(this.tasks.slice());
      }
    });
  }

  deleteTask(task: TaskDto) {
    this.taskService.deleteTask(task.id).subscribe(() => {
      this.tasks = this.tasks.filter((t) => t.id !== task.id);
    });
  }

  createTask() {
    const title = this.newTaskTitle?.trim();
    if (!title) return;
    this.taskService.createTask({ title, completed: false }).subscribe((created) => {
      this.tasks = this.sortTasks([created, ...this.tasks]);
      this.showAddDialog = false;
      this.newTaskTitle = '';
    });
  }

  private sortTasks(tasks: TaskDto[]): TaskDto[] {
    return tasks.sort((a, b) => Number(a.completed) - Number(b.completed));
  }
}

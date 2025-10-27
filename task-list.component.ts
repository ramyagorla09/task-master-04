import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { TaskService, Task } from '../../services/task.service';
import { TaskDialogComponent } from '../task-dialog/task-dialog.component';
import { PromptDialogComponent } from '../prompt-dialog/prompt-dialog.component';

@Component({
  selector: 'app-task-list',
  template: `
    <div class="task-list-container">
      <mat-card class="header-card">
        <mat-card-header>
          <mat-card-title>Task Assignment</mat-card-title>
          <mat-card-subtitle>Manage your tasks and generate AI prompts for Cursor AI</mat-card-subtitle>
        </mat-card-header>
        <mat-card-actions>
          <button mat-raised-button color="primary" (click)="openTaskDialog()">
            <mat-icon>add</mat-icon>
            Add New Task
          </button>
        </mat-card-actions>
      </mat-card>

      <div class="filters">
        <mat-form-field appearance="outline">
          <mat-label>Filter by Status</mat-label>
          <mat-select [(value)]="statusFilter" (selectionChange)="filterTasks()">
            <mat-option value="all">All Tasks</mat-option>
            <mat-option value="pending">Pending</mat-option>
            <mat-option value="in-progress">In Progress</mat-option>
            <mat-option value="completed">Completed</mat-option>
          </mat-select>
        </mat-form-field>

        <mat-form-field appearance="outline">
          <mat-label>Filter by Priority</mat-label>
          <mat-select [(value)]="priorityFilter" (selectionChange)="filterTasks()">
            <mat-option value="all">All Priorities</mat-option>
            <mat-option value="low">Low</mat-option>
            <mat-option value="medium">Medium</mat-option>
            <mat-option value="high">High</mat-option>
          </mat-select>
        </mat-form-field>
      </div>

      <div class="tasks-grid" *ngIf="!isLoading; else loadingTemplate">
        <mat-card *ngFor="let task of filteredTasks" class="task-card" [class]="'priority-' + task.priority">
          <mat-card-header>
            <mat-card-title>{{ task.title }}</mat-card-title>
            <mat-card-subtitle>
              <mat-chip-set>
                <mat-chip [class]="'status-' + task.status">{{ task.status | titlecase }}</mat-chip>
                <mat-chip [class]="'priority-' + task.priority">{{ task.priority | titlecase }}</mat-chip>
              </mat-chip-set>
            </mat-card-subtitle>
          </mat-card-header>
          
          <mat-card-content>
            <p>{{ task.description }}</p>
            <div class="task-meta" *ngIf="task.deadline">
              <mat-icon>schedule</mat-icon>
              <span>Due: {{ task.deadline | date:'short' }}</span>
            </div>
          </mat-card-content>
          
          <mat-card-actions>
            <button mat-button color="primary" (click)="openTaskDialog(task)">
              <mat-icon>edit</mat-icon>
              Edit
            </button>
            <button mat-button color="accent" (click)="generatePrompt(task)">
              <mat-icon>auto_awesome</mat-icon>
              Generate AI Prompt
            </button>
            <button mat-button color="warn" (click)="deleteTask(task._id!)">
              <mat-icon>delete</mat-icon>
              Delete
            </button>
          </mat-card-actions>
        </mat-card>
      </div>

      <ng-template #loadingTemplate>
        <div class="loading-container">
          <mat-spinner></mat-spinner>
          <p>Loading tasks...</p>
        </div>
      </ng-template>

      <div *ngIf="filteredTasks.length === 0 && !isLoading" class="no-tasks">
        <mat-icon>assignment</mat-icon>
        <h3>No tasks found</h3>
        <p>Create your first task to get started!</p>
        <button mat-raised-button color="primary" (click)="openTaskDialog()">
          <mat-icon>add</mat-icon>
          Add Task
        </button>
      </div>
    </div>
  `,
  styles: [`
    .task-list-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
    
    .header-card {
      margin-bottom: 20px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    
    .header-card mat-card-title {
      color: white;
    }
    
    .header-card mat-card-subtitle {
      color: rgba(255, 255, 255, 0.8);
    }
    
    .filters {
      display: flex;
      gap: 16px;
      margin-bottom: 20px;
      flex-wrap: wrap;
    }
    
    .filters mat-form-field {
      min-width: 200px;
    }
    
    .tasks-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
      gap: 20px;
    }
    
    .task-card {
      transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
    }
    
    .task-card:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 12px rgba(0,0,0,0.15);
    }
    
    .task-card.priority-high {
      border-left: 4px solid #f44336;
    }
    
    .task-card.priority-medium {
      border-left: 4px solid #ff9800;
    }
    
    .task-card.priority-low {
      border-left: 4px solid #4caf50;
    }
    
    .task-meta {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 12px;
      color: #666;
    }
    
    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px;
    }
    
    .no-tasks {
      text-align: center;
      padding: 40px;
      color: #666;
    }
    
    .no-tasks mat-icon {
      font-size: 48px;
      width: 48px;
      height: 48px;
      margin-bottom: 16px;
    }
  `]
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  isLoading = true;
  statusFilter = 'all';
  priorityFilter = 'all';

  constructor(
    private taskService: TaskService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.isLoading = true;
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.filterTasks();
        this.isLoading = false;
      },
      error: (error) => {
        this.snackBar.open('Failed to load tasks', 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    });
  }

  filterTasks() {
    this.filteredTasks = this.tasks.filter(task => {
      const statusMatch = this.statusFilter === 'all' || task.status === this.statusFilter;
      const priorityMatch = this.priorityFilter === 'all' || task.priority === this.priorityFilter;
      return statusMatch && priorityMatch;
    });
  }

  openTaskDialog(task?: Task) {
    const dialogRef = this.dialog.open(TaskDialogComponent, {
      width: '500px',
      data: task || null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadTasks();
      }
    });
  }

  generatePrompt(task: Task) {
    this.taskService.generatePrompt(task._id!).subscribe({
      next: (response) => {
        this.dialog.open(PromptDialogComponent, {
          width: '600px',
          data: { task, prompt: response.prompt }
        });
      },
      error: (error) => {
        this.snackBar.open('Failed to generate prompt', 'Close', { duration: 3000 });
      }
    });
  }

  deleteTask(taskId: string) {
    if (confirm('Are you sure you want to delete this task?')) {
      this.taskService.deleteTask(taskId).subscribe({
        next: () => {
          this.snackBar.open('Task deleted successfully', 'Close', { duration: 3000 });
          this.loadTasks();
        },
        error: (error) => {
          this.snackBar.open('Failed to delete task', 'Close', { duration: 3000 });
        }
      });
    }
  }
}

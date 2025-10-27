import { Component, OnInit } from '@angular/core';
import { TaskService, Task, DashboardStats } from '../../services/task.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-dashboard',
  template: `
    <div class="dashboard-container">
      <mat-card class="header-card">
        <mat-card-header>
          <mat-card-title>Task Details & Dashboard</mat-card-title>
          <mat-card-subtitle>Track your productivity and task progress</mat-card-subtitle>
        </mat-card-header>
      </mat-card>

      <div class="stats-grid" *ngIf="!isLoading; else loadingTemplate">
        <mat-card class="stats-card total">
          <mat-card-content>
            <div class="stat-content">
              <mat-icon>assignment</mat-icon>
              <div class="stat-info">
                <h3>{{ stats.totalTasks }}</h3>
                <p>Total Tasks</p>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="stats-card completed">
          <mat-card-content>
            <div class="stat-content">
              <mat-icon>check_circle</mat-icon>
              <div class="stat-info">
                <h3>{{ stats.completedTasks }}</h3>
                <p>Completed</p>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="stats-card in-progress">
          <mat-card-content>
            <div class="stat-content">
              <mat-icon>schedule</mat-icon>
              <div class="stat-info">
                <h3>{{ stats.inProgressTasks }}</h3>
                <p>In Progress</p>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="stats-card pending">
          <mat-card-content>
            <div class="stat-content">
              <mat-icon>pending</mat-icon>
              <div class="stat-info">
                <h3>{{ stats.pendingTasks }}</h3>
                <p>Pending</p>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="charts-section" *ngIf="!isLoading">
        <mat-card class="chart-card">
          <mat-card-header>
            <mat-card-title>Task Status Distribution</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="chart-container">
              <canvas baseChart
                [data]="pieChartData"
                [type]="'pie'"
                [options]="pieChartOptions">
              </canvas>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="chart-card">
          <mat-card-header>
            <mat-card-title>Productivity Overview</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="productivity-metrics">
              <div class="metric">
                <h4>Completion Rate</h4>
                <div class="progress-bar">
                  <div class="progress-fill" [style.width.%]="stats.completionRate"></div>
                </div>
                <span>{{ stats.completionRate }}%</span>
              </div>
              
              <div class="metric">
                <h4>Tasks by Priority</h4>
                <div class="priority-stats">
                  <div class="priority-item high">
                    <span>High Priority: {{ getTasksByPriority('high') }}</span>
                  </div>
                  <div class="priority-item medium">
                    <span>Medium Priority: {{ getTasksByPriority('medium') }}</span>
                  </div>
                  <div class="priority-item low">
                    <span>Low Priority: {{ getTasksByPriority('low') }}</span>
                  </div>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>

      <div class="recent-tasks" *ngIf="!isLoading && recentTasks.length > 0">
        <mat-card>
          <mat-card-header>
            <mat-card-title>Recent Tasks</mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <mat-list>
              <mat-list-item *ngFor="let task of recentTasks" class="task-item">
                <mat-icon matListIcon [class]="'status-' + task.status">
                  {{ getStatusIcon(task.status) }}
                </mat-icon>
                <div matLine>
                  <h4>{{ task.title }}</h4>
                  <p>{{ task.description }}</p>
                </div>
                <div matLine class="task-meta">
                  <mat-chip [class]="'priority-' + task.priority">{{ task.priority | titlecase }}</mat-chip>
                  <span class="task-date">{{ task.createdAt | date:'short' }}</span>
                </div>
              </mat-list-item>
            </mat-list>
          </mat-card-content>
        </mat-card>
      </div>

      <ng-template #loadingTemplate>
        <div class="loading-container">
          <mat-spinner></mat-spinner>
          <p>Loading dashboard...</p>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .dashboard-container {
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
    
    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }
    
    .stats-card {
      transition: transform 0.2s ease-in-out;
    }
    
    .stats-card:hover {
      transform: translateY(-2px);
    }
    
    .stat-content {
      display: flex;
      align-items: center;
      gap: 16px;
    }
    
    .stat-content mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
    }
    
    .stat-info h3 {
      margin: 0;
      font-size: 24px;
      font-weight: 500;
    }
    
    .stat-info p {
      margin: 4px 0 0 0;
      color: #666;
    }
    
    .stats-card.total {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
    }
    
    .stats-card.completed {
      background: linear-gradient(135deg, #4caf50 0%, #45a049 100%);
      color: white;
    }
    
    .stats-card.in-progress {
      background: linear-gradient(135deg, #2196f3 0%, #1976d2 100%);
      color: white;
    }
    
    .stats-card.pending {
      background: linear-gradient(135deg, #ff9800 0%, #f57c00 100%);
      color: white;
    }
    
    .charts-section {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 20px;
      margin-bottom: 30px;
    }
    
    .chart-container {
      height: 300px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .productivity-metrics {
      padding: 20px 0;
    }
    
    .metric {
      margin-bottom: 24px;
    }
    
    .metric h4 {
      margin: 0 0 12px 0;
      color: #333;
    }
    
    .progress-bar {
      width: 100%;
      height: 8px;
      background: #e0e0e0;
      border-radius: 4px;
      overflow: hidden;
      margin-bottom: 8px;
    }
    
    .progress-fill {
      height: 100%;
      background: linear-gradient(90deg, #4caf50, #45a049);
      transition: width 0.3s ease;
    }
    
    .priority-stats {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    
    .priority-item {
      padding: 8px 12px;
      border-radius: 4px;
      font-size: 14px;
    }
    
    .priority-item.high {
      background: #ffebee;
      color: #c62828;
    }
    
    .priority-item.medium {
      background: #fff3e0;
      color: #ef6c00;
    }
    
    .priority-item.low {
      background: #e8f5e8;
      color: #2e7d32;
    }
    
    .recent-tasks {
      margin-top: 20px;
    }
    
    .task-item {
      border-bottom: 1px solid #e0e0e0;
    }
    
    .task-item:last-child {
      border-bottom: none;
    }
    
    .task-meta {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-top: 8px;
    }
    
    .task-date {
      color: #666;
      font-size: 12px;
    }
    
    .loading-container {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 40px;
    }
  `]
})
export class DashboardComponent implements OnInit {
  stats: DashboardStats = {
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    inProgressTasks: 0,
    completionRate: 0
  };
  
  tasks: Task[] = [];
  recentTasks: Task[] = [];
  isLoading = true;

  pieChartData = {
    labels: ['Completed', 'In Progress', 'Pending'],
    datasets: [{
      data: [0, 0, 0],
      backgroundColor: ['#4caf50', '#2196f3', '#ff9800'],
      borderWidth: 0
    }]
  };

  pieChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom' as const
      }
    }
  };

  constructor(
    private taskService: TaskService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.loadDashboardData();
  }

  loadDashboardData() {
    this.isLoading = true;
    
    // Load stats
    this.taskService.getDashboardStats().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.updateChartData();
        this.isLoading = false;
      },
      error: (error) => {
        this.snackBar.open('Failed to load dashboard stats', 'Close', { duration: 3000 });
        this.isLoading = false;
      }
    });

    // Load tasks for recent tasks
    this.taskService.getTasks().subscribe({
      next: (tasks) => {
        this.tasks = tasks;
        this.recentTasks = tasks.slice(0, 5); // Show last 5 tasks
      },
      error: (error) => {
        console.error('Failed to load tasks:', error);
      }
    });
  }

  updateChartData() {
    this.pieChartData.datasets[0].data = [
      this.stats.completedTasks,
      this.stats.inProgressTasks,
      this.stats.pendingTasks
    ];
  }

  getTasksByPriority(priority: string): number {
    return this.tasks.filter(task => task.priority === priority).length;
  }

  getStatusIcon(status: string): string {
    switch (status) {
      case 'completed': return 'check_circle';
      case 'in-progress': return 'schedule';
      case 'pending': return 'pending';
      default: return 'assignment';
    }
  }
}

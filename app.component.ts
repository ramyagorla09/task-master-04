import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  template: `
    <mat-toolbar color="primary">
      <span>Task Master - Task Management System</span>
      <span class="spacer"></span>
      <button mat-icon-button [matMenuTriggerFor]="menu" *ngIf="isLoggedIn">
        <mat-icon>account_circle</mat-icon>
      </button>
      <mat-menu #menu="matMenu">
        <button mat-menu-item (click)="goToDashboard()">
          <mat-icon>dashboard</mat-icon>
          <span>Dashboard</span>
        </button>
        <button mat-menu-item (click)="goToTasks()">
          <mat-icon>assignment</mat-icon>
          <span>Tasks</span>
        </button>
        <button mat-menu-item (click)="goToRequirements()">
          <mat-icon>info</mat-icon>
          <span>Requirements</span>
        </button>
        <button mat-menu-item (click)="logout()">
          <mat-icon>logout</mat-icon>
          <span>Logout</span>
        </button>
      </mat-menu>
    </mat-toolbar>
    
    <div class="content">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .spacer {
      flex: 1 1 auto;
    }
    .content {
      padding: 20px;
      min-height: calc(100vh - 64px);
    }
  `]
})
export class AppComponent {
  isLoggedIn = false;

  constructor(private authService: AuthService, private router: Router) {
    this.authService.isLoggedIn$.subscribe(loggedIn => {
      this.isLoggedIn = loggedIn;
    });
  }

  goToDashboard() {
    this.router.navigate(['/dashboard']);
  }

  goToTasks() {
    this.router.navigate(['/tasks']);
  }

  goToRequirements() {
    this.router.navigate(['/requirements']);
  }

  logout() {
    this.router.navigate(['/logout']);
  }
}

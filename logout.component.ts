import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-logout',
  template: `
    <div class="logout-container">
      <mat-card class="logout-card">
        <mat-card-header>
          <mat-card-title>
            <mat-icon>logout</mat-icon>
            Logout
          </mat-card-title>
          <mat-card-subtitle>End your session safely</mat-card-subtitle>
        </mat-card-header>
        
        <mat-card-content>
          <div class="logout-content">
            <mat-icon class="logout-icon">account_circle</mat-icon>
            <h3>Are you sure you want to logout?</h3>
            <p>You will be redirected to the login page and will need to sign in again to access your tasks.</p>
            
            <div class="user-info" *ngIf="username">
              <p><strong>Logged in as:</strong> {{ username }}</p>
            </div>
          </div>
        </mat-card-content>
        
        <mat-card-actions align="end">
          <button mat-button (click)="goBack()">
            <mat-icon>arrow_back</mat-icon>
            Go Back
          </button>
          <button mat-raised-button color="warn" (click)="confirmLogout()">
            <mat-icon>logout</mat-icon>
            Logout
          </button>
        </mat-card-actions>
      </mat-card>
    </div>
  `,
  styles: [`
    .logout-container {
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: calc(100vh - 64px);
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      padding: 20px;
    }
    
    .logout-card {
      width: 100%;
      max-width: 500px;
      background: white;
      border-radius: 12px;
      box-shadow: 0 8px 32px rgba(0,0,0,0.1);
    }
    
    .logout-content {
      text-align: center;
      padding: 20px 0;
    }
    
    .logout-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      color: #666;
      margin-bottom: 16px;
    }
    
    .logout-content h3 {
      margin: 16px 0;
      color: #333;
    }
    
    .logout-content p {
      color: #666;
      line-height: 1.5;
      margin-bottom: 20px;
    }
    
    .user-info {
      background: #f5f5f5;
      padding: 12px;
      border-radius: 8px;
      margin: 16px 0;
    }
    
    .user-info p {
      margin: 0;
      color: #333;
    }
    
    mat-card-actions {
      padding: 16px 24px;
    }
    
    mat-card-actions button {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  `]
})
export class LogoutComponent implements OnInit {
  username: string | null = null;

  constructor(
    private authService: AuthService,
    private router: Router,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.username = this.authService.getUsername();
    
    // If user is not authenticated, redirect to login
    if (!this.authService.isAuthenticated()) {
      this.router.navigate(['/login']);
    }
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  confirmLogout() {
    this.authService.logout();
    this.snackBar.open('Logged out successfully', 'Close', { duration: 3000 });
  }
}

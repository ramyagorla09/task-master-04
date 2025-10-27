import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-prompt-dialog',
  template: `
    <h2 mat-dialog-title>
      <mat-icon>auto_awesome</mat-icon>
      AI Prompt for Cursor AI
    </h2>
    
    <mat-dialog-content>
      <div class="task-info">
        <h3>{{ data.task.title }}</h3>
        <p><strong>Description:</strong> {{ data.task.description }}</p>
        <div class="task-meta">
          <mat-chip-set>
            <mat-chip [class]="'status-' + data.task.status">{{ data.task.status | titlecase }}</mat-chip>
            <mat-chip [class]="'priority-' + data.task.priority">{{ data.task.priority | titlecase }}</mat-chip>
          </mat-chip-set>
        </div>
      </div>
      
      <div class="prompt-section">
        <h4>Generated Cursor AI Prompt:</h4>
        <div class="prompt-card">
          <textarea 
            #promptTextarea
            readonly 
            [value]="data.prompt" 
            class="prompt-text"
            (click)="selectAll($event)">
          </textarea>
        </div>
        
        <div class="prompt-actions">
          <button mat-raised-button color="primary" (click)="copyToClipboard()">
            <mat-icon>content_copy</mat-icon>
            Copy to Clipboard
          </button>
          <button mat-button (click)="openInCursor()">
            <mat-icon>open_in_new</mat-icon>
            Open in Cursor
          </button>
        </div>
      </div>
    </mat-dialog-content>
    
    <mat-dialog-actions align="end">
      <button mat-button (click)="onClose()">Close</button>
    </mat-dialog-actions>
  `,
  styles: [`
    .task-info {
      margin-bottom: 20px;
      padding: 16px;
      background: #f5f5f5;
      border-radius: 8px;
    }
    
    .task-info h3 {
      margin: 0 0 8px 0;
      color: #333;
    }
    
    .task-info p {
      margin: 8px 0;
      color: #666;
    }
    
    .task-meta {
      margin-top: 12px;
    }
    
    .prompt-section h4 {
      margin: 20px 0 12px 0;
      color: #333;
    }
    
    .prompt-card {
      background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 16px;
      margin-bottom: 16px;
    }
    
    .prompt-text {
      width: 100%;
      min-height: 200px;
      border: none;
      background: transparent;
      font-family: 'Courier New', monospace;
      font-size: 14px;
      line-height: 1.5;
      resize: vertical;
      outline: none;
    }
    
    .prompt-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }
    
    .prompt-actions button {
      display: flex;
      align-items: center;
      gap: 8px;
    }
  `]
})
export class PromptDialogComponent {
  constructor(
    private dialogRef: MatDialogRef<PromptDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { task: any, prompt: string },
    private snackBar: MatSnackBar
  ) {}

  selectAll(event: any) {
    event.target.select();
  }

  copyToClipboard() {
    navigator.clipboard.writeText(this.data.prompt).then(() => {
      this.snackBar.open('Prompt copied to clipboard!', 'Close', { duration: 3000 });
    }).catch(() => {
      this.snackBar.open('Failed to copy to clipboard', 'Close', { duration: 3000 });
    });
  }

  openInCursor() {
    // This would typically open Cursor AI with the prompt
    // For now, we'll just show a message
    this.snackBar.open('Open Cursor AI and paste the prompt to get started!', 'Close', { duration: 5000 });
  }

  onClose() {
    this.dialogRef.close();
  }
}

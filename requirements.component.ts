import { Component } from '@angular/core';

@Component({
  selector: 'app-requirements',
  template: `
    <div class="requirements-container">
      <mat-card class="header-card">
        <mat-card-header>
          <mat-card-title>Requirements & Setup</mat-card-title>
          <mat-card-subtitle>MEAN Stack Dependencies and Setup Guide</mat-card-subtitle>
        </mat-card-header>
      </mat-card>

      <div class="content-grid">
        <mat-card class="info-card">
          <mat-card-header>
            <mat-card-title>
              <mat-icon>info</mat-icon>
              Project Overview
            </mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <p><strong>Task Master</strong> is a comprehensive task management application built with the MEAN stack that helps users manage tasks while generating AI prompts for Cursor AI to assist in task automation and productivity.</p>
            
            <h4>Key Features:</h4>
            <ul>
              <li>User authentication and session management</li>
              <li>Task creation, editing, and deletion</li>
              <li>AI prompt generation for Cursor AI integration</li>
              <li>Dashboard with productivity analytics</li>
              <li>Task filtering and status tracking</li>
            </ul>
          </mat-card-content>
        </mat-card>

        <mat-card class="requirements-card">
          <mat-card-header>
            <mat-card-title>
              <mat-icon>build</mat-icon>
              MEAN Stack Requirements
            </mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="requirement-section">
              <h4>Backend Dependencies</h4>
              <div class="dependency-list">
                <div class="dependency-item">
                  <mat-icon>database</mat-icon>
                  <div>
                    <strong>MongoDB</strong>
                    <p>NoSQL database for storing tasks and user data</p>
                  </div>
                </div>
                <div class="dependency-item">
                  <mat-icon>code</mat-icon>
                  <div>
                    <strong>Express.js</strong>
                    <p>Backend framework for handling API routes</p>
                  </div>
                </div>
                <div class="dependency-item">
                  <mat-icon>terminal</mat-icon>
                  <div>
                    <strong>Node.js</strong>
                    <p>Runtime environment for server-side JavaScript</p>
                  </div>
                </div>
                <div class="dependency-item">
                  <mat-icon>package</mat-icon>
                  <div>
                    <strong>Mongoose</strong>
                    <p>MongoDB ODM for easy database interaction</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="requirement-section">
              <h4>Frontend Dependencies</h4>
              <div class="dependency-list">
                <div class="dependency-item">
                  <mat-icon>web</mat-icon>
                  <div>
                    <strong>Angular</strong>
                    <p>Frontend framework for building dynamic UI</p>
                  </div>
                </div>
                <div class="dependency-item">
                  <mat-icon>palette</mat-icon>
                  <div>
                    <strong>Angular Material</strong>
                    <p>UI component library for modern design</p>
                  </div>
                </div>
                <div class="dependency-item">
                  <mat-icon>show_chart</mat-icon>
                  <div>
                    <strong>Chart.js</strong>
                    <p>Charting library for dashboard analytics</p>
                  </div>
                </div>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="setup-card">
          <mat-card-header>
            <mat-card-title>
              <mat-icon>settings</mat-icon>
              Setup Instructions
            </mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="setup-step">
              <h4>1. Install Dependencies</h4>
              <div class="code-block">
                <code>npm install</code>
                <code>cd client && npm install</code>
              </div>
            </div>

            <div class="setup-step">
              <h4>2. Environment Configuration</h4>
              <div class="code-block">
                <code># Copy environment template</code>
                <code>cp env.example .env</code>
                <code># Edit .env with your MongoDB URI and JWT secret</code>
              </div>
            </div>

            <div class="setup-step">
              <h4>3. Start MongoDB</h4>
              <div class="code-block">
                <code># Make sure MongoDB is running on localhost:27017</code>
                <code>mongod</code>
              </div>
            </div>

            <div class="setup-step">
              <h4>4. Run the Application</h4>
              <div class="code-block">
                <code># Terminal 1 - Backend</code>
                <code>npm run dev</code>
                <code># Terminal 2 - Frontend</code>
                <code>npm run client</code>
              </div>
            </div>

            <div class="setup-step">
              <h4>5. Access the Application</h4>
              <div class="code-block">
                <code># Backend API: http://localhost:5000</code>
                <code># Frontend: http://localhost:4200</code>
              </div>
            </div>
          </mat-card-content>
        </mat-card>

        <mat-card class="features-card">
          <mat-card-header>
            <mat-card-title>
              <mat-icon>star</mat-icon>
              Application Features
            </mat-card-title>
          </mat-card-header>
          <mat-card-content>
            <div class="feature-grid">
              <div class="feature-item">
                <mat-icon>login</mat-icon>
                <h4>Authentication</h4>
                <p>Secure user registration and login with JWT tokens</p>
              </div>
              <div class="feature-item">
                <mat-icon>assignment</mat-icon>
                <h4>Task Management</h4>
                <p>Create, edit, delete, and track task progress</p>
              </div>
              <div class="feature-item">
                <mat-icon>auto_awesome</mat-icon>
                <h4>AI Prompt Generation</h4>
                <p>Generate Cursor AI prompts for task automation</p>
              </div>
              <div class="feature-item">
                <mat-icon>dashboard</mat-icon>
                <h4>Analytics Dashboard</h4>
                <p>Track productivity with charts and statistics</p>
              </div>
              <div class="feature-item">
                <mat-icon>filter_list</mat-icon>
                <h4>Task Filtering</h4>
                <p>Filter tasks by status, priority, and deadline</p>
              </div>
              <div class="feature-item">
                <mat-icon>security</mat-icon>
                <h4>Secure Sessions</h4>
                <p>Protected routes and secure logout functionality</p>
              </div>
            </div>
          </mat-card-content>
        </mat-card>
      </div>
    </div>
  `,
  styles: [`
    .requirements-container {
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
    
    .content-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
      gap: 20px;
    }
    
    .info-card, .requirements-card, .setup-card, .features-card {
      transition: transform 0.2s ease-in-out;
    }
    
    .info-card:hover, .requirements-card:hover, .setup-card:hover, .features-card:hover {
      transform: translateY(-2px);
    }
    
    .requirement-section {
      margin-bottom: 24px;
    }
    
    .requirement-section h4 {
      color: #333;
      margin-bottom: 12px;
    }
    
    .dependency-list {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    
    .dependency-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 12px;
      background: #f5f5f5;
      border-radius: 8px;
    }
    
    .dependency-item mat-icon {
      color: #667eea;
    }
    
    .dependency-item strong {
      color: #333;
      display: block;
    }
    
    .dependency-item p {
      margin: 4px 0 0 0;
      color: #666;
      font-size: 14px;
    }
    
    .setup-step {
      margin-bottom: 24px;
    }
    
    .setup-step h4 {
      color: #333;
      margin-bottom: 8px;
    }
    
    .code-block {
      background: #f5f5f5;
      border-radius: 4px;
      padding: 12px;
      margin: 8px 0;
      font-family: 'Courier New', monospace;
    }
    
    .code-block code {
      display: block;
      color: #333;
      margin-bottom: 4px;
    }
    
    .code-block code:last-child {
      margin-bottom: 0;
    }
    
    .feature-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 16px;
    }
    
    .feature-item {
      text-align: center;
      padding: 16px;
      background: #f8f9fa;
      border-radius: 8px;
      transition: background 0.2s ease;
    }
    
    .feature-item:hover {
      background: #e9ecef;
    }
    
    .feature-item mat-icon {
      font-size: 32px;
      width: 32px;
      height: 32px;
      color: #667eea;
      margin-bottom: 8px;
    }
    
    .feature-item h4 {
      margin: 8px 0;
      color: #333;
    }
    
    .feature-item p {
      margin: 0;
      color: #666;
      font-size: 14px;
    }
  `]
})
export class RequirementsComponent {
  constructor() {}
}

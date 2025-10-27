# Task Master - Prompt Generation for Cursor AI

A comprehensive task management application built with the MEAN stack that helps users manage tasks while generating AI prompts for Cursor AI to assist in task automation and productivity.

## 🎯 Project Overview

Task Master is a full-stack web application that provides:

- **User Authentication**: Secure registration and login system
- **Task Management**: Create, edit, delete, and track task progress
- **AI Prompt Generation**: Generate Cursor AI prompts for task automation
- **Analytics Dashboard**: Track productivity with charts and statistics
- **Task Filtering**: Filter tasks by status, priority, and deadline

## 🏗️ MEAN Stack Architecture

| Component | Technology | Purpose |
|-----------|------------|---------|
| **MongoDB** | Database | Store tasks and user data |
| **Express.js** | Backend Framework | Handle API routes and business logic |
| **Angular** | Frontend Framework | Build dynamic user interface |
| **Node.js** | Runtime | Run server-side JavaScript |

## 📋 Application Pages

### Page 1: Home / Sign-In Page
- User authentication (login/signup)
- Welcome message and app overview
- Secure session management

### Page 2: Task Assignment Page
- Display and manage tasks
- Task creation, editing, and deletion
- AI prompt generation for Cursor AI
- Task filtering by status and priority

### Page 3: Task Details / Dashboard
- Detailed task information
- Progress tracking and analytics
- Dashboard charts and statistics
- Productivity metrics

### Page 4: Logout
- Secure session termination
- Redirect to login page
- User confirmation

### Page 5: Requirements / Setup
- MEAN stack dependencies
- Setup instructions
- Application features overview

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd task-manager
   ```

2. **Install dependencies**
   ```bash
   # Install backend dependencies
   npm install
   
   # Install frontend dependencies
   cd client
   npm install
   cd ..
   ```

3. **Environment Setup**
   ```bash
   # Copy environment template
   cp env.example .env
   
   # Edit .env file with your configuration
   MONGODB_URI=mongodb://localhost:27017/taskmaster
   JWT_SECRET=your-super-secret-jwt-key
   PORT=5000
   ```

4. **Start MongoDB**
   ```bash
   # Make sure MongoDB is running
   mongod
   ```

5. **Run the application**
   ```bash
   # Terminal 1 - Backend server
   npm run dev
   
   # Terminal 2 - Frontend development server
   npm run client
   ```

6. **Access the application**
   - Frontend: http://localhost:4200
   - Backend API: http://localhost:5000

## 📦 Dependencies

### Backend Dependencies
- **express**: Web framework for Node.js
- **mongoose**: MongoDB object modeling
- **bcryptjs**: Password hashing
- **jsonwebtoken**: JWT authentication
- **cors**: Cross-origin resource sharing
- **dotenv**: Environment variable management

### Frontend Dependencies
- **@angular/core**: Angular framework
- **@angular/material**: Material Design components
- **chart.js**: Charting library
- **ng2-charts**: Angular wrapper for Chart.js
- **rxjs**: Reactive programming

## 🔧 Development Scripts

```bash
# Backend
npm start          # Start production server
npm run dev        # Start development server with nodemon

# Frontend
npm run client     # Start Angular development server
npm run build      # Build for production

# Full Stack
npm run install-all # Install all dependencies
```

## 🗄️ Database Schema

### User Model
```javascript
{
  username: String (required, unique),
  email: String (required, unique),
  password: String (required, hashed),
  createdAt: Date
}
```

### Task Model
```javascript
{
  title: String (required),
  description: String,
  status: String (pending|in-progress|completed),
  priority: String (low|medium|high),
  deadline: Date,
  userId: ObjectId (reference to User),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Tasks
- `GET /api/tasks` - Get user tasks
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `POST /api/tasks/:id/generate-prompt` - Generate AI prompt

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## 🎨 Features

### Authentication & Security
- JWT-based authentication
- Password hashing with bcrypt
- Protected routes and middleware
- Secure session management

### Task Management
- CRUD operations for tasks
- Task status tracking (pending, in-progress, completed)
- Priority levels (low, medium, high)
- Deadline management
- Task filtering and search

### AI Integration
- Automatic prompt generation for Cursor AI
- Context-aware prompts based on task details
- Copy-to-clipboard functionality
- Integration-ready prompts

### Analytics & Dashboard
- Task completion statistics
- Progress tracking charts
- Productivity metrics
- Visual data representation

## 🛠️ Development Tools

- **Postman/Thunder Client**: API testing
- **MongoDB Compass**: Database management
- **Angular DevTools**: Frontend debugging
- **Git**: Version control

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices

## 🔒 Security Features

- Password encryption
- JWT token authentication
- CORS protection
- Input validation
- SQL injection prevention

## 📈 Performance Optimizations

- Lazy loading for Angular modules
- Efficient database queries
- Optimized bundle sizes
- Caching strategies

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the Requirements page in the application
- Review the setup instructions
- Ensure all dependencies are installed correctly
- Verify MongoDB is running

## 🎯 Future Enhancements
- Real-time notifications
- Team collaboration features
- Advanced analytics
- Mobile app development
- Integration with external APIs
- Automated task scheduling

---

**Task Master** - Empowering productivity through intelligent task management and AI integration.

# Task Manager Application

A full-stack task management application built with React, TypeScript, Node.js, and Express.

## Overview

This project is a modern task manager that allows users to create, complete, and delete tasks. It features a beautiful, responsive UI with smooth animations and a RESTful API backend.

## Features

- ✅ Create new tasks
- ✅ Mark tasks as complete/incomplete
- ✅ Delete tasks
- ✅ Real-time updates
- ✅ Modern, animated UI
- ✅ Responsive design
- ✅ Type-safe with TypeScript

## Tech Stack

### Frontend
- **React** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Vanilla CSS** - Styling with modern design patterns

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type safety
- **CORS** - Cross-origin resource sharing

## Project Structure

```
practise/
├── frontend/          # React frontend application
│   ├── src/
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── TaskInput.tsx
│   │   │   └── TaskItem.tsx
│   │   ├── App.tsx
│   │   └── index.css
│   └── package.json
│
├── backend/           # Express backend API
│   ├── src/
│   │   └── server.ts
│   └── package.json
│
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies for both frontend and backend:

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### Running the Application

You need to run both the backend and frontend servers:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Server runs at `http://localhost:3001`

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
App runs at `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| POST | `/api/tasks` | Create a new task |
| PUT | `/api/tasks/:id` | Toggle task completion |
| DELETE | `/api/tasks/:id` | Delete a task |

## Design Features

- **Glassmorphism-inspired** aesthetic
- **Gradient backgrounds** and text
- **Smooth animations** for task creation and interactions
- **Hover effects** on interactive elements
- **Custom checkbox** styling
- **Pill-shaped inputs** for modern look
- **Responsive card layout**

## Notes

- The backend uses **in-memory storage**, so data will reset when the server restarts
- To add persistent storage, consider integrating a database like MongoDB or PostgreSQL

## Future Enhancements

- [ ] Add database integration for data persistence
- [ ] Implement task editing functionality
- [ ] Add task categories/tags
- [ ] User authentication
- [ ] Dark mode toggle
- [ ] Task search and filtering

## License

MIT

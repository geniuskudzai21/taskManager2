# Task Manager Backend

A Node.js/Express backend API for the Task Manager application.

## Features

- RESTful API for task management
- In-memory data storage
- CORS enabled for frontend integration
- TypeScript support

## Tech Stack

- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type safety
- **CORS** - Cross-origin resource sharing

## Installation

```bash
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The server will run at `http://localhost:3001`

## API Endpoints

### Get All Tasks
```
GET /api/tasks
```

### Create Task
```
POST /api/tasks
Body: { "text": "Task description" }
```

### Toggle Task Completion
```
PUT /api/tasks/:id
```

### Delete Task
```
DELETE /api/tasks/:id
```

## Project Structure

```
backend/
├── src/
│   └── server.ts       # Main server file
├── package.json
└── tsconfig.json
```

## Notes

- Data is stored in-memory and will reset on server restart
- Server runs on port 3001 by default

import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

let tasks: Task[] = [
  { id: 1, text: 'Learn React', completed: true },
  { id: 2, text: 'Build a Task App', completed: false },
  { id: 3, text: 'Master TypeScript', completed: false },
];

app.get('/api/tasks', (req: Request, res: Response) => {
  res.json(tasks);
});

app.post('/api/tasks', (req: Request, res: Response) => {
  const { text } = req.body;

  if (!text) {
    res.status(400).json({ error: 'Text is required' });
    return;
  }

  const newTask: Task = {
    id: Date.now(),
    text,
    completed: false,
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.put('/api/tasks/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex > -1) {
    tasks[taskIndex].completed = !tasks[taskIndex].completed;
    res.json(tasks[taskIndex]);
  } else {
    res.status(404).json({ error: 'Task not found' });
  }
});

app.delete('/api/tasks/:id', (req: Request, res: Response) => {
  const id = parseInt(req.params.id as string);
  tasks = tasks.filter((t) => t.id !== id);
  res.status(204).send();
});

app.listen(port, () => {
  console.log(`Backend server running at http://localhost:${port}`);
});

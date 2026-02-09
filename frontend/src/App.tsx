import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { TaskItem } from './components/TaskItem';
import { TaskInput } from './components/TaskInput';
import './App.css'

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/tasks')
      .then(response => response.json())
      .then(data => setTasks(data))
      .catch(error => console.error('Error fetching tasks:', error));
  }, []);

  const addTask = (text: string) => {
    fetch('http://localhost:3001/api/tasks', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ text }),
    })
      .then(response => response.json())
      .then(newTask => {
        setTasks([...tasks, newTask]);
      })
      .catch(error => console.error('Error adding task:', error));
  };

  const toggleTask = (id: number) => {
    fetch(`http://localhost:3001/api/tasks/${id}`, {
      method: 'PUT',
    })
      .then(response => response.json())
      .then(updatedTask => {
        setTasks(tasks.map(task =>
          task.id === id ? updatedTask : task
        ));
      })
      .catch(error => console.error('Error toggling task:', error));
  };

  const deleteTask = (id: number) => {
    fetch(`http://localhost:3001/api/tasks/${id}`, {
      method: 'DELETE',
    })
      .then(() => {
        setTasks(tasks.filter(task => task.id !== id));
      })
      .catch(error => console.error('Error deleting task:', error));
  };

  return (
    <div className="app-container">
      <Header />
      <TaskInput onAddTask={addTask} />
      <div className="task-list">
        {tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={toggleTask}
            onDelete={deleteTask}
          />
        ))}
      </div>
    </div>
  )
}

export default App

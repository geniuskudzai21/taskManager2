import './TaskItem.css';

interface Task {
    id: number;
    text: string;
    completed: boolean;
}

interface TaskItemProps {
    task: Task;
    onToggle: (id: number) => void;
    onDelete: (id: number) => void;
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
    return (
        <div className={`task-item ${task.completed ? 'completed' : ''}`}>
            <div
                className="task-content"
                onClick={() => onToggle(task.id)}
            >
                <span className="checkbox">{task.completed ? '✓' : ''}</span>
                <span className="text">{task.text}</span>
            </div>
            <button onClick={() => onDelete(task.id)}>Delete</button>
        </div>
    )
}

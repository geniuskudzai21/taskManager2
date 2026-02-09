import { useState, type FormEvent } from 'react';
import './TaskInput.css';

interface TaskInputProps {
    onAddTask: (text: string) => void;
}

export function TaskInput({ onAddTask }: TaskInputProps) {
    const [text, setText] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();

        if (text.trim()) {
            onAddTask(text);
            setText('');
        }
    };

    return (
        <form className="task-input" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Add a new task..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />
            <button type="submit">Add</button>
        </form>
    )
}

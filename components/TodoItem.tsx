'use client';
import { useState } from 'react';
import type { Todo } from '../types/todo';

const CATEGORY_EMOJI: Record<string, string> = {
  Personal: '🙂', Work: '💼', Shopping: '🛒', Health: '💪',
};

interface Props {
  todo: Todo; onToggle: () => void; onDelete: () => void; onEdit: (text: string) => void;
}

export default function TodoItem({ todo, onToggle, onDelete, onEdit }: Props) {
  const [editing, setEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const save = () => { if (editText.trim()) onEdit(editText.trim()); setEditing(false); };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <button className={`check-btn ${todo.completed ? 'done' : ''}`} onClick={onToggle}>
        {todo.completed && '✓'}
      </button>

      <div className="todo-content">
        {editing ? (
          <input className="todo-edit-input" value={editText}
            onChange={e => setEditText(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter') save(); if (e.key === 'Escape') setEditing(false); }}
            onBlur={save} autoFocus />
        ) : (
          <div className={`todo-text ${todo.completed ? 'done' : ''}`}
            onDoubleClick={() => setEditing(true)}>
            {todo.text}
          </div>
        )}
        {todo.dueDate && <div className="todo-due">📅 {todo.dueDate}</div>}
      </div>

      <div className="todo-badges">
        <span>{CATEGORY_EMOJI[todo.category] ?? '📌'}</span>
        <span className={`badge badge-${todo.priority}`}>{todo.priority}</span>
      </div>

      <div className="todo-actions">
        <button className="action-btn" onClick={() => setEditing(true)}>✏️</button>
        <button className="action-btn delete" onClick={onDelete}>🗑</button>
      </div>
    </div>
  );
}
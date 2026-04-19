import React from 'react';

const priorityConfig = {
  high: { label: 'High', color: '#ef4444', bg: '#fef2f2' },
  medium: { label: 'Medium', color: '#f59e0b', bg: '#fffbeb' },
  low: { label: 'Low', color: '#10b981', bg: '#f0fdf4' },
};

export default function TodoCard({ todo, onToggle, onEdit, onDelete }) {
  const p = priorityConfig[todo.priority] || priorityConfig.medium;
  const isOverdue = todo.dueDate && !todo.completed && new Date(todo.dueDate) < new Date();

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  return (
    <div className={`todo-card ${todo.completed ? 'completed' : ''}`}>
      <div className="todo-check">
        <button
          className={`check-btn ${todo.completed ? 'checked' : ''}`}
          onClick={() => onToggle(todo._id)}
          title={todo.completed ? 'Mark incomplete' : 'Mark complete'}
        >
          {todo.completed && '✓'}
        </button>
      </div>
      <div className="todo-body">
        <div className="todo-title">{todo.title}</div>
        {todo.description && <div className="todo-desc">{todo.description}</div>}
        <div className="todo-meta">
          <span className="priority-badge" style={{ color: p.color, background: p.bg }}>
            {p.label}
          </span>
          {todo.dueDate && (
            <span className={`due-date ${isOverdue ? 'overdue' : ''}`}>
              📅 {formatDate(todo.dueDate)}{isOverdue ? ' (Overdue)' : ''}
            </span>
          )}
          <span className="created-at">
            {new Date(todo.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
          </span>
        </div>
      </div>
      <div className="todo-actions">
        <button className="action-btn edit" onClick={() => onEdit(todo)} title="Edit">✏️</button>
        <button className="action-btn delete" onClick={() => onDelete(todo._id)} title="Delete">🗑️</button>
      </div>
    </div>
  );
}

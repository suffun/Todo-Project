import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { getTodos, createTodo, updateTodo, deleteTodo, toggleTodo } from '../api/api';
import TodoCard from '../components/TodoCard';
import TodoModal from '../components/TodoModal';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [filter, setFilter] = useState('all'); // all | active | completed
  const [priorityFilter, setPriorityFilter] = useState('');

  const fetchTodos = useCallback(async () => {
    try {
      const params = {};
      if (filter === 'active') params.completed = false;
      if (filter === 'completed') params.completed = true;
      if (priorityFilter) params.priority = priorityFilter;
      const res = await getTodos(params);
      setTodos(res.data.todos);
    } catch {
      toast.error('Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  }, [filter, priorityFilter]);

  useEffect(() => { fetchTodos(); }, [fetchTodos]);

  const handleSave = async (data) => {
    try {
      if (editingTodo) {
        const res = await updateTodo(editingTodo._id, data);
        setTodos(prev => prev.map(t => t._id === editingTodo._id ? res.data.todo : t));
        toast.success('Task updated!');
      } else {
        const res = await createTodo(data);
        setTodos(prev => [res.data.todo, ...prev]);
        toast.success('Task added!');
      }
      setShowModal(false);
      setEditingTodo(null);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    }
  };

  const handleToggle = async (id) => {
    try {
      const res = await toggleTodo(id);
      setTodos(prev => prev.map(t => t._id === id ? res.data.todo : t));
    } catch {
      toast.error('Failed to update task');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this task?')) return;
    try {
      await deleteTodo(id);
      setTodos(prev => prev.filter(t => t._id !== id));
      toast.success('Task deleted');
    } catch {
      toast.error('Failed to delete task');
    }
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setShowModal(true);
  };

  const stats = {
    total: todos.length,
    completed: todos.filter(t => t.completed).length,
    active: todos.filter(t => !t.completed).length,
  };

  return (
    <div className="dashboard">
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-brand">
          <span className="logo-mark">✓</span>
          <span>TaskFlow</span>
        </div>
        <div className="nav-user">
          <span>👋 {user?.name}</span>
          <button className="btn-logout" onClick={logout}>Logout</button>
        </div>
      </nav>

      <div className="dashboard-body">
        {/* Stats */}
        <div className="stats-row">
          <div className="stat-card">
            <div className="stat-num">{stats.total}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="stat-card active">
            <div className="stat-num">{stats.active}</div>
            <div className="stat-label">Active</div>
          </div>
          <div className="stat-card done">
            <div className="stat-num">{stats.completed}</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-card rate">
            <div className="stat-num">
              {stats.total ? Math.round((stats.completed / stats.total) * 100) : 0}%
            </div>
            <div className="stat-label">Done Rate</div>
          </div>
        </div>

        {/* Controls */}
        <div className="controls">
          <div className="filter-tabs">
            {['all', 'active', 'completed'].map(f => (
              <button
                key={f}
                className={`tab ${filter === f ? 'active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
          <div className="right-controls">
            <select
              value={priorityFilter}
              onChange={e => setPriorityFilter(e.target.value)}
              className="priority-select"
            >
              <option value="">All Priorities</option>
              <option value="high">🔴 High</option>
              <option value="medium">🟡 Medium</option>
              <option value="low">🟢 Low</option>
            </select>
            <button className="btn-add" onClick={() => { setEditingTodo(null); setShowModal(true); }}>
              + Add Task
            </button>
          </div>
        </div>

        {/* Todo List */}
        <div className="todo-list">
          {loading ? (
            <div className="empty-state">
              <div className="spinner large" />
              <p>Loading tasks...</p>
            </div>
          ) : todos.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📋</div>
              <h3>No tasks found</h3>
              <p>Click "Add Task" to create your first task!</p>
            </div>
          ) : (
            todos.map(todo => (
              <TodoCard
                key={todo._id}
                todo={todo}
                onToggle={handleToggle}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>

      {showModal && (
        <TodoModal
          todo={editingTodo}
          onSave={handleSave}
          onClose={() => { setShowModal(false); setEditingTodo(null); }}
        />
      )}
    </div>
  );
}

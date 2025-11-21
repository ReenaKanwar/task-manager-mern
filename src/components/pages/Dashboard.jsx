import React, { useEffect, useState } from 'react';
import api from '../../api';
import TaskList from '../Tasklist';
import TaskForm from '../Taskform';

export default function Dashboard({ onLogout }){
  const [tasks, setTasks] = useState([]);
  const [isFormOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  async function loadTasks(params = {}) {
    try {
      const res = await api.get('/tasks', { params });
      setTasks(res.data.tasks);
    } catch (err) {
      console.error(err);
      alert('Failed to load tasks');
    }
  }

  useEffect(()=> { loadTasks({ page:1, limit: 100 }) }, []);

  async function handleAdd(taskData){
    try {
      const res = await api.post('/tasks', taskData);
      setTasks(prev => [res.data, ...prev]);
      setFormOpen(false);
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.errors?.[0]?.msg || 'Failed to add');
    }
  }
  async function handleUpdate(id, data){
    try {
      const res = await api.put(`/tasks/${id}`, data);
      setTasks(prev => prev.map(t => t._id === id ? res.data : t));
      setEditing(null); setFormOpen(false);
    } catch (err) {
      console.error(err);
      alert(err?.response?.data?.errors?.[0]?.msg || 'Failed to update');
    }
  }
  async function handleDelete(id){
    if(!confirm('Delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      setTasks(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
      alert('Failed to delete');
    }
  }

  function openAdd(){ setEditing(null); setFormOpen(true); }
  function openEdit(t){ setEditing(t); setFormOpen(true); }

  return (
    <div className="app-root">
      <aside className="sidebar">
        <div className="brand">☑️</div>
        <ul>
          <li className="active">Dashboard</li>
          <li>Tasks</li>
          <li>Settings</li>
          <li onClick={onLogout} style={{cursor:'pointer'}}>Logout</li>
        </ul>
      </aside>

      <main className="main-area">
        <header className="top-bar">
          <h1>Task Manager</h1>
          <div>
            <button className="add-btn" onClick={openAdd}>Add Task</button>
          </div>
        </header>

        <TaskList
          tasks={tasks}
          onEdit={openEdit}
          onDelete={handleDelete}
          reload={loadTasks}
        />
      </main>

      {isFormOpen && (
        <TaskForm
          initial={editing}
          onCancel={() => { setFormOpen(false); setEditing(null); }}
          onSave={(data) => editing ? handleUpdate(editing._id, data) : handleAdd(data)}
        />
      )}
    </div>
  );
}

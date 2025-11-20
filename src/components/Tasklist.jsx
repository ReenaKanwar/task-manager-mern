import React, { useMemo, useState, useEffect } from 'react';
import Pagination from './Pagination';
import api from '../api';

export default function TaskList({ tasks: initialTasks, onEdit, onDelete, reload }) {
  const [filter, setFilter] = useState('All');
  const [page, setPage] = useState(1);
  const [items, setItems] = useState(initialTasks);
  const [total, setTotal] = useState(0);
  const limit = 3;

  useEffect(()=> {
    setItems(initialTasks);
  }, [initialTasks]);

  useEffect(()=> {
    fetchServer();
  }, [filter, page]);

  async function fetchServer() {
    try {
      const res = await api.get('/tasks', { params: { status: filter, page, limit } });
      setItems(res.data.tasks);
      setTotal(res.data.total);
    } catch (err) {
      console.error(err);
    }
  }

  function changeFilter(f) {
    setFilter(f);
    setPage(1);
  }

  const totalPages = Math.max(1, Math.ceil(total / limit));

  return (
    <section className="tasks-section">
      <div className="filter-row">
        <div className="chips">
          {['All','Pending','Completed'].map(c => (
            <button
              key={c}
              className={`chip ${filter===c? 'active':''}`}
              onClick={() => changeFilter(c)}
            >{c}</button>
          ))}
        </div>
      </div>

      <div className="list">
        {items.map(task => (
          <div key={task._id} className="task-card">
            <div className="task-info">
              <h3>{task.title}</h3>
              <p className="muted">{task.description}</p>
            </div>
            <div className="task-actions">
              <span className={`badge ${task.status === 'Completed' ? 'completed' : 'pending'}`}>{task.status}</span>
              <div className="actions">
                <button className="edit" onClick={() => onEdit(task)}>Edit</button>
                <button className="del" onClick={() => onDelete(task._id)}>Delete</button>
              </div>
            </div>
          </div>
        ))}
        {items.length === 0 && <div className="empty">No tasks found.</div>}
      </div>

      <Pagination page={page} setPage={setPage} totalPages={totalPages} />
    </section>
  );
}

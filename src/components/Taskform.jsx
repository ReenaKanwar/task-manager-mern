import React, { useEffect, useState } from 'react';

export default function TaskForm({ initial, onSave, onCancel }){
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [status, setStatus] = useState('Pending');
  const [err, setErr] = useState('');

  useEffect(()=> {
    if (initial) {
      setTitle(initial.title||'');
      setDesc(initial.description||'');
      setStatus(initial.status||'Pending');
    } else {
      setTitle(''); setDesc(''); setStatus('Pending');
    }
    setErr('');
  }, [initial]);

  function submit(e){
    e.preventDefault();
    if (!title.trim()) { setErr('Title is required'); return; }
    if (title.trim().length > 120) { setErr('Title too long (max 120 chars)'); return; }
    onSave({ title: title.trim(), description: desc.trim(), status });
  }

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h3>{initial ? 'Edit Task' : 'Add Task'}</h3>
        <form className="task-form" onSubmit={submit}>
          <label>Title</label>
          <input value={title} onChange={e=>setTitle(e.target.value)} />
          <label>Description</label>
          <textarea value={desc} onChange={e=>setDesc(e.target.value)} rows={4} />
          <label>Status</label>
          <select value={status} onChange={e=>setStatus(e.target.value)}>
            <option>Pending</option>
            <option>Completed</option>
          </select>

          {err && <div className="form-error">{err}</div>}

          <div className="form-actions">
            <button type="button" className="btn ghost" onClick={onCancel}>Cancel</button>
            <button type="submit" className="btn primary">{initial ? 'Update' : 'Add'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

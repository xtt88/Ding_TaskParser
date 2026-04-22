'use client';
import { useState } from 'react';

type Subtask = { action: string; inferred: boolean };
type Task = { title: string; source_quote: string; deadline: string | null; subtasks: Subtask[] };

export default function Page() {
  const [text, setText] = useState('');
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);

  async function handleParse() {
    setLoading(true);
    try {
      const res = await fetch('http://127.0.0.1:8000/parse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      if (Array.isArray(data.tasks)) setTasks(data.tasks);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main style={{ maxWidth: 680, margin: '40px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      <h1 style={{ fontSize: 22, fontWeight: 500, marginBottom: 16 }}>任务解析器</h1>
      <textarea
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="粘贴通知内容..."
        rows={6}
        style={{ width: '100%', padding: 12, fontSize: 14, border: '1px solid #ddd',
                 borderRadius: 8, resize: 'vertical', boxSizing: 'border-box' }}
      />
      <button
        onClick={handleParse}
        disabled={loading || !text.trim()}
        style={{ marginTop: 10, padding: '10px 24px',
                 background: loading ? '#ccc' : '#4f46e5',
                 color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer', fontSize: 14 }}
      >
        {loading ? '解析中...' : '解析任务'}
      </button>

      <ul style={{ marginTop: 28, padding: 0, listStyle: 'none' }}>
        {tasks.map((task, i) => {
          const urgent = task.deadline
            ? Math.ceil((new Date(task.deadline).getTime() - Date.now()) / 86400000) <= 3
            : false;
          return (
            <li key={i} style={{ border: `1.5px solid ${urgent ? '#ef4444' : '#e5e7eb'}`,
                                  borderRadius: 10, padding: 16, marginBottom: 14,
                                  background: urgent ? '#fff5f5' : '#fff' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontWeight: 500 }}>{task.title}</span>
                {task.deadline && (
                  <span style={{ fontSize: 12, color: urgent ? '#ef4444' : '#6b7280',
                                 background: urgent ? '#fee2e2' : '#f3f4f6',
                                 padding: '2px 8px', borderRadius: 4 }}>
                    截止 {task.deadline}
                  </span>
                )}
              </div>
              <p style={{ fontSize: 12, color: '#6b7280', margin: '6px 0 10px',
                          borderLeft: '3px solid #d1d5db', paddingLeft: 8 }}>
                {task.source_quote}
              </p>
              <ul style={{ margin: 0, paddingLeft: 18 }}>
                {task.subtasks.map((sub, j) => (
                  <li key={j} style={{ fontSize: 13, color: '#374151', marginBottom: 3 }}>
                    {sub.action}
                    {sub.inferred && <span style={{ fontSize: 11, color: '#9ca3af', marginLeft: 6 }}>AI推断</span>}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
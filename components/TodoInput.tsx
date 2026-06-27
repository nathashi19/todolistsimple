'use client';
import { useState } from 'react';
import { Plus } from 'lucide-react';
import type { Priority } from '../types/todo';

interface Props {
  onAdd: (text: string, priority: Priority, category: string, dueDate?: string) => void;
}

const CATEGORIES = ['Personal', 'Work', 'Shopping', 'Health'];

export default function TodoInput({ onAdd }: Props) {
  const [text, setText] = useState('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [category, setCategory] = useState('Personal');
  const [dueDate, setDueDate] = useState('');
  const [expanded, setExpanded] = useState(false);

  const handleAdd = () => {
    if (!text.trim()) return;
    onAdd(text.trim(), priority, category, dueDate || undefined);
    setText(''); setDueDate(''); setExpanded(false);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-purple-100 p-4 mb-4">
      <div className="flex gap-2">
        <input value={text} onChange={e => setText(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleAdd()}
          onFocus={() => setExpanded(true)}
          placeholder="Add a new task… ✨"
          className="flex-1 px-4 py-2.5 rounded-xl border border-purple-200 focus:outline-none focus:ring-2 focus:ring-purple-300 text-sm" />
        <button onClick={handleAdd}
          className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2.5 rounded-xl transition-colors">
          <Plus size={18} />
        </button>
      </div>
      {expanded && (
        <div className="flex gap-2 mt-3 flex-wrap">
          <select value={priority} onChange={e => setPriority(e.target.value as Priority)}
            className="text-sm px-3 py-1.5 rounded-lg border border-purple-200 focus:outline-none">
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>
          <select value={category} onChange={e => setCategory(e.target.value)}
            className="text-sm px-3 py-1.5 rounded-lg border border-purple-200 focus:outline-none">
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>
          <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)}
            className="text-sm px-3 py-1.5 rounded-lg border border-purple-200 focus:outline-none" />
        </div>
      )}
    </div>
  );
}
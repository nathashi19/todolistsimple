'use client';
import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Todo, FilterType, Priority } from '../types/todo';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterType>('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('todos');
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string, priority: Priority, category: string, dueDate?: string) => {
    setTodos(prev => [...prev, {
      id: uuidv4(), text, completed: false,
      priority, category, dueDate,
      createdAt: Date.now()
    }]);
  };

  const toggleTodo = (id: string) =>
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));

  const deleteTodo = (id: string) =>
    setTodos(prev => prev.filter(t => t.id !== id));

  const editTodo = (id: string, text: string) =>
    setTodos(prev => prev.map(t => t.id === id ? { ...t, text } : t));

  const clearCompleted = () =>
    setTodos(prev => prev.filter(t => !t.completed));

  const filtered = todos.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  }).filter(t => t.text.toLowerCase().includes(search.toLowerCase()));

  return { todos, filtered, filter, setFilter,
    search, setSearch, addTodo, toggleTodo,
    deleteTodo, editTodo, clearCompleted };
}
'use client';
import { useTodos } from '../hooks/useTodos';
import TodoInput from '../components/TodoInput';
import TodoItem from '../components/TodoItem';

export default function Home() {
  const {
    filtered,
    filter,
    setFilter,
    search,
    setSearch,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    clearCompleted,
    todos
  } = useTodos();

  const activeCount = todos.filter(t => !t.completed).length;
  const completedCount = todos.filter(t => t.completed).length;

  return (
    <main>
      <div className="container">

        {/* HEADER */}
        <div className="header">
          <div className="header-icon">✨</div>
          <h1>My Tasks</h1>
          <p>
            {activeCount === 0 && todos.length > 0
              ? '🎉 All done!'
              : `${activeCount} task${activeCount !== 1 ? 's' : ''} remaining`}
          </p>
        </div>

        {/* STATS */}
        {todos.length > 0 && (
          <div className="stats">
            <div className="stat-card">
              <div className="stat-num purple">{todos.length}</div>
              <div className="stat-label">Total</div>
            </div>

            <div className="stat-card">
              <div className="stat-num amber">{activeCount}</div>
              <div className="stat-label">Active</div>
            </div>

            <div className="stat-card">
              <div className="stat-num green">{completedCount}</div>
              <div className="stat-label">Done</div>
            </div>
          </div>
        )}

        {/* INPUT */}
        <TodoInput onAdd={addTodo} />

        {/* SEARCH */}
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            className="search-input"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search tasks…"
          />
        </div>

        {/* FILTERS */}
        <div className="filter-tabs">
          {(['all', 'active', 'completed'] as const).map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`filter-btn ${filter === f ? 'active' : ''}`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* TODO LIST */}
        <div className="todo-list">
          {filtered.map(todo => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={() => toggleTodo(todo.id)}
              onDelete={() => deleteTodo(todo.id)}
              onEdit={(text) => editTodo(todo.id, text)}
            />
          ))}

          {filtered.length === 0 && (
            <div className="empty">
              <div className="emoji">🌸</div>
              <p>
                {search
                  ? 'No tasks match your search'
                  : 'Nothing here — add a task above!'}
              </p>
            </div>
          )}
        </div>

        {/* CLEAR BUTTON */}
        {completedCount > 0 && (
          <button className="clear-btn" onClick={clearCompleted}>
            🗑 Clear {completedCount} completed task
            {completedCount !== 1 ? 's' : ''}
          </button>
        )}

      </div>
    </main>
  );
}
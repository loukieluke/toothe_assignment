import React, { useEffect, useState } from 'react'
import './App.css'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'

function App() {
  const [todos, setTodos] = useState(() => {
    try {
      const raw = localStorage.getItem('todos')
      return raw ? JSON.parse(raw) : []
    } catch (e) {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('todos', JSON.stringify(todos))
    } catch (e) {
      // ignore
    }
  }, [todos])

  const addTodo = (text) => {
    const trimmed = text.trim()
    if (!trimmed) return
    setTodos([{ id: Date.now(), text: trimmed, done: false }, ...todos])
  }

  const toggleTodo = (id) => setTodos(todos.map(t => (t.id === id ? { ...t, done: !t.done } : t)))
  const removeTodo = (id) => setTodos(todos.filter(t => t.id !== id))
  const clearCompleted = () => setTodos(todos.filter(t => !t.done))

  return (
    <div id="root">
      <h1>Todo App</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onToggle={toggleTodo} onRemove={removeTodo} />

      <div className="controls">
        <button className="btn" onClick={clearCompleted}>Clear completed</button>
        <span className="count">{todos.filter(t => !t.done).length} remaining</span>
      </div>

      <footer className="footer">Built with React + Vite • Simple interview exercise</footer>
    </div>
  )
}

export default App

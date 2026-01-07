export default function TodoList({ todos, onToggle, onRemove }) {
  if (!todos || todos.length === 0) return <p className="empty">No todos yet — add one!</p>

  return (
    <ul className="todo-list">
      {todos.map((todo) => (
        <li key={todo.id} className={`todo-item ${todo.done ? 'done' : ''}`}>
          <label>
            <input type="checkbox" checked={todo.done} onChange={() => onToggle(todo.id)} />
            <span className="text">{todo.text}</span>
          </label>
          <button className="remove" onClick={() => onRemove(todo.id)}>×</button>
        </li>
      ))}
    </ul>
  )
}

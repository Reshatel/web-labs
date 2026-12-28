export default function TodoItem({ todo, completeTodo, removeTodo }) {
  return (
    <div className={`todo-item ${todo.isCompleted ? 'completed' : ''}`}>
      <span onClick={() => completeTodo(todo.id)}>{todo.text}</span>
      <button onClick={() => removeTodo(todo.id)} aria-label="Видалити">✕</button>
    </div>
  );
}

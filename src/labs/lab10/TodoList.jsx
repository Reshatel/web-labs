import TodoItem from './TodoItem.jsx';

export default function TodoList({ todos, completeTodo, removeTodo }) {
  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} completeTodo={completeTodo} removeTodo={removeTodo} />
      ))}
    </div>
  );
}

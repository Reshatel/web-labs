import { useState } from 'react';
import TodoForm from '../lab10/TodoForm.jsx';
import TodoList from '../lab10/TodoList.jsx';

export default function HomePage() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Вивчити React Router', isCompleted: false },
  ]);

  const addTodo = (text) => {
    setTodos([...todos, { id: Date.now(), text, isCompleted: false }]);
  };

  const completeTodo = (id) => {
    setTodos(todos.map((todo) => (todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo)));
  };

  const removeTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="todo-app">
      <h1>Todo List</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} completeTodo={completeTodo} removeTodo={removeTodo} />
    </div>
  );
}

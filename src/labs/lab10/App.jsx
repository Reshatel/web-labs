import { useState } from 'react';
import TodoForm from './TodoForm.jsx';
import TodoList from './TodoList.jsx';
import './styles.css';

export default function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Вивчити React', isCompleted: true },
    { id: 2, text: 'Створити Todo-застосунок', isCompleted: false },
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

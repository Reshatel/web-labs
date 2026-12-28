import { useEffect, useState } from 'react';
import TodoForm from '../lab10/TodoForm.jsx';
import TodoList from '../lab10/TodoList.jsx';
import '../lab10/styles.css';

const API_BASE = '/api/todos';

const fromApi = (todo) => ({ id: todo.id, text: todo.title, isCompleted: todo.completed });

export default function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(API_BASE)
      .then((res) => res.json())
      .then((data) => setTodos(data.map(fromApi)))
      .catch((err) => setError(`Не вдалося завантажити: ${err.message}`))
      .finally(() => setLoading(false));
  }, []);

  const addTodo = async (text) => {
    const res = await fetch(API_BASE, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: text }),
    });
    const data = await res.json();
    setTodos([...todos, fromApi(data)]);
  };

  const removeTodo = async (id) => {
    await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const completeTodo = async (id) => {
    const current = todos.find((todo) => todo.id === id);
    const res = await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ completed: !current.isCompleted }),
    });
    const data = await res.json();
    setTodos(todos.map((todo) => (todo.id === id ? fromApi(data) : todo)));
  };

  return (
    <div className="todo-app">
      <h1>Full Stack Todo App</h1>
      <TodoForm addTodo={addTodo} />
      {loading && <p className="todo-empty">Завантаження...</p>}
      {error && <p className="todo-empty">{error}</p>}
      <TodoList todos={todos} completeTodo={completeTodo} removeTodo={removeTodo} />
    </div>
  );
}

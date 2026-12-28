import React, { useState } from 'react';
import './styles.css';

function GreetingCard(props) {
  return (
    <div className="card greeting-card">
      <h1>Hello, {props.name}!</h1>
      <p>Welcome to our first React application.</p>
    </div>
  );
}

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div className="card counter-card">
      <h2>Counter</h2>
      <p className="count" key={count}>{count}</p>
      <button onClick={increment}>Click me</button>
    </div>
  );
}

export default function App() {
  return (
    <div className="app-container">
      <GreetingCard name="Alice" />
      <GreetingCard name="Bob" />
      <Counter />
    </div>
  );
}

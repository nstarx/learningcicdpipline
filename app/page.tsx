'use client';

import { useState } from 'react';

type Todo = {
  id: number;
  text: string;
  completed: boolean;
};

export default function Page() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState('');

  const addTodo = () => {
    if (!input.trim()) return;

    const newTodo: Todo = {
      id: Date.now(),
      text: input,
      completed: false,
    };

    setTodos([newTodo, ...todos]);
    setInput('');
  };

  const toggleTodo = (id: number) => {
    setTodos(
      todos.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <main className="container">
      <h1>✨ Todo App</h1>

      <div className="inputBox">
        <input
          type="text"
          placeholder="Add a new task..."
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && addTodo()}
        />
        <button onClick={addTodo}>Add</button>
      </div>

      <ul className="todoList">
        {todos.length === 0 && <p className="empty">No tasks yet</p>}

        {todos.map(todo => (
          <li key={todo.id} className="todoItem">
            <span
              className={todo.completed ? 'completed' : ''}
              onClick={() => toggleTodo(todo.id)}
            >
              {todo.text}
            </span>

            <button
              className="deleteBtn"
              onClick={() => deleteTodo(todo.id)}
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      <style jsx>{`
        .container {
          max-width: 500px;
          margin: 60px auto;
          padding: 20px;
          border-radius: 16px;
          background: #ffffff;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
          font-family: Arial, sans-serif;
        }

        h1 {
          text-align: center;
          margin-bottom: 20px;
          color: #333;
        }

        .inputBox {
          display: flex;
          gap: 10px;
        }

        input {
          flex: 1;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid #ddd;
          outline: none;
          font-size: 14px;
        }

        input:focus {
          border-color: #0070f3;
        }

        button {
          padding: 10px 16px;
          border: none;
          border-radius: 8px;
          background: #0070f3;
          color: white;
          cursor: pointer;
          transition: 0.2s;
        }

        button:hover {
          background: #0059c1;
        }

        .todoList {
          margin-top: 20px;
          list-style: none;
          padding: 0;
        }

        .todoItem {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 10px;
          border-radius: 8px;
          background: #f9f9f9;
          margin-bottom: 10px;
          transition: 0.2s;
        }

        .todoItem:hover {
          background: #f1f1f1;
        }

        .completed {
          text-decoration: line-through;
          color: #888;
        }

        .deleteBtn {
          background: transparent;
          color: #ff4d4f;
          font-size: 16px;
        }

        .deleteBtn:hover {
          color: #d9363e;
        }

        .empty {
          text-align: center;
          color: #999;
        }
      `}</style>
    </main>
  );
}
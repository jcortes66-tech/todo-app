import React from 'react';
import './App.css';
import TodoList from './components/TodoList';
// App component that renders the TodoList component
function App() {
  return (
    <div className="todo-app">
      <TodoList />
      </div>
  );
}

export default App;
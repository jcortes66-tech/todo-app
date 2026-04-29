import React, {useState} from 'react'
import TodoForm from './TodoForm'// import the TodoForm component for adding and editing todos
import Todo from './Todo';// import the Todo component for displaying the list of todos and allowing for completion, deletion, and editing of todos

function TodoList() {
    const [todos, setTodos] = useState([]);
    // function to add a new todo to the list of todos
    const addTodo = todo => {
        if(!todo.text || /^\s*$/.test(todo.text)) {
            return;
        }

        const newTodos = [todo, ...todos];
        setTodos(newTodos);
    };
    // function to update an existing todo in the list of todos
    const updateTodo = (todoId, newValue) => {
        if(!newValue.text || /^\s*$/.test(newValue.text)) {
            return;
        }
        setTodos(prev => prev.map(item => (item.id === todoId ? newValue : item)))
    };
    // function to remove a todo from the list of todos
    const removeTodo = id => {
        const removeArr = [...todos].filter(todo => todo.id !== id)

        setTodos(removeArr);
    };
    // function to toggle the completion status of a todo in the list of todos
    const completeTodo = id => {
        let updatedTodos = todos.map(todo => {
            if (todo.id === id) {
                todo.isComplete = !todo.isComplete;
            }
            return todo;
        });
        setTodos(updatedTodos);
    };
  return (
    <div>
        <h1>What's the Plan for Today?</h1>
        <TodoForm onSubmit={addTodo} />
        <Todo todos={todos} completeTodo={completeTodo} removeTodo={removeTodo}
        updateTodo={updateTodo} />
    </div>
  )
}

export default TodoList
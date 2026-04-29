import React, {useState} from 'react'
import TodoForm from './TodoForm'
import { RiCloseCircleLine } from 'react-icons/ri' // close icon
import { TiEdit } from 'react-icons/ti' // edit icon

// Todo component that displays the list of todos and allows for completion, deletion, and editing of todos
function Todo({todos, completeTodo, removeTodo, updateTodo}) {
    const [edit, setEdit] = useState({// edit state to keep track of which todo is being edited
        id: null,
        value: ''
    });

    const submitUpdate = value => {// function to submit the updated todo
        updateTodo(edit.id, value);
        setEdit({
            id: null,
            value: ''
        })
    }

    if (edit.id) {
        // if there is an edit in progress, render the TodoForm component with the current value of the todo being edited
        return <TodoForm edit={edit} onSubmit={submitUpdate} />;
    }

    return todos.map((todo, index) => (
        <div // if the todo is complete, add the 'complete' class to the div
            className={todo.isComplete ? 'todo-row complete' : 'todo-row'} 
            key={index}
           >
            <div key={todo.id} onClick={() => completeTodo(todo.id)}>
                {todo.text}
            </div>
            <div className='icons'>
                <RiCloseCircleLine 
                onClick={() => removeTodo(todo.id)}
                className='delete-icon'
                />
                <TiEdit onClick={() => setEdit({id: todo.id, value: todo.text})}
                className='edit-icon'
                 />
                
            </div>
        </div>
    ));
}   


export default Todo;
import React, {useState, useEffect, useRef} from 'react'

function TodoForm(props) {// TodoForm component that allows for adding and editing of todos
    const [input, setInput] = useState(props.edit ? props.edit.value : '');

    const inputRef = useRef(null)
    
    useEffect(() => {
        inputRef.current.focus();
    });

    const handleChange = e => {
        setInput(e.target.value);
    };

    const handleSubmit = e => {
        e.preventDefault();

        props.onSubmit({
            id: Math.floor(Math.random() * 10000),
            text: input,
            isComplete: false
        })
        setInput('');
    };
    
return (
    // if the edit prop is passed in, render the form with the current value of the todo being edited, otherwise render the form for adding a new todo
    <form className="TodoForm" onSubmit={handleSubmit}>
        {props.edit ? (    
        <> 
        <input type="text"
        placeholder='Update your item'
        value={input}
        name='text'
        className='todo-input edit'
        onChange={handleChange}
        ref={inputRef}
    />
    <button className='todo-button edit' > Update </button>
    </>
    ) : (
        // if there is no edit prop, render the form for adding a new todo
        <>
        <input type="text"
        placeholder='Add a todo'
        value={input}
        name='text'
        className='todo-input'
        onChange={handleChange}
        ref={inputRef}
    />
    <button className='todo-button' > Add todo </button>
    </>
    )}

    </form>
    )
}

export default TodoForm
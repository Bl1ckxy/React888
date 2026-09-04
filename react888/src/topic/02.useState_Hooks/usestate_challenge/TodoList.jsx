import { useState } from 'react';

const TodoList = () => {
    const [todo, setTodo] = useState([]);
    const [inputValue, setInputValue] = useState('');

    // 1. Update state when the user types in the input
    const handleChange = (e) => {
        setInputValue(e.target.value);
    };

    // 2. Handle adding the new task on form submit
    const handleSubmit = (e) => {
        e.preventDefault();

        // Only add if the input is not just whitespace
        if (inputValue.trim() !== '') {
            setTodo([...todo, inputValue]); // Add new task to the array
            setInputValue(''); // Clear the input field
        }
    };

    return (
        <div>
            <h1>Todo List</h1>
            <form onSubmit={handleSubmit}>
                <input 
                    type="text" 
                    placeholder="Enter a task" 
                    value={inputValue}  
                    onChange={handleChange}
                />
                <button type="submit">Add Task</button>
            </form>

            {/* 3. Display the list of tasks */}
            <ul>
                {todo.map((task, index) => (
                    <li key={index}>{task}</li>
                ))}
            </ul>
        </div>
    );
};

export default TodoList;
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { add } from './TodoActions';

const ReduxTodoList = () => {
    const [todoTitle, setTodoTitle] = useState('');
    const dispatch = useDispatch();

    const handleTodo = () => {
        if (todoTitle.trim()) {
            // dispatch(add({ title: todoTitle }));
             dispatch(add({title:todoTitle}))
            setTodoTitle('');
        }
    };

    return (
        <>
            <h2>reduxTodoList</h2>
            <input type="text" value={todoTitle} onChange={(e) => setTodoTitle(e.target.value)} placeholder="Enter the text"/>
            <button onClick={handleTodo}>Add</button>
        </>
    );
};

export default ReduxTodoList;
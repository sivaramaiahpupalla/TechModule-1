import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { editTodo, deleteTodo } from './TodoActions';

const TodoListRedux = ({ id, title }) => {
    const [editing, setEditing] = useState(false);
    const [newTitle, setNewTitle] = useState(title);
    const dispatch = useDispatch();

    const handleEdit = () => {
        setEditing(true);
    };

    const handleSave = () => {
        if (newTitle.trim()) {
            dispatch(editTodo({ id, title: newTitle }));
            setEditing(false);
        }
    };

    const handleDelete = () => {
        dispatch(deleteTodo(id));
    };

    return (
        <>
            {editing ? (
                <li>
                    <input type="text" value={newTitle} onChange={(e) => setNewTitle(e.target.value)}/>
                    <button onClick={handleSave}>SAVE</button>
                </li>
            ) : (
                <li>
                    <p>{title}</p>
                    <div>
                        <button onClick={handleEdit}>Edit</button>
                        <button onClick={handleDelete}>Delete</button>
                    </div>
                </li>
            )}
        </>
    );
};

export default TodoListRedux;
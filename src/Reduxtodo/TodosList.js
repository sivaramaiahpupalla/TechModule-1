import React from 'react';
import { useSelector } from 'react-redux';
import TodoListRedux from './TodoListRedux';

const TodosList = () => {
    const todos = useSelector((state) => state.todos); /
    return (
        <>
            <div>TodosList</div>
            <ul>
                {todos.map((todo) => (
                    <TodoListRedux key={todo.id} id={todo.id} title={todo.title} />
                ))}
            </ul>
        </>
    );
};

export default TodosList;
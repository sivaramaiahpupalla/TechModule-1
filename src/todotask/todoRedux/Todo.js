import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addTask, moveTask, deleteTask } from './TodoAction';

const Todolist = () => {
  const [task, setTask] = useState("");
  const dispatch = useDispatch();
  const tasks = useSelector(state => state.todo.tasks);

const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    dispatch(addTask(task));
    setTask("");
  };

  const CreateTask = (status) => {
    return tasks
      .filter(task => task.status === status)
      .map(task => (
        <li key={task.id}>
          <span>{task.text}</span>
          <div>
            <button onClick={() => dispatch(moveTask(task.id, 'prev'))}>Prev</button>
            <button onClick={() => dispatch(moveTask(task.id, 'next'))}>Next</button>
            <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
          </div>
        </li>
      ));
  };

  return (
    <>
      <div>
        <h1>TodoList</h1>
        <input
          type='text'
          placeholder='Add a task'
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={handleSubmit}>AddTodo</button>
      </div>

      <div>
        <h2>ToDo</h2>
        <ol id='todo'>
          {CreateTask('todo')}
        </ol>
      </div>

      <div>
        <h2>InProgress</h2>
        <ol id='inprogress'>
          {CreateTask('inprogress')}
        </ol>
      </div>

      <div>
        <h2>Done</h2>
        <ol id='done'>
          {CreateTask('done')}
        </ol>
      </div>
    </>
  );
};

export default Todolist;
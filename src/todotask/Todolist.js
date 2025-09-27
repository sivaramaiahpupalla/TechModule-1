import React, { useState } from 'react';

const Todolist = () => {
  const [task, setTask] = useState("");
  const [renderTasks, setRenderTasks] = useState([]);   

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;

    const id = Date.now().toString(); 

    const newTask = {
      id,
      text: task,
      status: 'todo',
    };

    setRenderTasks(prev => ([...prev, { ...newTask }]));
    setTask(""); 
  };

  const moveTask = (id, direction) => {
    setRenderTasks(prevTasks => {
      const updatedTasks = [...prevTasks];
      const taskIndex = updatedTasks.find(task => task.id === id);

      if (taskIndex === -1) return prevTasks;

      const task = updatedTasks[taskIndex];

      if (!task) return prevTasks;

      if (direction === 'next') {
        if (task.status === 'todo') task.status = 'inprogress';
        else if (task.status === 'inprogress') task.status = 'done';
      } else if (direction === 'prev') {
        if (task.status === 'inprogress') task.status = 'todo';
        else if (task.status === 'done') task.status = 'inprogress';
      }

      return [...updatedTasks, { ...task }];
    });
  };

  const handleDelete = (id) => {
    setRenderTasks(prevTasks => {
      const updatedTasks = prevTasks.filter(task => task.id !== id);
      return updatedTasks;
    });
  };

  const CreateTask = (status) => {
    return renderTasks
      .filter(task => task.status === status).map(task => (
        <li key={task.id}>
        <span>{task.text}</span>
          <div>
          <button onClick={() => moveTask(task.id, 'prev')}>Prev</button>
            <button onClick={() => moveTask(task.id, 'next')}>Next</button>
            <button onClick={() => handleDelete(task.id)}>Delete</button>
          </div>
        </li>
    ));
  };

  return (
    <>
      <div>
        <h1>TodoList</h1>
        <input type='text' placeholder='Add a task' value={task} onChange={(e) => setTask(e.target.value)} />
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

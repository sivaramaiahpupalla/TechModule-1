// import React, { useState } from 'react';
// import './crud.css'

// const Task = ({ task, status, onDelete, onEdit, onMove }) => {
//   return (
//     <li className="task-item">
//       <span>{task}</span>
//       <button className="edit" onClick={() => onEdit(task, status)}>Edit</button>
//       <button className="delete" onClick={() => onDelete(task, status)}>Delete</button>
//       {status !== 'done' && (
//         <button className="move" onClick={() => onMove(task, status)}>Move to Next</button>
//       )}
//     </li>
//   );
// };

// const Todo = () => {
//   const [taskInput, setTaskInput] = useState('');
//   const [tasks, setTasks] = useState({
//     todo: [],
//     inProgress: [],
//     done: []
//   });

//   const addTask = () => {
//     if (taskInput.trim()) {
//       setTasks(prevTasks => ({
//         ...prevTasks,
//         todo: [...prevTasks.todo, taskInput]
//       }));
//       setTaskInput('');
//     }
//   };

//   const deleteTask = (task, status) => {
//     setTasks(prevTasks => ({
//       ...prevTasks,
//       [status]: prevTasks[status].filter(t => t !== task)
//     }));
//   };

//   const editTask = (task, status) => {
//     const newTask = prompt('Edit your task:', task);
//     if (newTask && newTask.trim()) {
//       setTasks(prevTasks => ({
//         ...prevTasks,
//         [status]: prevTasks[status].map(t => (t === task ? newTask : t))
//       }));
//     }
//   };

//   const moveTask = (task, fromStatus) => {
//     const nextStatus = fromStatus === 'todo' ? 'inProgress' : fromStatus === 'inProgress' ? 'done' : null;
//     if (nextStatus) {
//       setTasks(prevTasks => ({
//         ...prevTasks,
//         [fromStatus]: prevTasks[fromStatus].filter(t => t !== task),
//         [nextStatus]: [...prevTasks[nextStatus], task]
//       }));
//     }
//   };

//   return (
//     <div className="app">
//       <div className="input-container">
//         <input 
//           type="text" 
//           value={taskInput} 
//           onChange={(e) => setTaskInput(e.target.value)} 
//           placeholder="Enter a task" 
//         />
//         <button onClick={addTask}>Add Task</button>
//       </div>

//       <div className="columns">
//         <div className="column">
//           <h3>To-Do</h3>
//           <ul>
//             {tasks.todo.map(task => (
//               <Task 
//                 key={task}
//                 task={task}
//                 onDelete={deleteTask}
//                 onEdit={editTask}
//                 onMove={moveTask}
//                 status="todo"
//               />
//             ))}
//           </ul>
//         </div>

//         <div className="column">
//           <h3>In Progress</h3>
//           <ul>
//             {tasks.inProgress.map(task => (
//               <Task 
//                 key={task}
//                 task={task}
//                 onDelete={deleteTask}
//                 onEdit={editTask}
//                 onMove={moveTask}
//                 status="inProgress"
//               />
//             ))}
//           </ul>
//         </div>

//         <div className="column">
//           <h3>Done</h3>
//           <ul>
//             {tasks.done.map(task => (
//               <Task 
//                 key={task}
//                 task={task}
//                 onDelete={deleteTask}
//                 onEdit={editTask}
//                 onMove={moveTask}
//                 status="done"
//               />
//             ))}
//           </ul>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Todo;


import React, { useState } from 'react';
import './crud.css';

const TaskManager = () => {
  const [taskInput, setTaskInput] = useState('');
  const [tasks, setTasks] = useState([]);

  const addTask = () => {
    if (taskInput.trim() === '') return;

    const newTask = {
      text: taskInput,
      status: 'todo',
    };
    
    setTasks([...tasks, newTask]);
    setTaskInput('');
  };

  const moveTask = (id, direction) => {
    setTasks(tasks.map(task => {
      if (task.id === id) {
        let newStatus = task.status;
        if (direction === 'next') {
          if (task.status === 'todo') newStatus = 'inProgress';
          if (task.status === 'inProgress') newStatus = 'done';
        } else if (direction === 'prev') {
          if (task.status === 'inProgress') newStatus = 'todo';
          if (task.status === 'done') newStatus = 'inProgress';
        }
        return { ...task, status: newStatus };
      }
      return task;
    }));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const renderTasks = (status) => {
    return tasks.filter(task => task.status === status).map(task => (
      <div key={task.id} className="task">
        <span>{task.text}</span>
        <div>
          <button onClick={() => moveTask(task.id, 'next')}>Next</button>
          <button onClick={() => moveTask(task.id, 'prev')}>Prev</button>
          <button onClick={() => deleteTask(task.id)}>Delete</button>
        </div>
      </div>
    ));
  };

  return (
    <div className="task-manager">
      <h1>Task Manager</h1>

      <div>
        <input
          type="text"
          value={taskInput}
          onChange={(e) => setTaskInput(e.target.value)}
          placeholder="Enter a task"
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <div className="container" id="todoContainer">
        <h3>To Do</h3>
        {renderTasks('todo')}
      </div>

      <div className="container" id="inProgressContainer">
        <h3>In Progress</h3>
        {renderTasks('inProgress')}
      </div>

      <div className="container" id="doneContainer">
        <h3>Done</h3>
        {renderTasks('done')}
      </div>
    </div>
  );
};

export default TaskManager;

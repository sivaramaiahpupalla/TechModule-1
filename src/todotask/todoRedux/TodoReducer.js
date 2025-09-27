import { ADD_TASK, MOVE_TASK, DELETE_TASK } from './TodoAction';

const initialState = {
  tasks: []
};

export default function todoReducer(state = initialState, action) {
  switch (action.type) {

    case ADD_TASK: {

      const id = Date.now().toString();

      return {
        ...state, tasks: [...state.tasks, { id, text: action.payload.text, status: 'todo' }]
      };
    }
    case MOVE_TASK: {
      return {
        ...state, tasks: state.tasks.map(task => {
          if (task.id !== action.payload.id) return task;
          let status = task.status;
          if (action.payload.direction === 'next') {
            if (status === 'todo') status = 'inprogress';
            else if (status === 'inprogress') status = 'done';
          } else if (action.payload.direction === 'prev') {
            if (status === 'inprogress') status = 'todo';
            else if (status === 'done') status = 'inprogress';
          }
          return { ...task, status };
        })
      };
    }
    case DELETE_TASK: {
      return {
        ...state,
        tasks: state.tasks.filter(task => task.id !== action.payload.id)
      };
    }
    default:
      return state;
  }
}
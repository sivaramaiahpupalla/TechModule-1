export const ADD_TASK = 'ADD_TASK';
export const MOVE_TASK = 'MOVE_TASK';
export const DELETE_TASK = 'DELETE_TASK';

export const addTask = (text) => ({
  type: ADD_TASK,
  payload: { text }
});

export const moveTask = (id, direction) => ({
  type: MOVE_TASK,
  payload: { id, direction }
});

export const deleteTask = (id) => ({
  type: DELETE_TASK,
  payload: { id }
});
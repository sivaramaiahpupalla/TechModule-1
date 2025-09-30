import { createStore } from 'redux';

const initialState = {
    todos: [],
    nextId: 1
};

function todoreducer(state = initialState, action) {
    switch (action.type) {
        case 'add': {
            const newTodo = { id: state.nextId, title: action.payload.title };
            return {
                ...state,
                todos: [...state.todos, newTodo],
                nextId: state.nextId + 1
            };
        }
        case 'edit': {
            return {
                ...state,
                todos: state.todos.map(
                    (todo) =>
                        todo.id === action.payload.id
                            ? { ...todo, title: action.payload.title }
                            : todo
                )
            };
        }
        case 'delete': {
            return {
                ...state,
                todos: state.todos.filter(
                    (todo) => todo.id !== action.payload.id
                )
            };
        }
        default: {
            return state;
        }
    }
}

const store = createStore(todoreducer);

export default store;
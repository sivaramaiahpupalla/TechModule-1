import {configureStore} from '@reduxjs/toolkit';
import todoReducer from './TodoReducer';

 const rootReducer = configureStore({
  reducer:{todo: todoReducer}
});

export default rootReducer
// const store = createStore(rootReducer);


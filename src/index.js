import React from 'react';
import ReactDOM from 'react-dom/client';

import App from './App';
import reportWebVitals from './reportWebVitals';
// import store from './Reduxtodo/RTKTodo/RTKtodoStore';
import { Provider } from 'react-redux';
import store from './Reduxtodo/TodoStore'
// import mmmm from './todotask/todoRedux/Storetodo'


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  
  <Provider store={store}>
    <App />
    </Provider>
 
    
 
);


reportWebVitals();

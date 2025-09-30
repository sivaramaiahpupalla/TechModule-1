import {configureStore} from '@reduxjs/toolkit';

import counterReducer from './RTKSlice';
import authSlice from './RTKSlice'





const store = configureStore({
    reducer:{
        counter: counterReducer,
        auth:authSlice
    }
})

export default store;
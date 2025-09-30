

import { createSlice } from "@reduxjs/toolkit";


const counterSlice = createSlice({
    name:'counter',
    initialState:{
        value:0,
    },
    reducers:{
        increment:state=>{
            state.value +=1;
        },
        decrement:state=>{
            if(state.value>0){
            state.value -=1;
            }
        },
        IncrementByAmount:(state,action)=>{
            state.value +=action.payload;
        }
    },
})


const authSlice = createSlice({
    name:'auth',
    initialState:{
        isLoggedin:false
    },
    reducers: {
        login: (state) => {
            state.isLoggedin = true;
        },
        logout: (state) => {
            state.isLoggedin = false;
        }
    }
})


export const {login,logout} = authSlice.actions;

export const { increment,decrement,IncrementByAmount} = counterSlice.actions;

export default counterSlice.reducer;
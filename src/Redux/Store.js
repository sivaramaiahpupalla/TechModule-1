// import { combineReducers, createStore } from 'redux';

// const initialState = {
//     balance: 0,
//     fullName: "",
//     mobile: null,

// }


// // reducer function is used to modified the state

// function accountReducer(state = initialState, action) {
//     if (action.type === 'deposit') {
//         return { ...state, balance: state.balance + +action.payload }

//     }
//     else if (action.type === 'withdraw') {
//         return { ...state, balance: state.balance - +action.payload }
//     }
//     else if (action.type === 'mobileUpdate') {
//         return { ...state, mobile: action.payload }
//     }
//     else if (action.type === 'Nameupdate') {
//         return { ...state, fullName: action.payload }
//     }
//     else if(action.type ==='reset'){
//         return {...state,balance:0,mobile:'',fullName:''}
//     }
//     else 
//         return state;

// }



// function transactionreducer(state=[],action) {
//     switch(action.type){
//         case "AddTransaction" :{
//             let payload={
//                 id: action.payload.id,
//                 amount: action.payload.amount,
//                 type: action.payload.type,
//                 date: action.payload.date
//             }
//             return [...state,payload]
//         }
//         default :
//             return state
//     }
// }





// let rootReducer =combineReducers(
//     {
//       account:accountReducer,
//       transaction: transactionreducer 
//     }
// )





 
// // dispatch({ type: 'withdraw', payload: 1000 })
// // dispatch({ type: 'mobileUpdate', payload: '7674843429' })
// // dispatch({ type: 'Nameupdate', payload: 'Sivaramaiah' })



// const store =   createStore(rootReducer);

// // console.log(store.getState())
// // store.dispatch({ type: 'deposit', payload: 1000 })

// // store.dispatch({type:'mobileUpdate',payload:'7674843429'})
// // store.dispatch({ type: 'Nameupdate', payload: 'Sivaramaiah' })
// // store.dispatch({type:'withdraw',payload:1000 })
// // console.log(store.getState())


// export default store;

import { applyMiddleware, createStore } from "redux";
import {thunk} from "redux-thunk"

const initialState ={
  userDta :{

  }  
}


function userReducer (state=initialState,action){
    switch(action.type){
        case 'Add':{
            return {...state,userData:action.payload}
        }
        default : 
        {
            return state;
        }
    }
}

const store = createStore(userReducer,applyMiddleware(thunk))

export default store;
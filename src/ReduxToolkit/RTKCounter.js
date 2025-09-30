import React from 'react'
import { decrement, increment,IncrementByAmount } from './RTKSlice'
import {useDispatch,useSelector} from 'react-redux'


const RTKCounter = () => {
    const dispatch =useDispatch();
    const count = useSelector((state)=>state.counter.value);
    
  return (
    <>
    <div>
     <h2>CounterApp</h2>

     <h1>Counter: {count}</h1>
      <button onClick={() => dispatch(decrement())}>Decrement</button>{"   "}
      <button onClick={() => dispatch(increment())}>Increment</button>{"   "}
      <button onClick={() => dispatch(IncrementByAmount(5))}>+5</button>
    </div>
    </>
  )
}

export default RTKCounter
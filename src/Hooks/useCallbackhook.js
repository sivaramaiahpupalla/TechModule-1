import React, { useCallback } from 'react'
import { useState } from  'react';
import HeaderComponent from './headerc';

const Callbackhook = () => {

    const [count,setCount]=useState(0);

    const newFun = useCallback(()=>{
        console.log("This is useCallback hook",count);
    },[count]);

  return (
    <>
        <HeaderComponent newfun={newFun} />
       <h1>{count}</h1>
       <button onClick={()=>setCount(prev=>prev+1)}>Clickme</button>
    </>
  )
}

export default Callbackhook;
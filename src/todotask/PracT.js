import React, { useCallback } from 'react'
import { useState } from  'react';
import PracticeCompo from './PracticeCompo';


const Callbackhook = () => {

    const [count,setCount]=useState(0);

    const newFun = useCallback(()=>{
        console.log("This is useCallback hook",count);
    },[count]);

  return (
    <>
        <PracticeCompo newFunc={newFun} />
        
       <h1>{count}</h1>
       <button onClick={()=>setCount(prev=>prev+1)}>Clickme</button>
    </>
  )
}

export default Callbackhook;
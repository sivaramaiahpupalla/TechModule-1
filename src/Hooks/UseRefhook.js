// import React, { useEffect, useRef } from 'react'
// import {useState}from 'react';

// const UseRefhook = () => {
//     const [value,setValue]=useState(0)

//     const count =useRef(0);
//     console.log(count);

//     useEffect(()=>{
//         count.current = count.current+1;
//     });
//     // const [count,setCount]=useState(0)

//     // useEffect(()=>{
//     //     setCount(prev=>prev+1)
//     // }, [])
//   return (
//     <>
//      <button onClick={()=>{setValue(prev=>prev-1)}}>-1</button>
//      <h1>{value}</h1>
//      <button onClick={()=>{setValue(prev=>prev+1)}}>+1</button>
//      <h1>Render Count:{count.current}</h1>
//     </>
//   )
// }

// export default UseRefhook

import React from 'react'
import { useRef } from 'react';

const UseRefhook = () => {
    const inputElement = useRef();

    const buttonClikc=()=>{
       console.log(inputElement.current);
       inputElement.current.style.background = 'blue';
        
    }
  return (
    <>
    <input  ref={inputElement} type='text' />
    <button onClick={buttonClikc}>Click Here</button>
    </>
  )
}

export default UseRefhook
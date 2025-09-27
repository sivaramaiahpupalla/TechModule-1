import React from 'react'
import { useEffect,useState } from 'react';

const UseEffect = () => {
    const [count,setCount]=useState(0);

    // useEffect(() => {
    //     setTimeout(()=>{
    //         setCount(prev=>prev+1)
    //     },2000)
  
    //  });

    // useEffect(()=>{
    //     setTimeout(()=>{
    //         setCount(count=>count+1);

    //     },2000)
    // },[])

    useEffect(()=>{
        setTimeout(() => {
            setCount(count=>count+1);
        }, 2000);
    },[count])

return (
  <>
    <h1>I've rendered {count} times!</h1>
  </>
)
}

export default UseEffect
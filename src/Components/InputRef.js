import React, { useState,useRef } from 'react';



// const list =[];
const InputRef = () => {
    
    const[count,setCount]=useState(0)
    const reference =useRef({name:"Arvind",age:23});

     console.log(reference);
    // list.push(user);
    // if(list.length ===2){
    //     console.log(list);
    //     console.log(list[0]===list[1]);
    // }
    const UpdateName= ()=>{
        reference.current.name="Arvind Samudrala";
    };


    return (
        <div>
            
            <h1>UseRef Hook</h1>
            <p>count:{count}</p>
            <button onClick={()=>setCount(count+1)}>Increment</button>
            <button onClick={UpdateName}>Update</button>
        </div>
    );
}
export default InputRef;
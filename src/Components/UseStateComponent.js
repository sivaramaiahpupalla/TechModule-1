import React from 'react'
import { useState } from 'react'

const UseStateComponent = () => {

    const [username, setUsername] = useState("");


    const handleChange = (e) => {
        setUsername(e.target.value);
       
    }

    function handleSubmit(e) {
        e.preventDefault();
        console.log("Submited:",username);
   }
   
  return (
    <div>
        <label id='username'>UserName:</label>
       <input type='text' id='username' value={username} onChange={handleChange} />
       <button onClick={handleSubmit}>Submit</button>
    </div>
  )
}

export default UseStateComponent;
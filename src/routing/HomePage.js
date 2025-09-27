import React from 'react'
import './router.css'
import {useState} from 'react';
import { useNavigate,useLocation } from 'react-router-dom';

const HomePage = () => {
  const navigate=useNavigate();
  const location = useLocation();
  
  const [data,setData] =useState(location?.state?.data ?? "")

// console.log("ff",location)

 
  

  const handleChange=(e)=>{
    setData(e.target.value);
    
    console.log(e.target.value);
  }

  const handleAbout=(e)=>{
    
    navigate('/About',{state:{data}})
    
}
  const handleMenu=(e)=>{
   
    navigate('/Menu',{state:{data}})
    
}
 const handleContact=(e)=>{
    
    navigate('/Contact',{state:{data}})
    
}
  return (
    
   <div className='Container'>
    <p>HomePage</p>
    <input type='text' value={data}  onChange={handleChange}/>
    <button onClick={handleMenu}>Menu</button>
    <button onClick={handleAbout}>About</button>
    <button onClick={handleContact}>Contact</button>
   </div>


  )
}

export default HomePage
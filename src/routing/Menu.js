import React from 'react'
import './router.css'
import {useNavigate,useLocation} from 'react-router-dom';

const Menu = () => {
   const navigate =useNavigate();
    const location =useLocation();
     const { data } = location.state || {}; 
  return (
    <div className='Container'>
      <p>Data From the HomePage:{data}</p>
        <button onClick={()=>navigate('/',{state:{data}})}>Home</button>
        <button onClick={()=>navigate('/Contact')}>Contact</button>
        <button>About</button>
    </div>
  )
}

export default Menu
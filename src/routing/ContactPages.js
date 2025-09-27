import React from 'react'
import { useNavigate,useLocation } from 'react-router-dom'
import './router.css'


const ContactPages = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { data } = location.state || {}; 
  return (
    <div className='Container'>
      <p>Data From HomePage :{data}</p>
        <button onClick={()=>navigate('/',{state:{data}})}>Home</button>
        <button onClick={()=>navigate('/Menu')}>Menu</button>
    </div>
  )
}

export default ContactPages
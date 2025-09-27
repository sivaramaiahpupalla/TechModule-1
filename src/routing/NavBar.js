import React from 'react';
 import { useNavigate } from 'react-router-dom';
 import './router.css'; 

const NavBar = () => {
   const navigate = useNavigate();

  return (
    <div className="navbar">
      <ul >
        <li className='items' onClick={()=>navigate('/')}>Home</li>
        <li className='items' onClick={()=>navigate('/Menu')} >Menu</li>
        <li className='items' onClick={()=>navigate('/Contact')} >Contact</li>
        <li className='items' onClick={()=>navigate('/About')}>About</li>
      </ul>
    </div>
  );
};

export default NavBar;

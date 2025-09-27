import React from 'react'
import { useState } from 'react';
import './Test2.css';
import { useNavigate } from 'react-router-dom'

const ChangePassword = () => {
    const [Inputtxt,setInputtxt] =useState('');
    const [psswrd,setpsswrd] =useState('');

    const navigate= useNavigate();

    const handleChnagePswrd = () => {
        sessionStorage.setItem('username', Inputtxt);
        sessionStorage.setItem('password', psswrd);
        navigate('/')
    }

  return (
    <>
    <div className='Changepassword'>
    <div>
      <h2>ChangePassword</h2>

    </div>
    <div className='inputfield'>
        <label>Username:</label>
        <input type='text' value={Inputtxt} onChange={(e)=>setInputtxt(e.target.value)} /><br></br>
        <label>Password:</label>
        <input type='password' value ={psswrd} onChange={(e)=>setpsswrd(e.target.value)} /><br></br>
        <button onClick={handleChnagePswrd}>ChangePassword</button>
    </div>
    </div>
    </>
  )
}

export default ChangePassword
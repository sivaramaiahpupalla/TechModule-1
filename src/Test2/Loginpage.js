import React from 'react'
import {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import './Test2.css';


const Loginpage = () => {

    const[username,setUsername]=useState('');
    const[password,setpassword]=useState('');
    // const[Login,setLogin] =useState('');

    const navigate = useNavigate();


    const handleSubmit = () =>{
        let a=sessionStorage.getItem('username',username);
        let b=sessionStorage.getItem('password',password);
        if(username === a && password === b){
            console.log("Login Sucessfully with changepassword");
            navigate('/WorkOrderpage');
        }
        else if((username === '121')&& (password === '121')){
            console.log("Login Sucessfully With 121");
            navigate('/WorkOrderpage')
        }
        else if((username === '2054') && (password ==='2054')){
            console.log("Login Sucessfully With 2054");
            navigate('/WorkOrderpage')
        }
        else {
            alert("Given credentials are Wrong Give me Correct username and password");
        }

    }

    const handleClose =() =>{
        navigate('/HomePage')

    }
  return (
    <>
    <div className='Loginpage'>
        <h2 style={{marginLeft: '40px', color: 'blue'}}>Login Page</h2>

        <div>
            <label>Username:</label>
            <input type='text' value={username} onChange={(e) =>setUsername(e.target.value)}  required/><br></br>
            <label>Password:</label>
            <input type='password' value={password} onChange={(e) =>setpassword(e.target.value)} required />
           
           
           <div style={{marginTop:'20px'}}>
            <button onClick={handleSubmit}>Submit</button>
            <button onClick={handleClose}>❌</button>
            </div>
        </div>
    </div>
    </>
    
  )
}

export default Loginpage
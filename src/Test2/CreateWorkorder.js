import React from 'react'
import './Test2.css';
import { useNavigate } from 'react-router-dom';
import Header from './Header';


const CreateWorkorder = () => {
  const navigate = useNavigate();
  return (
    <>
    <Header />
    <div className='createworkorder'>
         <h3>Work Order</h3>
         <button style={{ background: "blue", color: "white", borderRadius: "26px",height:'38px'}} onClick={() => {
            navigate('/inputField');
         }}>➕CreateWorkOrder</button>
    </div>
    </>
  )
}

export default CreateWorkorder
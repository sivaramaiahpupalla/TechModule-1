import React from 'react'
import './Test2.css';
import { useNavigate } from 'react-router-dom';
import Header from './Header';
import { useState } from 'react';

const Equipment = () => {
    const [equipment, setEquipment] = useState('');
    const [counteqipment, setCountequipment] = useState([]);
  const navigate = useNavigate();

  const handleAddEquipment = () => {
    if (equipment) {
        setCountequipment([...counteqipment, equipment]);
        setEquipment('');
       
    }
    else {
        alert('please Add Equipment');
    }
    
    
  }

  const handleBack = (e) => {
    e.preventDefault();
    sessionStorage.setItem('counteqipment', counteqipment.length);
    navigate('/WorkOrderpage');
  }

  return (
    <>
    <Header />
    <div className='workordercount'>
        <h2>Equipment</h2>
        <p>This is the equipment component.</p>
        <input type='text' placeholder='Add Equipment...' value={equipment} onChange={(e) => setEquipment(e.target.value)} />
        <br />
        <button onClick={handleAddEquipment}>+Add Equipment</button>
        <button  style={{margin: '10px'}} onClick={handleBack}>Back</button>



        {/* () => navigate('/WorkOrderpage', { state: { 
             counteqipment:counteqipment,
              length:counteqipment.length }
               })} */}
             
    </div>
    {counteqipment.length > 0 && (
        <div  className='workordercount-list'>
          <h3>Added Equipments:</h3>
          
            {counteqipment.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          
    </div>
      )}
    </>
  )
}

export default Equipment
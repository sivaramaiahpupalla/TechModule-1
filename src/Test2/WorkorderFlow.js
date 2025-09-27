import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Test2.css';
import Header from './Header';

const WorkorderFlow = () => {
  const navigate = useNavigate();
  
  
  const [workorder, setWorkorder] = useState('');
  const [workorderList, setWorkorderList] = useState([]);

  const handleAddWorkorder = () => {
    if (workorder) {
      
      setWorkorderList([...workorderList, workorder]);
      setWorkorder('');
      
    //   navigate('/WorkOrderpage', );
    } else {
      alert('Please enter a workorder.');
    }
  };

    const handleback = (e) => {
        e.preventDefault();
        sessionStorage.setItem('workorderList', workorderList.length);
        navigate('/WorkOrderpage');
    }



  return (
    <>
      <Header />
      <div className='workordercount'>
        <h2>Workorder Flow</h2>
        <p style={
            {color:'blue'}
        }>This is the workorder flow component.</p>

        <input type="text" placeholder="Create the WorkOrder..." value={workorder} onChange={(e) => setWorkorder(e.target.value)} />
        <br></br>
        <button onClick={handleAddWorkorder }>+ Add Workorder</button>
        <button style={{ margin: '10px' }} onClick={handleback}>Back</button>
      </div>


      {/* ,{state: {
        workorderList: workorderList.length,
        workorder: workorder
      }} */}

      
      {workorderList.length > 0 && (
        <div className='workordercount-list'>
          <h3>Added Workorders:</h3>
          
            {workorderList.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
            
           </div>
       )}
    </>
  );
};

export default WorkorderFlow;
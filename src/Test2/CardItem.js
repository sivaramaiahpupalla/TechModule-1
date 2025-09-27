import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useState } from 'react';

const CardItem = ({name,id,customer,date}) => {
  const [note,setNote] = useState('');
  const [input,setInput] = useState('');
  const navigate =useNavigate();



  const handleNote = () => {
    

    setNote(true);



  }


  const AdddatatofileRoom =(e)=>{
    e.preventDefault(); 
   
    setNote(true);
    setNote(e.target.value);
    
    
    navigate('/FileRoompage',{state:{input}});
  }

  
  

  return (
    <div className="workdata">
      <div className="card">
        <div>
          <p onClick={() => navigate('/inputField')}>WorkOrder: {name} # {id} {customer} Date: {date}</p>
          <div className="undertxt">
            <p onClick={() => navigate('/WorkOrderFlow')}>WorkorderFlow({sessionStorage.getItem('workorderList')})</p>
          <p onClick={() => navigate('/Equipmentpage')}>Equipment({sessionStorage.getItem('counteqipment')})</p>
            <p onClick={() => navigate('/Librarypage')}>
            Library({parseInt(sessionStorage.getItem('workorderList') || '') + parseInt(sessionStorage.getItem('counteqipment') || '')})
          </p>
    </div>
        </div>

        <p className="btns-list">
          <button className="btn" onClick={handleNote}>+note</button>
          <button className="btn">OTRK</button>
          <button className="btn">Tag+</button>
          <button className="btn">M</button>
          <button className="btn">😊</button>
          <button className="btn">share</button>
        </p>
      </div>

      
      {note && <div style={{display:'block',marginLeft:'700px'}}>
    <input type='text' value={input} onChange={(e)=>setInput(e.target.value)} />
    <button onClick={AdddatatofileRoom}>AddTask</button>
   </div>}
      
    </div>
  );
};

export default CardItem;

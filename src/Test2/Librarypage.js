import React from 'react'
import { useNavigate } from 'react-router-dom';
import './Test2.css';
import Header from './Header';


const Librarypage = () => {
  const navigate = useNavigate();

  const handleAddLibraryItem = () => {
   
  }

  return (
    <>
    <Header />
    <div  className='workordercount'>
        <h2>Library Page</h2>
        <p>This is the library page component.</p>

        
        <button onClick={handleAddLibraryItem}>+Add Library Item</button>
        <button  style={{ margin: '10px' }} onClick={() => navigate('/WorkOrderpage')}>Back</button>
    </div>
    </>
  )
}

export default Librarypage
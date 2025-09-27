import React, { useState } from 'react'
import { WorkDetails as initialWorkDetails } from './Compo'
import Header from './Header'
import { useNavigate } from 'react-router-dom'
import { useLocation } from 'react-router-dom'


const Customerspage = (props) => {
  const [workDetails, setWorkDetails] = useState(initialWorkDetails);
  const navigate = useNavigate();
  const location =useLocation();
  

   const handleDelete = (index) =>{
    
    
    const updatedWorkDetails = workDetails.filter((_, i) => i !== index);
    setWorkDetails(updatedWorkDetails);
    
    workDetails.length=0;
    workDetails.push(...updatedWorkDetails);
   }


   const handleCreateCustomer = (e) =>{
  e.preventDefault();
  navigate('/createCustomerpage', { state: { workDetails } });
}


// const newCustomer = location.state?.customer
console.log(workDetails);

   console.log(location);
  return (
    <>
     
    <Header />

    <button className='Customerbtn' onClick={handleCreateCustomer}>CreateCustomer</button>

    
    <div style={{ display: 'flex', justifyContent: 'center', margintop: '200px', position:'relative',top:'100px', alignItems: 'center' }}>
        <h1> This is Customers Page </h1>
    </div>
   <div className='CustomerPage'>
    {workDetails.map((item,index)=>(
     <li key={index}>
      CustomerName:{item.Customer?.name}
      <button onClick={() => handleDelete(index)}>Delete</button>
      </li>
    )
    )}

    {/* <li style={{color:'blue'}}>{newCustomer} <button onClick={()=> handleDelete()}>Delete</button></li> */}
    
   </div>
   
    </>
  )
}

export default Customerspage




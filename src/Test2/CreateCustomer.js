import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { WorkDetails as workDetails } from './Compo'
const CreateCustomer = () => {
    const [customer, setCustomer] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();
    // const location = useLocation();
    // const workDetails = location.state?.workDetails || [];

    const handleAddCustomer = (e) => {
        e.preventDefault();
        
        const exists = workDetails.some(
            (item) => item.Customer?.name?.toLowerCase()===customer.trim().toLowerCase());
        if (exists) {
            alert("Enter the newCustomername");
            return;
           }
           
        workDetails.push({
            Customer:{name:customer}
        })
        // workDetails.forEach((item) => { 
        //     if (item.Customer)
        //  {
        //         item.Customer = {name: customer };
        //         return;
        //     }
        // });
        console.log("push",workDetails)
         setError('');
        navigate('/Customerspage', );
    };

    return (
        <>
        <h1 style={{textAlign:'center',color:'blue'}}>This is CustomerCreationpage</h1>
        <div className='CreateCustomerInput'>
            <h2 style={{color:'blueviolet'}}>CreateCustomer</h2><br />
            <label style={{color:'blue',marginLeft:'-20px'}}>CustomerName:</label>
            <input type='text' value={customer} onChange={(e)=> setCustomer(e.target.value)}/><br />
            <button onClick={handleAddCustomer}>Add</button>
            {error && <div style={{color:'red'}}>{error}</div>}
        </div>
        </>
    );
};

export default CreateCustomer;
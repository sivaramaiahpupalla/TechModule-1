import React, { useState, useEffect } from 'react';

import { useLocation, useNavigate } from 'react-router-dom';
import Header from './Header';




import './InputPage.css';

const InputField = ({
  nameInput, handleNameInput,idInput, handleIdInput,customerInput, handleCustomerInput,onNameEnter, onIdEnter, onCustomerEnter
}) => {
  const location = useLocation();
  const [WorkName, setWorkName] = useState('');
  const [WorkOrderId, setWorkOrderId] = useState('');
  const [NameCustomer, setNameCustomer] = useState('');
  const [dummy,setdummy]=useState("hello")
  const [dateInput,setDateInput] = useState('');

  const[submit,setSubmit]=useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (location.state) {
      setWorkName(location.state.name || '');
      setWorkOrderId(location.state.id || '');
      setdummy(location.state.id)
      setNameCustomer(location.state.customer || '');
    }
  }, [location.state]);

  console.log("Submit",submit)

  const handleSave=(e)=>{
    e.preventDefault();
    setSubmit('Saved Successfully');
    console.log("name",WorkName);
    console.log("id",WorkOrderId);
    console.log("customer",NameCustomer);
    console.log("date",dateInput);
    navigate('/WorkOrderpage',{ state: { name: WorkName, id: WorkOrderId, customer: NameCustomer,realid:dummy ,date:dateInput} });

  }

  return (
    <>
    <Header />
    <div className='InputFields-page'>
      <label>Work Order Name</label>
      <input
        type="text"  placeholder='🔍Name' value={nameInput !== undefined ? nameInput : WorkName}
        onChange={handleNameInput || ((e) => setWorkName(e.target.value))} onKeyDown={onNameEnter}/>
      <label>WorkOrder Number</label>
      <input type="text" placeholder='🔍WorkOrderNumber' value={idInput !== undefined ? idInput : WorkOrderId} onChange={handleIdInput || ((e) => setWorkOrderId(e.target.value))}
         onKeyDown={onIdEnter}/>
      <label>Customers</label>
      <input type="text" placeholder='🔍 CustomerSection' value={customerInput !== undefined ? customerInput : NameCustomer} 
        onChange={handleCustomerInput || ((e) => setNameCustomer(e.target.value))}
        onKeyDown={onCustomerEnter}/>

      <label>Scheduled Date:</label>
      <input type='Date' value={dateInput} onChange={(e) => setDateInput(e.target.value)} />

        <button onClick={handleSave}>Save</button>
      </div>
      </>
   );
};

export default InputField;
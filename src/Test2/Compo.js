import React, { useEffect, useState } from 'react';

import WorkData from './WorkData';
import InputSideBar from './InputSideBar';
import Header from './Header';

import './Test2.css'
import { useLocation } from 'react-router-dom';
import CreateWorkorder from './CreateWorkorder';





 export const WorkDetails = [{
  "id": "10037",
  "name": "Work Order1",
  "tags": null,
  "reason": "9Pack",
  "status": "INVOICE",
  "Customer": {
    "id": 1574,
    "name": "Ashway111",
    "email": "test@gmail.com",
    "phone": "+1 888 888 8888",
    "address": {
      "zip": "52455",
      "city": "Hyd29",
      "state": "Tg",
      "street_1": "hydherabad44"
    },
    "latitude": 0,
    "longitude": 0,
    "contact_id": 2899
  },
  "Technician": {
    "note": "",
    "status": "INVOICE",
    "uuid_id": null,
    "scheduled": "2025-09-16",
    "sponsor_id": 1,
    "modified_by": 14249,
    "assignment_id": 22198,
    "work_order_id": 10037,
    "scheduled_time": "03:00:00+00",
    "transaction_id": null,
    "technician_code": "9999",
    "interface_number": "10037"
  },
  "contact_id": "2890",
  "MemoryBorad": 0,
  "attachments": null,
  "description": "des",
  "status_data": {
    "color": "#a9c8ec",
    "status": "INVOICE",
    "status_id": 277,
    "sponsor_id": 1
  },
  "problem_code": "9Pack",
  "request_date": "2025-09-16T11:23:54.132+00:00",
  "workflow_count": 0,
  "equipment_count": 1,
  "interfacenumber": "10037",
  "work_order_type": "Outdoor",
  "attachments_count": 0
},

{
  "id": "10038",
  "name": "Work Order2",
  "tags": null,
  "reason": "9Pack",
  "status": "INVOICE",
  "Customer": {
    "id": 1574,
    "name": "Ashway222",
    "email": "test@gmail.com",
    "phone": "+1 888 888 8888",
    "address": {
      "zip": "52455",
      "city": "Hyd29",
      "state": "Tg",
      "street_1": "hydherabad44"
    },
    "latitude": 0,
    "longitude": 0,
    "contact_id": 2899
  },
  "Technician": {
    "note": "",
    "status": "INVOICE",
    "uuid_id": null,
    "scheduled": "2025-09-16",
    "sponsor_id": 1,
    "modified_by": 14249,
    "assignment_id": 22198,
    "work_order_id": 10037,
    "scheduled_time": "03:00:00+00",
    "transaction_id": null,
    "technician_code": "9999",
    "interface_number": "10037"
  },
  "contact_id": "2890",
  "MemoryBorad": 0,
  "attachments": null,
  "description": "des",
  "status_data": {
    "color": "#a9c8ec",
    "status": "INVOICE",
    "status_id": 277,
    "sponsor_id": 1
  },
  "problem_code": "9Pack",
  "request_date": "2025-09-16T11:23:54.132+00:00",
  "workflow_count": 0,
  "equipment_count": 1,
  "interfacenumber": "10037",
  "work_order_type": "Outdoor",
  "attachments_count": 0
}, {
  "id": "10039",
  "name": "Work Order3",
  "tags": null,
  "reason": "9Pack",
  "status": "INVOICE",
  "Customer": {
    "id": 1574,
    "name": "Ashway333",
    "email": "test@gmail.com",
    "phone": "+1 888 888 8888",
    "address": {
      "zip": "52455",
      "city": "Hyd29",
      "state": "Tg",
      "street_1": "hydherabad44"
    },
    "latitude": 0,
    "longitude": 0,
    "contact_id": 2899
  },
  "Technician": {
    "note": "",
    "status": "INVOICE",
    "uuid_id": null,
    "scheduled": "2025-09-16",
    "sponsor_id": 1,
    "modified_by": 14249,
    "assignment_id": 22198,
    "work_order_id": 10037,
    "scheduled_time": "03:00:00+00",
    "transaction_id": null,
    "technician_code": "9999",
    "interface_number": "10037"
  },
  "contact_id": "2890",
  "MemoryBorad": 0,
  "attachments": null,
  "description": "des",
  "status_data": {
    "color": "#a9c8ec",
    "status": "INVOICE",
    "status_id": 277,
    "sponsor_id": 1
  },
  "problem_code": "9Pack",
  "request_date": "2025-09-16T11:23:54.132+00:00",
  "workflow_count": 0,
  "equipment_count": 1,
  "interfacenumber": "10037",
  "work_order_type": "Outdoor",
  "attachments_count": 0
},
{
  "id": "10040",
  "name": "Work Order4",
  "tags": null,
  "reason": "9Pack",
  "status": "INVOICE",
  "Customer": {
    "id": 1574,
    "name": "Ashway444",
    "email": "test@gmail.com",
    "phone": "+1 888 888 8888",
    "address": {
      "zip": "52455",
      "city": "Hyd29",
      "state": "Tg",
      "street_1": "hydherabad44"
    },
    "latitude": 0,
    "longitude": 0,
    "contact_id": 2899
  },
  "Technician": {
    "note": "",
    "status": "INVOICE",
    "uuid_id": null,
    "scheduled": "2025-09-16",
    "sponsor_id": 1,
    "modified_by": 14249,
    "assignment_id": 22198,
    "work_order_id": 10037,
    "scheduled_time": "03:00:00+00",
    "transaction_id": null,
    "technician_code": "9999",
    "interface_number": "10037"
  },
  "contact_id": "2890",
  "MemoryBorad": 0,
  "attachments": null,
  "description": "des",
  "status_data": {
    "color": "#a9c8ec",
    "status": "INVOICE",
    "status_id": 277,
    "sponsor_id": 1
  },
  "problem_code": "9Pack",
  "request_date": "2025-09-16T11:23:54.132+00:00",
  "workflow_count": 0,
  "equipment_count": 1,
  "interfacenumber": "10037",
  "work_order_type": "Outdoor",
  "attachments_count": 0

},
{
  "id": "10041",
  "name": "Work Order5",
  "tags": null,
  "reason": "9Pack",
  "status": "INVOICE",
  "Customer": {
    "id": 1574,
    "name": "Ashway555",
    "email": "test@gmail.com",
    "phone": "+1 888 888 8888",
    "address": {
      "zip": "52455",
      "city": "Hyd29",
      "state": "Tg",
      "street_1": "hydherabad44"
    },
    "latitude": 0,
    "longitude": 0,
    "contact_id": 2899
  },
  "Technician": {
    "note": "",
    "status": "INVOICE",
    "uuid_id": null,
    "scheduled": "2025-09-16",
    "sponsor_id": 1,
    "modified_by": 14249,
    "assignment_id": 22198,
    "work_order_id": 10037,
    "scheduled_time": "03:00:00+00",
    "transaction_id": null,
    "technician_code": "9999",
    "interface_number": "10037"
  },
  "contact_id": "2890",
  "MemoryBorad": 0,
  "attachments": null,
  "description": "des",
  "status_data": {
    "color": "#a9c8ec",
    "status": "INVOICE",
    "status_id": 277,
    "sponsor_id": 1
  },
  "problem_code": "9Pack",
  "request_date": "2025-09-16T11:23:54.132+00:00",
  "workflow_count": 0,
  "equipment_count": 1,
  "interfacenumber": "10037",
  "work_order_type": "Outdoor",
  "attachments_count": 0
},
{
  "id": "10042",
  "name": "Work Order6",
  "tags": null,
  "reason": "9Pack",
  "status": "INVOICE",
  "Customer": {
    "id": 1574,
    "name": "Ashway666",
    "email": "test@gmail.com",
    "phone": "+1 888 888 8888",
    "address": {
      "zip": "52455",
      "city": "Hyd29",
      "state": "Tg",
      "street_1": "hydherabad44"
    },
    "latitude": 0,
    "longitude": 0,
    "contact_id": 2899
  },
  "Technician": {
    "note": "",
    "status": "INVOICE",
    "uuid_id": null,
    "scheduled": "2025-09-16",
    "sponsor_id": 1,
    "modified_by": 14249,
    "assignment_id": 22198,
    "work_order_id": 10037,
    "scheduled_time": "03:00:00+00",
    "transaction_id": null,
    "technician_code": "9999",
    "interface_number": "10037"
  },
  "contact_id": "2890",
  "MemoryBorad": 0,
  "attachments": null,
  "description": "des",
  "status_data": {
    "color": "#a9c8ec",
    "status": "INVOICE",
    "status_id": 277,
    "sponsor_id": 1
  },
  "problem_code": "9Pack",
  "request_date": "2025-09-16T11:23:54.132+00:00",
  "workflow_count": 0,
  "equipment_count": 1,
  "interfacenumber": "10037",
  "work_order_type": "Outdoor",
  "attachments_count": 0

}]




function Compo() {
  
  const location = useLocation()


  const [nameInput, setNameInput] = useState("");
  const [idInput, setIdInput] = useState("");
  const [customerInput, setCustomerInput] = useState("");


  const [filter, setFilter] = useState("");
  const [filter2, setFilter2] = useState("");
  const [filter3, setFilter3] = useState("");


  const handleNameInput = (e) => {
    setNameInput(e.target.value);
  }
  const handleIdInput = (e) => {
    setIdInput(e.target.value);
  }
  const handleCustomerInput = (e) => {
    setCustomerInput(e.target.value);
  }


  const handleNameKey = (e) => {
    if (e.key === "Enter")
      setFilter(nameInput);
  };
  const handleIdKey = (e) => {
    if (e.key === "Enter")
      setFilter2(idInput);
  };
  const handleCustomerKey = (e) => {
    if (e.key === "Enter")
      setFilter3(customerInput);
  };
  const [demo, setdemo] = useState("")
  useEffect(() => {
    // const ad=WorkDetails.filter((x)=>x.id === location.state.realid)
   

    if (location?.state?.id) {
      WorkDetails.push({
        id: location.state.id,
        name: location.state.name,
        Customer: {
          name: location.state.customer
        }
      });
    }
    console.log("kkkkkkkkkk", location, WorkDetails)
    setdemo("hhhhh")

  }, [location])
   console.log("demo", demo)
  
  const filteredWorkDetails = WorkDetails.filter(item => {
    if (filter.length > 0) {
      return item.name.toLowerCase().includes(filter.toLowerCase());
    } else if (filter2.length > 0) {
      return item.id === filter2;
    } else if (filter3.length > 0) {
      return item.Customer.name.toLowerCase().includes(filter3.toLowerCase());
    }
    return true;
  });


  return (
    <>
    <Header />
        <div className='workorder-top'>
          <InputSideBar nameInput={nameInput} handleNameInput={handleNameInput} idInput={idInput} handleIdInput={handleIdInput}
            customerInput={customerInput} handleCustomerInput={handleCustomerInput} onNameEnter={handleNameKey} onIdEnter={handleIdKey}
            onCustomerEnter={handleCustomerKey} />

          <CreateWorkorder />
        </div>
      <div className="workorder-container" style={{ width: "100%" }}>
        <>
        {filteredWorkDetails.map((Work, index) => {return (Work?.id?.length>0) &&<>
          <WorkData key={index} {...Work} />
        </>})}
        </>
      </div>
      
    </>
  );
}
export default Compo;

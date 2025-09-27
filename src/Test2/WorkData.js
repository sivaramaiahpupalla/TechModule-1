import { useNavigate } from "react-router-dom";
import {useState} from 'react';
import './Test2.css'
import Header from "./Header";
// import { useLocation } from "react-router-dom";




function WorkData(props) {

  const [note,setNote] = useState(false);
  const [input,setInput] =useState('')
  const [storecarddata,setStorecarddata] =useState([]);

  const navigate= useNavigate();
  // const location = useLocation();

 

  const AdddatatofileRoom = (e) =>{
    setNote(true);
    setNote(e.target.value);
    
    
    navigate('/FileRoompage',{state:{input}});
  }
  const handlenote = () => {

    setNote(true);



  }
  let a = sessionStorage.getItem('counteqipment');
  let b = sessionStorage.getItem('workorderList');

   let c = parseInt(a) + parseInt(b);

   const handleCardClick = (e) =>{
    e.preventDefault();
    let carddata ={
      name:props.name,
      id:props.id,
      customer:props.Customer?.name,
      date:props.Technician?.scheduled || '',
    }
    
    let cardsdata = sessionStorage.getItem('carddata');
    console.log(cardsdata);

    let parsedCardData = cardsdata ? JSON.parse(cardsdata) : [];

    parsedCardData.push(carddata);

    sessionStorage.setItem('carddata', JSON.stringify(parsedCardData.reverse()));

    console.log("Carddata",parsedCardData);

    setStorecarddata([...storecarddata, carddata]);

    console.log("carddata from sessionStorage",parsedCardData);

    console.log("Carddata",cardsdata);

    navigate('/FileRoompage');

    
    
   }

  
 
  return (
   <>
   <Header />
 
   {/* ,{state:{
    name:props.name,
    id:props.id,
    customer:props.Customer?.name,
    date:props.Technician?.scheduled || '',
   }} */}
   <div className="workdata" >
     <div className="card" onClick={handleCardClick}>
        <div> <p onClick={()=>navigate('/inputField')}>WorkOrder {props.name} # {props.id} {props?.Customer?.name } Date:{props.Technician?.scheduled}</p>
          <div className="undertxt">
            <p onClick={() => navigate('/WorkOrderFlow')}>WorkorderFlow({sessionStorage.getItem('workorderList')})</p>
            <p onClick={() => navigate('/Equipmentpage')}>Equipment({sessionStorage.getItem('counteqipment')})</p>
            <p onClick={() => navigate('/Librarypage')}>Library({c||''})</p>
          </div>
        </div>

        <p className="btns-list">
          <button onClick={handlenote} className="btn">+note</button>
          <button className="btn">OTRK</button>
         <button className="btn">Tag+</button>
         <button className="btn">M</button>
         <button className="btn">😊</button>
         <button className="btn">share</button></p>
    </div>
   </div>

   {note && <div style={{display:'block',marginLeft:'700px'}}>
    <input type='text' value={input} onChange={(e)=>setInput(e.target.value)} />
    <button onClick={AdddatatofileRoom}>AddTask</button>
   </div>}

   
    </>
   
    

    
  )
}

export default WorkData ;



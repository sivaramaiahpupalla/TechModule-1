import { useState } from 'react';
 
import { useNavigate } from 'react-router-dom';

import Header from './Header';
import './Test2.css'
function HomePageLogo() {
  const [users,setUsers] = useState({
    name:'',
    email:'',
    phone:'',
    message:''
  })
const navigate = useNavigate();
 
function handleSubmit(e){
  e.preventDefault();
  sessionStorage.setItem('Users', JSON.stringify(users));
  navigate('/Communicationspage');
}
  return (
    <>
    <Header />
      
      <h1 className="home-heading">Welcome to 9Pack Software company</h1>
      <div className="home-section">
        <h3>About Us:</h3>
        <p>At 9 Pack Software, we specialize in providing cutting-edge software solutions tailored to revolutionize how businesses manage their equipment 
            and customer interactions. Our mission is to empower organizations across industries with intuitive, efficient, and customizable workflow management tools.</p>
      </div>
      <div className="home-section">
        <h3>Our Vision:</h3>
        <p>At 9 Pack Software, our vision is to empower businesses worldwide to achieve operational excellence through seamless workflow management
             solutions. We envision a future where organizations of all sizes and industries harness the power of technology to streamline processes, optimize resources,
              and enhance customer experiences. By continuously innovating and delivering tailored solutions that drive efficiency, agility, and growth, we aspire to be the
               trusted partner for businesses navigating the complexities of modern operations. Together, we're shaping a world where every workflow flows effortlessly, every 
               equipment operates at peak performance, and every customer interaction leaves a lasting impression of excellence.</p>
      </div>
      <div className="home-section">
        <h3>Our Solutions</h3>
        <p>With the constantly evolving world around us we are constantly working to create better and more diverse technology. With that in mind some of our solutions range from:</p>
        <ul>
          <li>Work Order Management</li>
          <li>Client Communication</li>
          <li>Technician Dispatch</li>
          <li>Equipment Tracking</li>
          <li>Work Flow Management</li>
          <li>Documentation Management</li>
        </ul>
      </div>
      <div className="home-section">
        <h2 style={{ color: '#3a70de' }}>Contact Us</h2>
        <p>Reach Out</p>
        <form className="home-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Name" value={users.name} onChange={(e)=> setUsers({...users, name: e.target.value})} />
          <input type='email' placeholder="Email" value={users.email} onChange={(e)=> setUsers({...users, email: e.target.value})} />
          <input type='number' placeholder="Phone Number" value={users.phone} onChange={(e)=> setUsers({...users, phone: e.target.value})}/>
          <textarea placeholder="Message" value={users.message} onChange={(e)=>setUsers({...users, message: e.target.value})}></textarea>
          <button type="submit">Send</button>
        </form>
      </div>
    </>
  )
}
 
export default HomePageLogo
 
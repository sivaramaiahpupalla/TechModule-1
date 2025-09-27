import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { Link } from "react-router-dom";

function Header() {
  const navigate = useNavigate();
  const [Loginmodal, setLoginmodal] = useState(false);

  const OpenLoginpage = () => {
    setLoginmodal(true);
  };

  

  const handleSignin = ()=>{
    navigate('/');
    setLoginmodal(false);

  }

  return (
    window.location.href !=="http://localhost:3000/" ? (
    <div className="header">
      <ul>
        {/* <li><img src="Images/Technicianpic.png" alt="Technicianlogo" /></li> */}
        <li style={{ height: '40px', width: '40px' }}>📖</li>
        <li onClick={() => navigate('/Dashboard')}>Dashboard</li>
        <li onClick={()=> navigate('/WorkOrderpage')}>WorkOrders</li>
        <li onClick={() => navigate('/Estimatespage')}>Estimates</li>
        <li onClick={() => navigate('/Communicationspage')}>Comunications</li>
        <li onClick={() => navigate('/FileRoompage')}>FileRoom</li>
        <li onClick={() => navigate('/Customerspage')}>Customers</li>
     </ul>

  
      <section className="righthead">
        <input type="text" placeholder="Search..." />
        <button onClick={OpenLoginpage} className="Profile-btn">SP</button>
      </section>


      {Loginmodal && (
        <div style={{
          position: "absolute", top:'-260px', right:'-780px', height: "100vh",display: "flex", alignItems: "center", justifyContent: "center",left:'200px'
        }}>   
          <div >

            
    

           
            
            
            <button onClick={handleSignin}>Sign In</button>
            <Link to='/changePassword' style={{backgroundColor: 'lightblue',marginLeft: '10px'}}>changepassword</Link>
            {/* <button onClick={closeModal}>Cancel</button> */}
          </div>
        </div>
      )}
    </div>):""
  )
}

export default Header;
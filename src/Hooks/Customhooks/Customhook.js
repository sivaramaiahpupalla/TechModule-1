// App.js
import React from "react";
import useAdd from "./Web";

function App() {
  const { a, setA, b, setB, sum } = useAdd();

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>Custom Hook: Add Two Numbers</h1>

      <input type="number" value={a} onChange={(e) => setA(Number(e.target.value))} placeholder="Enter first number" /><br /><br />

      <input type="number" value={b} onChange={(e) => setB(Number(e.target.value))}  placeholder="Enter second number" /> <br /><br />

      <h2>Sum = {sum}</h2>
    </div>
  );
}

export default App;


// import React from 'react'
// import useWeb from './Web'


// const Customhook = () => {

// const [name,setName] = useWeb('username', '')  
// const [id,setId] = useWeb('userid', '')
//   return (
//     <>
//      <input type='text' placeholder ="Enter your name" value={name} onChange={(e)=> setName(e.target.value)}/>
//       <h2>Hello, {name}!</h2>

//       <input  type='text'  placeholder ="Enter your id" value={id} onChange={(e)=> setId(e.target.value)}/>
//       <h2>Your Id:, {id}!</h2>
//     </>
//   )
// }

// export default Customhook
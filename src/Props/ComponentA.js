import React from 'react'
import ComponentB from './ComponentB'

const ComponentA = () => {

    // function handleClick(){
    //    alert("Click the button in child")
    // }

    const users = [
        {
            name:'Siva',
            age:23
        },
        {
            name:'Ramaiah',
            age:'24'
        }
    ]

    
  return (
    <>
    <h2>This is ComponentA</h2>

    {/* <ComponentB name="Sivaramaiah"  />  sending string only*/}
    {/* <ComponentB name='Ravi' age={23} hobbies={["Reading","playing","coding"]} /> sending multiple like string object array */}
    {/* <ComponentB onClick={handleClick} />  handlefunction*/}
    {users.map((item, index) =>
        <ComponentB key={index} user={item} />
    )}
    </>
  )
}

export default ComponentA
import React from 'react'

const HeaderComponent = () => {
    console.log("header rendered");
    
  return (
    <>
     <h1>Header</h1>
    </>
  )
}

export default React.memo(HeaderComponent);
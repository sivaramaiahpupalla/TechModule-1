import React from 'react';

const ComponentB =(props)=>{
    console.log(props);
    return(
        // <div>
        //     <h2>ComponentB </h2> 
        //     <p> {props.name} is Working in 9pack Software</p>
        // </div>
        // <div>
        //     <p>My name is:{props.name}</p>
        //     <p>Age:{props.age}</p>
        //     <p>Hobbies: {props.hobbies.join(",")}</p>

        // </div>

        // clicking function

    //     <div>
    //         <button onClick={props.onClick}>ClickMe</button>
    //     </div>
    // This is sending data of  multiple childrens;
        <div>
            <h2>{props.name}</h2>
            <p>{props.age}</p>
        </div>
     );

}
export default ComponentB;
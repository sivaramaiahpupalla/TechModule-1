import React from 'react'
import {useDispatch,useSelector} from 'react-redux';

const GetApi = () => {
    const dispatch = useDispatch();
    const selector = useSelector((state)=>state);

    console.log(selector);

 async function getData(dispatch,getState){
    try {
     let response =  await fetch('https://jsonplaceholder.typicode.com/posts');
     let data = await response.json();
      console.log(data);
      return dispatch({type:'Add',payload:data})
    } catch {
        console.log('Fetching data is facing With error')
    }
        
}
  return (
    <>
    <div>
        <button onClick={() => dispatch(getData)}>Get</button>

    </div>
    </>
  )
}

export default GetApi
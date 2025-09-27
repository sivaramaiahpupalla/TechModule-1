import React from 'react'
import { useSelector } from 'react-redux';

const Account = () => {
  let data =  useSelector((state)=>{
        return state;

    })
    console.log(data)
  return (
   <>
   <h2>AccountComponent</h2>
   <table>
    <thead>
        <tr>
            <th>Balance</th>
            <th>Username</th>
            <th>Mobile</th>
        </tr>
    </thead>
    <tbody>
         <tr>
            <th>{data.account.balance}</th>
            <th>{data.account.fullName}</th>
            <th>{data.account.mobile}</th>
        </tr>
    </tbody>
   </table>

   <table>
    <thead>
        <tr>
            <th>Id</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Date</th>
            
        </tr>
    </thead>
    <tbody>
    {
        data.transaction.map((tr,index)=>(
            <tr key={tr.id}>
                <td>{tr.id}</td>
                <td>{tr.amount}</td>
                <td>{tr.type}</td>
                <td>{tr.date.toString()}</td>
            </tr>
        ))
    }
</tbody>
   </table>


   
   </>
  )
}

export default Account
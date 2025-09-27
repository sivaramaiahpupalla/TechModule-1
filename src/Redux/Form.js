import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react';
import { deposit,withdraw ,reset , fullName,MobileNumber} from './Actions.js'

const Form = () => {
    let dispatch = useDispatch();
    let selector = useSelector((state) => {
        return state;

    });
    const [Input, setInput] = useState('');
    const [text, setText] = useState('');
    const [mobileNumber, setMobileNumber] = useState('');
    const [transactionId, setTransactionId] = useState(0);
    return (
        <>
            <div>
                <h2>FormComponent</h2>
                <div>
                    <input type='number' value={Input} onChange={(e) => setInput(e.target.value)} placeholder='Enter amount' />
                    <button onClick={() => {
                        dispatch(deposit(Input));
                        // { type: "deposit", payload: Input }
                        setTransactionId(transactionId+1)
                        dispatch({type:'AddTransaction',payload:{
                            id:transactionId,amount:Input,date: new Date(),type:'Credit'
                        }})
                        setInput('')
                    }}>Deposit</button>
                    <button onClick={() => {
                        if (selector.balance === 0) {
                            alert('Amount is nill please Add Some Amount');
                        } else {
                            dispatch(withdraw(Input));
                            //{ type: 'withdraw', payload: Input }
                            dispatch({type:'AddTransaction',payload:{
                            id:transactionId,amount:Input,date: new Date(),type:'Debit'
                        }})
                            setInput('')
                        }
                    }}>WithDraw</button>
                    <button onClick={() => {
                        dispatch(reset());
                        //{ type: 'reset' }
                        dispatch({type:"default"})
                        setInput('')
                    }}>Reset</button>
                </div>
                <div>
                    <input type='text' value={text} onChange={(e) => setText(e.target.value)} placeholder='Enter the FullName' />
                    <button onClick={() => {
                        dispatch(fullName(text));
                        // { type: 'Nameupdate', payload: text }
                        setText('')
                    }}>AddFullName</button>
                    <input type='text' value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} placeholder='Enter the mobileNumber' />
                    <button onClick={() => {
                        if (mobileNumber.length === 10) {
                            dispatch(MobileNumber(mobileNumber));
                            // { type: 'mobileUpdate', payload: mobileNumber }
                            setMobileNumber('')
                        }
                        else {
                            alert('Enter the 10-digit number')
                        }
                    }}>UpdateMobileNum</button>
                </div>
            </div>
        </>
    )
}

export default Form
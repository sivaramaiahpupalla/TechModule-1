import { useRef, useState } from "react"
import './todo.css'

function TodoList() {
    const Input = useRef();

    const [todocontainer, setTodoconatiner] = useState([]);
    const [inprogresscontainer, setInprogresscontainer] = useState([]);
    const [donecontainer, setDonecontainer] = useState([]);



    function addTodo(){
        const value = Input.current.value;
        if(value){
            setTodoconatiner([...todocontainer, { text:value }]);

            console.log(todocontainer,setTodoconatiner);
        }
        Input.current.value="";
    }
    function handleDelete(text){
        setTodoconatiner(todocontainer.filter(task=> task.text !== text));

        setInprogresscontainer(inprogresscontainer.filter(task=>task.text !==text));

        setDonecontainer(donecontainer.filter(task=>task.text !== text));
    }

    function moveToInProgress(text){
        const task = todocontainer.find(task=> task.text === text)
        if(task){
            setInprogresscontainer([...inprogresscontainer, task])
            setTodoconatiner(todocontainer.filter(task=> task.text !== text))
        }
    }
    function moveToDone(text){
        const task = inprogresscontainer.find(task=> task.text === text)
        if(task){
            setDonecontainer([...donecontainer, task])
            setInprogresscontainer(inprogresscontainer.filter(task=> task.text !== text))
        }
    }
    function moveToTodo(text){
        const task = inprogresscontainer.find(task=>task.text === text)
        if(task){
            setTodoconatiner([...todocontainer, task])
            setInprogresscontainer(inprogresscontainer.filter(task=>task.text !== text))
        }
    }
    function moveBackToInprogress(text){
        const task = donecontainer.find(task=>task.text === text)
        if(task){
            setInprogresscontainer([...inprogresscontainer, task])
            setDonecontainer(donecontainer.filter(task=> task.text !== text));
        }
    }

  return (
    <>
    <div className="header">
        <h1>TODO List</h1>
        <input ref={Input} type="text" placeholder="Enter the Task"/>
        <button onClick={addTodo} className="Addbtn">Add Task</button>
    </div>
    <div className="Containers">
        <div>
            <h1>Todo List</h1>
            {todocontainer.map((item,index)=> (
                <li className="List" key={index}>{item.text}
                <button onClick={()=>handleDelete(item.text)} className="Delbtn">Delete</button>
                <button onClick={()=>moveToInProgress(item.text)}>▶️</button>
                </li>
            ))}
        </div>
        
        <div>
        <h1>InProgress</h1>
        {inprogresscontainer.map((item,index)=>(
            <li className="List" key={index}>{item.text}
            <button onClick={()=>moveToTodo(item.text)}>◀️</button>
            <button onClick={()=>handleDelete(item.text)} className="Delbtn">Delete</button>
            <button onClick={()=>moveToDone(item.text)}>▶️</button>
            </li>
        ))}
        </div>
        <div>
             <h1>Done</h1>
             {donecontainer.map((item,index)=>(
                <li className="List" key={index}>{item.text}
                <button onClick={()=>handleDelete(item.text)} className="Delbtn">Delete</button>
                <button onClick={()=>moveBackToInprogress(item.text)}>◀️</button>
                </li>
             ))}

        </div>
       
    </div>
    </>
  )
}
export default TodoList
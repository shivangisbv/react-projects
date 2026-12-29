import React, { useState } from "react";
import './todolist.css'
import Products from "../FetchProducts/Products"

function TodoList() {
    const [task,setTask] = useState([]);
    const [text,setText] = useState('');
    const handleBtn = () =>{
        if(text.trim() === '') return;
        setTask([...task, text]);
        setText("");
    }
    const handleClear=()=>{
        setText('');
        setTask([]); 
    }
    const handleTaskDelete = (indexToRemove)=>{
        const updateTask = task.filter((_,index)=> index!==indexToRemove);
        setTask(updateTask);
    }


  return (
    <>
        <div className='todoList-container'>
            <input className="todo-input" onClick={(handleBtn)} type="text" onChange={(e)=>setText(e.target.value)} placeholder="Add a new task" value={text} />
            <button onClick={(handleBtn)} className='todolist-btn'>Add item</button>
            <button  onClick={(handleClear)} className="todolist-clear-btn">Clear</button>
            <ul className='todalist-list'>
                <li className='todalist-item'>
                {task.map((item,index)=>(
                    <div key={index} className='todolist-item'>
                        <span onClick={()=>handleTaskDelete(index)} >{item}</span>
                    </div>
                ))}

                </li>
            </ul>
        </div>
        <div className="products">
            <Products />
        </div>
    </>
  )
}

export default TodoList;
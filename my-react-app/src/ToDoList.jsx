import React, { useState } from 'react'

const ToDoList = () => {
    const [tasks , setTasks] = useState(['buy groceries' , 'Read a book' , 'Watch a movie'])
     const addTask = () =>{
        setTasks([...tasks , 'New Task']);
     };
    return (
    <>
    <ul>
        {tasks.map((tasks , index) =>(
            <li key = {index} > {tasks}</li>
        ))}
    </ul>
    <button onClick={addTask}>Add Task
    </button>
    </>
  )
}

export default ToDoList
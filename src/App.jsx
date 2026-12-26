import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState([])

  
  const handleAdd = () => {
    setTasks([...tasks, task])
    setTask("")
  }
  
  return (
    <>
     <h1>React Todo App</h1>

     <div>
      <input 
      placeholder='Add a task' 
      value={task} 
      onChange={(e) => setTask(e.target.value)} 
      />

      <button onClick={handleAdd}>Add</button>
     </div>

     <ul>{
      tasks.map((item,index) => {
        return (<li key={index}>{item}</li>)
       
      }

      )
      
      }
    </ul>
    </>
    
  )
}

export default App

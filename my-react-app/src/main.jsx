import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Example from './Example.jsx'
import Example2 from '../components/Example2.jsx'
import Greetings from './Greetings.jsx'
import UserInfo from './UserInfo.jsx'
import welcome from './welcome.jsx'
import Counter from './Counter.jsx'
import Cars from './Cars.jsx'
import Profile from './profile.jsx'
import ToDoList from "./ToDoList"
import Form from './Forms.jsx'


createRoot(document.getElementById('root')).render(
  
    <StrictMode>
    {/* <Example /> */}
    <App />
    {/* <Example2 /> */}
    {/* <Greetings name= 'J_Blue' /> */}
    {/* <UserInfo/> */}
    {/* <welcome name = 'japhe'/> */}
    {/* <Counter/>
    <Cars/>
    <Profile/>
    <ToDoList/>
    <Form/> */}
    
  </StrictMode>,
)

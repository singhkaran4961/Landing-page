import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import UserData from './components/Addtocontext.jsx'

createRoot(document.getElementById('root')).render(
  

    <BrowserRouter>
    <UserData>
    
    <App />
   </UserData>
    </BrowserRouter>
    
  ,
)

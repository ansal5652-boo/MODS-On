
import { createRoot } from 'react-dom/client'


import Mainroutes from './Routers/Mainroutes.jsx'
import { BrowserRouter } from 'react-router-dom'

createRoot(document.getElementById('root')).render(
    <BrowserRouter>
    <Mainroutes/>
    </BrowserRouter>
    


  
)

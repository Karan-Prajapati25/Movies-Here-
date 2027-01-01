import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from "react-router"
import FavouriteProvider from './context/FavouriteContext.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
     <FavouriteProvider>
      <App/>
     </FavouriteProvider>
    </BrowserRouter>
  </StrictMode>
)

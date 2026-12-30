import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './index.css'
import App from './App.jsx'


const savedDark =
  localStorage.getItem("bloomcare-dark") === "true";


if (savedDark) {

  document.body.classList.add("dark");

}


createRoot(document.getElementById('root')).render(

  <StrictMode>

    <App />

  </StrictMode>

)

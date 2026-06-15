import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
//import App from './App.jsx'
import Tailwind from './Tailwind'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Tailwind />
  </StrictMode>,
)

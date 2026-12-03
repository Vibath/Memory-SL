import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/clarity-city/latin-300.css'
import '@fontsource/clarity-city/latin-400.css'
import '@fontsource/clarity-city/latin-500.css'
import '@fontsource/clarity-city/latin-600.css'
import 'lenis/dist/lenis.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

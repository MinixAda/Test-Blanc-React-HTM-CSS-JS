import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './index.css'
import App from './App.jsx'
import './styles/global.css';



import { BrowserRouter } from 'react-router'
import { fetchDestinations } from './services/api.js';

// Test bourin : ne pas faire en production
//fetchDestinations().then(console.log)


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)

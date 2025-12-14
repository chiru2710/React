// import React from 'react'
// import ReactDOM from 'react-dom/client'
// import App from './App.jsx'
// import 'bootstrap/dist/css/bootstrap.min.css'

// createRoot(document.getElementById('root')).render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>,
// )

import 'bootstrap/dist/css/bootstrap.min.css';
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css'
import Test from './components/test.jsx'
import CustomNavbar from './components/Navbar.jsx';
import CustomCarousel from './components/Carousels.jsx';



createRoot(document.getElementById('root')).render(
  <>
  <CustomNavbar/>
  <CustomCarousel/>
  </>
)

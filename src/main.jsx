import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'
import Nav from '../src/components/Layout/Nav';
import Footer from '../src/components/Layout/Footer'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Nav />
    <Footer />
  </React.StrictMode>
)

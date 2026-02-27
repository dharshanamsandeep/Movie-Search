import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import { BrowserRouter,Routes,Route } from "react-router-dom"
import Home from "./pages/home.jsx"
import Login from "./pages/login.jsx"
import Widget from './pages/widget.jsx'
import Movies from './pages/movies.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
     <BrowserRouter>
          <Routes>
            <Route element={<Home/>} path="/home"/>
            <Route element={<Login/>} path="/login"/>
            <Route element={<Home/>} path="/"/>
            <Route element={<Widget/>} path="/widget"/>
            <Route element={<Movies/>} path="/movies"/>
          </Routes>
       </BrowserRouter>
   
  </StrictMode>,
)

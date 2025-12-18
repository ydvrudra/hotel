import React from 'react';
import './app.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/home/Home';
import About from './pages/about/About';
import Rooms from './pages/rooms/Rooms';
import Gallarypage from './pages/gallarypage/Gallarypage';
import Booknow from './pages/Booknow/Booknow';
import Login from './pages/login/Login';
import Signup from './pages/signup/Signup';
//import Loginpopup from './pages/Loginpopup';

export function App() {

  
  

  return (
    <>
    {/* <Loginpopup/> */}
    <Router>
      <Routes>
        <Route path='/' element = {<Home/>}/>
        <Route path='/about' element = {<About/>}/>
        <Route path='/rooms' element = {<Rooms/>}/>
        <Route path='/gallarypage' element = {<Gallarypage/>}/>
        <Route path='/booknow' element = {<Booknow/>}/>
        <Route path='/login' element = {<Login/>}/>
        <Route path='/signup' element = {<Signup/>}/>

      </Routes>
    </Router>
    </>
  )
}

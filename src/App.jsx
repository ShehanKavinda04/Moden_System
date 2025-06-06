import React from 'react'
import Navbar from './component/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Page/Home'
import Footer from './component/Footer'
import Models from './Page/Models'
import Photography from './Page/Photography'
import About from './Page/About'
import Contact from './Page/Contact'
import 'bootstrap/dist/css/bootstrap.min.css';
import Appointment from './Page/Appointment'


const App = () => {
  return (
    <div>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/models' element={<Models/>} />
        <Route path='/appointment/:modId' element={<Appointment/>} />
        <Route path='/models/:speciality' element={<Models/>} />
        <Route path='/photography/:speciality' element={<Photography/>} />
        <Route path='/photography' element={<Photography/>} />
        <Route path='/photography/:pgId' element={<Appointment/>} />        
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />
        

      </Routes>
      <Footer/>
      
    </div>
  )
}

export default App

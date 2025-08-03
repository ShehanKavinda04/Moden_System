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
import PhotographerProfile from './Page/PhotographerProfile'
import ModelProfile from './Page/ModelProfile'
import PhotographyEditPage from './Page/PhotographyEditPage'
import ModelEditPage from './Page/ModelEditPage'
import ModelAboutPage from './Page/ModelAboutPage'
import CreatePhotographyPage from './Page/CreatePhotographyPage'



const App = () => {
  return (
    <div className='m-0'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/models' element={<Models/>} />
        <Route path='/appointment' element={<Appointment/>} />
        <Route path='/models/:speciality' element={<Models/>} />
        <Route path='/photography/:speciality' element={<Photography/>} />
        <Route path='/photography' element={<Photography/>} />
        <Route path='/photography/:pgId' element={<Appointment/>} />        
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />
        <Route path='/photographerProfile' element={<PhotographerProfile/>} />
        <Route path='/modelProfile' element={<ModelProfile/>} />
        <Route path='/photographyEditPage' element={<PhotographyEditPage/>} />
        <Route path='/modelEditPage' element={<ModelEditPage/>} />
        <Route path='/modelAboutPage/:Id' element={<ModelAboutPage/>} />     
        
        <Route path='/createPhotographyPage' element={<CreatePhotographyPage/>} />          
        
        
        

      </Routes>
      <Footer/>
      
    </div>
  )
}

export default App

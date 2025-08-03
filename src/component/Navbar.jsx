import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'

const Navbar = () => {
  
  const navigate = useNavigate();
  return (
    <div className=' w-full fixed top-0  z-[100]'>
      <div className='bg-[#1A1A1D] ' >
      <div className='flex  items-center justify-between text-sm pb-0.5 md:0 mt-0 border-b-gray-400  '>
        <img onClick={()=>navigate('/')} className='w-20  cursor-pointer rounded-full mx-3  mb-0 mt-0 p-0 hover:scale-105' src={assets.logo_icon} alt="" />
        <ul className='hidden md:flex gap-5 items-start cursor-pointer font-medium mx-7 p-0'>
          <NavLink to={'/'}>
            <li className='hover:border rounded-full px-3 py-2 hover:scale-105 duration-150 active:bg-indigo-400 active:text-black hover:bg-black hover:text-white border-none text-white transition-all'>HOME</li>
          </NavLink>

          <NavLink to={'/models'}>
            <li className='hover:border rounded-full px-3 py-2 duration-150 hover:scale-105 active:bg-indigo-400 active:text-black hover:bg-black hover:text-white text-white border-none transition-all'>MODELS</li>            
          </NavLink >

          <NavLink to={'/photography'}>
            <li className='hover:border rounded-full px-3 py-2 duration-150 active:bg-indigo-400 active:text-black hover:bg-black hover:text-white text-white border-none transition-all'>PHOTOGRAPHER</li>
          </NavLink>

          <NavLink to={'/about'}>
            <li className='hover:border rounded-full px-3 py-2 duration-150 hover:scale-105 active:bg-indigo-400 active:text-black hover:bg-black hover:text-white text-white border-none transition-all'>ABOUT</li>
          </NavLink>
          
          <NavLink to={'/contact'}>
            <li className='hover:border rounded-full px-3 py-2 duration-150  active:bg-indigo-400 active:text-black hover:bg-black hover:text-white border-none text-white transition-all'>CONTACT</li>
          </NavLink>         
        </ul>
      </div>
      <div>

      </div>     

    </div>
    </div>
  )
}

export default Navbar
import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faYoutube, faTiktok, faInstagram } from '@fortawesome/free-brands-svg-icons'

const Footer = () => {
  return (
    <div className='mt-5 mb-0'>
      <div className='bg-black mb-0'>
        <div className='flex flex-col items-center '>
          <div className='flex flex-col items-center'>
            <p className='text-4xl text-white font-medium'>xxxxxxxxxxxxxxxx</p>         
          </div>
        <div className='h-0.5 w-170 bg-white' ></div>       
        </div>
        
        <div className='flex justify-center gap-23 mt-3'>
          <div>
            <p className='text-white font-medium'>Company</p>
            <ul>
              <li className='text-gray-300'>Company details</li>
              <li className='text-gray-300'>About au</li>              
            </ul>
            
          </div>

          <div>
            <p className='text-white font-medium'>Privacy</p>
            <ul>
              <li className='text-gray-300'>Privacy policy</li>
              <li className='text-gray-300'>Terms of use</li>
            </ul>
            
          </div>

          <div>
            <p className='text-white font-medium'>Help</p>
            <ul>
              <li className='text-gray-300'>Safety and trust</li>
              <li className='text-gray-300'>How it works</li>
              <li className='text-gray-300'>Modeling advice</li>
              <li className='text-gray-300'>Contact us</li>
            </ul>
            
          </div>
        </div>
        <div className='flex mt-0 mb-3 justify-center gap-10 '>
          <a className='cursor-pointer text-xl text-white hover:text-gray-400 hover:scale-105' href="https://www.facebook.com"><FontAwesomeIcon icon={faFacebook}></FontAwesomeIcon></a>
          <a className='cursor-pointer text-xl text-white hover:text-gray-400 hover:scale-105' href="https://www.youtube.com"><FontAwesomeIcon icon={faYoutube}></FontAwesomeIcon></a>
          <a className='cursor-pointer text-xl text-white hover:text-gray-400 hover:scale-105' href="https://www.tiktok.com"><FontAwesomeIcon icon={faTiktok}></FontAwesomeIcon></a>
          <a className='cursor-pointer text-xl text-white hover:text-gray-400 hover:scale-105' href="https://www.instagram.com"><FontAwesomeIcon icon={faInstagram}></FontAwesomeIcon></a>
                

        </div>
        <div className='flex flex-col items-center' >
          <div className='bg-white w-252 h-0.5 '></div>
          <p className='pt-2 text-white text-sm text-center' >Copyright 2025@ Prescripto - All Right Reserved </p>
        </div>
      </div>
    </div>
  )
}

export default Footer
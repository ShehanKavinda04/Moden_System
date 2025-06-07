import React from 'react'
import { assets } from '../assets/assets'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFacebook, faYoutube, faTiktok, faInstagram } from '@fortawesome/free-brands-svg-icons'
import { useNavigate } from 'react-router-dom'


const PhotographerProfile = () => {
  const navigate = useNavigate()
  return (
    <div className='flex'>
      <div className='w-[215px] bg-black h-[100] '>
        <div className='flex flex-col mb-2 px-2 text-center'>
          <div className='flex justify-center mt-3' >
            <img className='w-30 rounded-full' src={assets.profile_img} alt="" />
          </div>
          <p className='text-gray-50 mb-2.5 mt-2 text-2xl'> Shanika Jayavira </p>
          <p className='text-gray-300 mb-0 mt-2'>249/A Nivandama Ja-Ela</p>
          <p className='text-gray-300 mb-0 mt-2'>Natural Creation</p>
          <a className='text-sm mt-2' href="#">kavinda20000602@gmail.com</a>
          <p className='text-gray-300 mb-0 mt-2'>0768251139</p>
        </div>

       <div className='flex justify-center my-4'>
          <div className='h-[0.5px] bg-white w-[160px]'></div>
        </div>

        <div className='flex flex-col mb-2 px-2 text-center'>
          <p className='text-gray-50 mb-2.5 text-xl'>Photographers Category</p>
          <p className='text-gray-300 mb-0 mt-2'>xxxxxxxxxx </p>
          <p className='text-gray-300 mb-0 mt-2'>xxxxxxxxxx </p>
          
        </div>

        <div className='flex justify-center my-4'>
          <div className='h-[0.5px] bg-white w-[160px]'></div>
        </div>

        <div className='flex flex-col mb-2 px-2 text-center'>
          <p className='text-gray-50 mb-2.5 text-xl'>Social Media</p>
          <p className='text-gray-300 mb-0 space-x-1 mt-2'><a className='cursor-pointer text-xl text-white hover:text-gray-400 hover:scale-105' href="https://www.facebook.com"><FontAwesomeIcon className=' mr-2'  icon={faFacebook}></FontAwesomeIcon></a> www.facebook.com</p>
          <p className='text-gray-300 mb-0 mt-2'><a className='cursor-pointer text-xl text-white hover:text-gray-400 hover:scale-105' href="https://www.youtube.com"><FontAwesomeIcon className=' mr-2'  icon={faYoutube}></FontAwesomeIcon></a> www.youtube.com</p>
          <p className='text-gray-300 mb-0 mt-2'><a className='cursor-pointer text-xl text-white hover:text-gray-400 hover:scale-105' href="https://www.tiktok.com"><FontAwesomeIcon className=' mr-4' icon={faTiktok}></FontAwesomeIcon></a> www.tiktok.com</p>
          <p className='text-gray-300 mb-0 mt-2'><a className='cursor-pointer text-xl text-white hover:text-gray-400 hover:scale-105' href="https://www.instagram.com"><FontAwesomeIcon className=' mr-2'  icon={faInstagram}></FontAwesomeIcon></a> www.instagram.com</p>
        </div>

        <div className='flex justify-center my-4'>
          <div className='h-[0.5px] bg-white w-[160px]'></div>
        </div>
        
        <div className='flex flex-col mb-2 px-2 text-center'>
          <p className='text-gray-50 mb-2.5  text-xl'>Price Details</p>
          <p className='text-gray-300 mb-0 mt-2'>xxxxxxxxxx </p>
          <p className='text-gray-300 mb-0 mt-2'>xxxxxxxxxx </p>
          <p className='text-gray-300 mb-0 mt-2'>xxxxxxxxxx </p>
        </div>
        <div className='flex justify-end mr-2 mt-8'>
          <button onClick={()=>navigate('/photographyEditPage')} className='text-gray-300 mb-0 px-5 py-1 rounded cursor-pointer bg-indigo-400 mt-2 hover:scale-105 hover:bg-indigo-500 transition-all duration-100'>Edit</button>
        </div>
        
      </div>
      <div className="flex-1 p-6">
        <div className="flex justify-end mb-4">
          <button className="border px-4 py-2 rounded hover:bg-gray-200"> 
            + Create
          </button>
        </div>

        <div className="grid grid-cols-5 ml-5 gap-5">
          {[...Array(6)].map((_, index) => (
            <div key={index} className="bg-white p-2 w-[235px] h-[420px] hover:scale-105 cursor-pointer rounded shadow text-center">
              <div className="w-[220px] h-[305px] bg-gray-300 mb-4"></div>
              <p className="font-medium">Customer Reviews</p>
              <div className="text-yellow-500 mt-2">
                {"★".repeat(0) + "☆".repeat(5)}
              </div>
            </div>
          ))}
        </div>
      </div> 
      
    </div>
  )
}

export default PhotographerProfile
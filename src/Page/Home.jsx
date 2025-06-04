import React, { useContext } from 'react'
import {Modern, photographer} from '../assets/assets'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'



const Home = () => {
  const navigate= useNavigate()
  const {Modern} =useContext(AppContext)
 
  return (
    <div>
      <div className="bg-[url('assets/bg_image_1.jpg')] bg-no-repeat bg-gray-600 bg-cover bg-blend-multiply " >
        <div className='flex items-center justify-between '>
          <div className='flex flex-col ml-20 text-center'>
            <p className='text-8xl font-medium items-center text-yellow-300'>More than models <br  /> & <br /> Photography</p>
            <p className='text-2xl font-medium text-justify ml-20 mt-20 text-white'>The Sri Lanka's modeling  and photography platform, <br />
              where diverse talent of all levels can safely connect and <br />collaborate with professionals.
            </p>
          </div>
          <div className='flex gap-15 mr-20 my-50 '  >
            <div className='hover:scale-105 transition cursor-pointer'>
              <div className="bg-[url('assets/modern_image.jpg')] w-[240px] h-[350px] bg-cover bg-no-repeat bg-gray-400  bg-blend-multiply rounded-xl transition hover:shadow-md hover:shadow-black shadow-md shadow-gray-500/50  ">
                <p className='text-2xl font-serif text-white font-medium transition text-shadow-yellow-200 text-shadow-2xs text-center py-79'>MODELS</p>              
              </div>
              <button className='text-sm font-medium ml-17 mt-2 transition bg-amber-400 py-1 px-10 rounded-full cursor-pointer hover:text-white hover:scale-105 hover:bg-indigo-400'>JOIN</button>
            </div> 
            <div className='hover:scale-105 transition cursor-pointer '>
              <div className="bg-[url('assets/photography_img.jpg')] transition w-[240px] h-[350px] bg-cover bg-no-repeat bg-gray-500  bg-blend-multiply rounded-xl hover:shadow-md hover:shadow-black shadow-md shadow-gray-500/50 ">
                <p className='text-2xl font-serif text-white transition hover:te text-shadow-amber-200 text-shadow-2xs font-medium text-center py-79'>PHOTOGRAPHER </p>                            
              </div>
              <button className='text-sm transition ml-17 mt-2 bg-amber-400 py-1 px-10 rounded-full font-medium cursor-pointer hover:text-white hover:scale-105 hover:bg-indigo-400 align-middle'>JOIN</button>            
            </div>            
          </div>       
        </div>
      </div>
      <div>
        <div>
          <div className='flex justify-center text-3xl font-medium mt-15 '>
            <p>TOP MODELS</p>
          </div>
          <div className='grid grid-cols-5 gap-30 w-320 ml-35  mt-5'>
            {Modern.slice(0,5).map((item,index)=>(
              <div onClick={()=>{navigator(`/appointment${item._id}`); scroll(0,0)}} className='border w-60 mt-3 border-gray-400 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[10px] transition-all duration-500 ' key={index}>
                <img className='bg-blue-50 w-60  h-85' src={item.image} alt="" />
                <div className='p-4'>
                  <div className=' flex items-center  gap-2 text-sm text-center text-green-500'>                  
                    <p className='w-2 h-2 bg-green-500 rounded-full'>

                    </p>
                    <p>
                      Available
                    </p>     
                                      
                  </div>
                  <p className='text-gray-900 text-lg font-medium'>
                    {item.name}
                  </p>
                  <p className='text-gray-500 text-sm' >
                    {item.speciality}
                  </p>  
                
                </div>                
              </div>              
            ))}            

          </div>
          <div className='flex justify-center mb-5 mt-5' >
            <button onClick={()=>{navigate('/Models'); scrollTo(0,0)}} className='bg-blue-50 text-gray-600 px-12 py-2 rounded-full mt-10 mb-8 cursor-pointer font-mono' >more</button>
          </div>
          
        </div>
        <div>
          <div className='flex justify-center text-3xl font-medium'>
            <p>TOP PHOTOGRAPHER</p>
          </div>
          <div className='grid grid-cols-5 gap-30 w-320 ml-35  mt-5'>
            {photographer.slice(0,5).map((item,index)=>(
              <div onClick={()=>{navigator(`/ ${item._id}`); scroll(0,0)}} className='border w-60 mt-3 border-gray-400 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[10px] transition-all duration-500 ' key={index}>
                <img className='bg-blue-50 w-60  h-85' src={item.image} alt="" />
                <div className='p-4'>
                  <div className=' flex items-center  gap-2 text-sm text-center text-green-500'>                  
                    <p className='w-2 h-2 bg-green-500 rounded-full'>

                    </p>
                    <p>
                      Available
                    </p>     
                                      
                  </div>
                  <p className='text-gray-900 text-lg font-medium'>
                    {item.name}
                  </p>
                  <p className='text-gray-500 text-sm' >
                    {item.speciality}
                  </p>  
                
                </div>                
              </div>              
            ))}
            

          </div>
          <div className='flex justify-center mt-10' >
            <button onClick={()=>{navigate('/Photography'); scrollTo(0,0)}} className='bg-blue-50 text-gray-600 px-12 py-2 rounded-full mt-10 mb-5 cursor-pointer font-medium' >more</button>
          </div>     
          
        </div>
      </div>

    </div>   
    
  )
}

export default Home
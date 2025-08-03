import React from 'react'

const PhotographyEditPage = () => {

  return (
    <div className='flex'>
          <div className='w-[215px] bg-black h-[100] '>
            <div className='flex flex-col mb-2 px-2 text-center'>              
              <p className='text-gray-50 mb-2 mt-2 text-xl'> Customer Reviews </p>
              <div className="text-yellow-500 text-2xl">
                <p className='text-gray-300 mb-0 mt-1'>
                   {"★".repeat(0) + "☆".repeat(5)}                
                </p>                   
              </div>
              
              <p className='text-gray-50 mb-1 mt-4 text-xl'> Models </p>
              <p className='text-gray-300 mb-0 mt-1'>xxxxxxxxxxxxxx</p>

              <p className='text-gray-50 mb-1 mt-4 text-xl'> Title  </p>
              <p className='text-gray-300 mb-0 mt-1'>xxxxxxxxxxxxxx</p>

              <p className='text-gray-50 mb-1 mt-4 text-xl'> Date </p>
              <p className='text-gray-300 mb-0 mt-1'>xxxxxxxxxxxxxx</p>
            </div>
     
            
    
            <div className='flex justify-center my-4'>
              <div className='h-[0.5px] bg-white w-[160px]'></div>
            </div>
    
    
            
            <div className='flex flex-col mb-2 px-2 text-center'>
              <p className='text-gray-50 mb-2.5 mt-2  text-xl'>Description</p>
              <p className='text-gray-300 mb-0 mt-0'>xxxxxxxxxx </p>
             
               <p className='text-gray-50 mb-2.5 mt-4 text-xl'>Camera Details</p>
              <p className='text-gray-300 mb-0 mt-0'>xxxxxxxxxx </p>
            </div>
            <div className='flex  gap-2 mt-20'>
              <button onClick={()=>(
                console.log('Submit clicked  ')
              )}  className='text-white bg-green-600 mb-0 px-2 py-1 rounded cursor-pointe mt-2 hover:scale-105 hover:bg-green-500 transition-all duration-100'>Submit</button>
              <button onClick={()=>(
                console.log('Edit clicked  ')
              )}   className='text-gray-300 mb-0 px-3 py-1 rounded cursor-pointer bg-indigo-400 mt-2 hover:scale-105 hover:bg-indigo-500 transition-all duration-100'>Edit</button>
              <button onClick={()=>(
                console.log('Deleted clicked  ')
              )}  className='text-gray-300 mb-0 px-2 py-1 rounded cursor-pointer bg-red-600 mt-2 hover:scale-105 hover:bg-red-500 transition-all duration-100'>Delete</button>
            </div>
            
          </div>
          <div className="flex-1 p-6 mt-20">    
            <div className="grid grid-cols-5 ml-5 gap-5">
              {[...Array(6)].map((_, index) => (
                <div key={index} className="bg-white p-2 w-[255px] h-[400px] hover:scale-105 cursor-pointer rounded shadow text-center">
                  <div className="w-[240px] h-[380px] bg-gray-300 mb-4"></div>              
                </div>
              ))}
            </div>
          </div> 
          
        </div>
  )
}

export default PhotographyEditPage
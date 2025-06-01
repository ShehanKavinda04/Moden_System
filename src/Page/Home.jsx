import React from 'react'



const Home = () => {
 
  return (
    <div className="bg-[url('assets/bg_image_1.jpg')] bg-no-repeat bg-gray-600 bg-cover bg-blend-multiply " >
      <div className='flex items-center justify-between '>
        <div className='flex flex-col ml-20 text-center'>
          <p className='text-8xl font-medium items-center text-yellow-300'>More than models <br  /> & <br /> Photography</p>
          <p className='text-2xl font-medium text-justify ml-20 mt-20 text-white'>The Sri Lanka's modeling  and photography platform, <br />
            where diverse talent of all levels can safely connect and <br />collaborate with professionals.
          </p>
        </div>
        <div className='flex gap-15 mr-20 my-50'  >
          <div className="bg-[url('assets/modern_image.jpg')] w-[240px] h-[350px] bg-cover bg-no-repeat bg-gray-400  bg-blend-multiply ">
            <p className='text-sm font-medium'>MODELS</p>
            <button className='text-sm font-medium'>JOIN</button>
          </div>

          <div className="bg-[url('assets/photography_img.jpg')] w-[240px] h-[350px] bg-cover bg-no-repeat bg-gray-400  bg-blend-multiply ">
            <p className='text-sm font-medium'>PHOTOGRAPHER </p>
            <button className='text-sm font-medium'>JOIN</button>
          </div>

        </div>

        
       
      </div>

    </div>
  )
}

export default Home
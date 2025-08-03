import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'

const About = () => {

  const {ourTeam} = useContext(AppContext)
  
  return (
    <div className="font-sans mt-[110px] text-gray-800">
      <div className="bg-gray-100 py-4 text-center">
        <div className="max-w-6xl mx-auto px-4">
          <img className='w-[680px] h-[300px] mx-auto rounded-lg shadow-md' src={assets.bg_image_2} alt="" />
          <div className='flex flex-col items-center' >
            <div className='flex justify-center gap-5 bg-amber-400 py-3 px-1 w-[450px] h-[100px] rounded-xl'>
              <div className='hover:scale-105 cursor-pointer'>
                <p className='text-2xl font-bold font-mono'>75K</p>
                <p>People Connected</p>
              </div>

              <div className='bg-black w-[0.5px] mx-0'></div>
              
              <div className='hover:scale-105 cursor-pointer'>
                <p className='text-2xl font-bold font-mono'>$80M</p>
                <p>Capital Raised</p>
              </div>

              <div className='bg-black w-[0.5px] mx-0'></div>
              
              <div className='hover:scale-105 cursor-pointer'>
                <p className='text-2xl font-bold font-mono'>140</p>
                <p>Team Members</p>
              </div>            
            <div>              
          </div>
        </div>
              
              
        </div>                   

          <div className="py-16 px-6 max-w-4xl mx-auto text-center ">
            <p className="text-3xl font-bold mb-6">Our Story </p>
            <p className="text-gray-600 text-justify mb-4"> 
              Lorem ipsum dolor sit amat, consectetur advising edit.
              Sed eudemon temper ex, sed sodas enid sagittal eget. Duis sit amet sapient nec mi fermentum solicitude. 
              Null at rectus ac edit bandit pulvinate.
            </p>
            <p className="text-gray-600 text-justify mb-4">
              Suspenses potent. 
              Prion tincidunt libero sit ament relit ferments,
              at egesta metes placenta. 
              Carabiner tincidunt quam vitae eros facilities,
              ut curses risus condiments.
            </p>
            <p>
               CEO, Toby Shehan
            </p>
          </div>
          
        </div>
      </div>
      <div className='bg-blue-50'>
        <div className=" py-16 px-6 max-w-6xl mx-auto text-center">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <p className='text-2xl font-sans font-bold'> What do we value? All sorts of <br /> things! </p>
          </div>
          <div className='grid grid-cols-2 md:grid-cols-3 w-200 mx-auto'>
            {
              ourTeam.map((item,index )=>(

                <div key={index}>
                  <img src={item.image} className="rounded-full mx-auto w-33 mb-2" alt="office1" />

                  <p className="font-semibold">
                    {item.name}
                  </p>
                  <p className="text-gray-500 text-sm">Team Member</p>
                </div>

              ))
            }
                  
          </div>
          
        </div>
      </div>
        
      

      
    </div>
  )
}

export default About
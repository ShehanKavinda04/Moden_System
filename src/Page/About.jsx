import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div className="font-sans text-gray-800">
      <div className="bg-gray-100 py-4 text-center">
        <div className="max-w-6xl mx-auto px-4">
          <img className='w-[680px] h-[300px] mx-auto rounded-lg shadow-md' src={assets.bg_image_2} alt="" />
          <div className='flex flex-col items-center' >
            <div className='flex justify-center gap-5 bg-amber-400 py-3 px-1 w-[450px] h-[100px] rounded-xl'>
              <div>
                <p className='text-2xl font-bold font-mono'>75K</p>
                <p>People Connected</p>
              </div>

              <div className='bg-black w-[0.5px] mx-0'></div>
              
              <div>
                <p className='text-2xl font-bold font-mono'>$80M</p>
                <p>Capital Raised</p>
              </div>

              <div className='bg-black w-[0.5px] mx-0'></div>
              
              <div>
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
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 text-center max-w-4xl mx-auto">
          <div>
            <h3 className="font-bold text-xl mb-2">Shanghai</h3>
            <p className="text-gray-600">Data scientists and machine learning engineers work together here.</p>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-2">London</h3>
            <p className="text-gray-600">Home to our design team and AI research scientists.</p>
          </div>
          <div>
            <h3 className="font-bold text-xl mb-2">Washington D.C.</h3>
            <p className="text-gray-600">Business strategy and government relations team is based here.</p>
          </div>
        </div>
        <div className="text-center mt-6">
          <button className="bg-blue-600 text-white py-2 px-6 rounded-lg font-semibold hover:bg-blue-700 transition">See Open Positions</button>
        </div>

      </div>
        
      

      
    </div>
  )
}

export default About
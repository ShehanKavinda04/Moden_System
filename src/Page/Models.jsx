import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useContext } from 'react';
import {AppContext} from '../context/AppContext'

const Models = () => {
  const {speciality} = useParams()
  const [filterMod,setFilterMod] =useState([])
  const [showFilter,setShowFilter] = useState(false)
  const {Modern} = useContext (AppContext)
  const navigate = useNavigate()

  const applyfilter = ()=>{
    if(speciality){
      setFilterMod(Modern.filter(mod => mod.speciality === speciality))
    }else{
      setFilterMod(Modern)
    }
  }
  useEffect(()=>{
    applyfilter()
  },[Modern,speciality])

    
  return (
    <div className=' mb- ml-4'>
      <div className='mt-[125px]'>
        <p className='text-6xl font-serif text-center text-shadow-gray-600  '>MODELS</p> 
      </div>
      <p className='text-gray-600 text-xl fixed'>Browse through the Models <br /> Category.</p>
      <div className='flex flex-col sm:flex-row  '>  
        <div className='flex flex-col sm:flex-row items-start gap-5 mt-[100px] ml-3 mr-0 fixed '>
          <button className={`py-1 px-3 rounded border text-sm transition-all sm:hidden ${showFilter ? 'bg-indigo-500 text-white': ''}`} onClick={()=>setShowFilter(prev => !prev)}>Filters</button>
          <div className={`flex-col gap-1 text-sm text-gray-600 ${showFilter ? 'flex' : 'hidden sm:flex'}`} >
            <p onClick={()=> speciality === 'Photo Shoot' ? navigate('/Models') : navigate('/Models/Photo Shoot')} className={`w-[94vw] sm:w-auto pl-9 py-2.5 pr-16 border bg-black text-amber-200 border-gray-300 rounded-xl transition-all cursor-pointer ${speciality === "Photo Shoot" ? "bg-indigo-100 text-gray-950":""}`}>Photo Shoot</p>
            <p onClick={()=> speciality === 'Drama' ? navigate('/Models') : navigate('/Models/Drama')} className={`w-[94vw] sm:w-auto pl-5 py-2.5 pr-16 border bg-black text-amber-200 border-gray-300 rounded-xl transition-all cursor-pointer ${speciality === "Drama" ? "bg-indigo-100 text-gray-950":""}`}>Drama</p>
            <p onClick={()=> speciality === 'Films' ? navigate('/Models') : navigate('/Models/Films')} className={`w-[94vw] sm:w-auto pl-5 py-2.5 pr-16 border bg-black text-amber-200 border-gray-300 rounded-xl transition-all cursor-pointer ${speciality === "Films" ? "bg-indigo-100 text-gray-950":""}`}>Films</p>

          </div>  
        </div>
        <div className='flex flex-col sm:flex-row items-start gap-5 mt-4 ml-3 ' >        
        
          <div className=' grid grid-cols-5 gap-4 gap-y-6 w- ml-[300px] mt-10'>
            {
              filterMod.map((item , index)=>(
                <div onClick={()=>navigate(`/modelAboutPage/${item._id}`)} className='border border-gray-500 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[10px] transition-all duration-500 ' key={index}>
                  <img className='bg-blue-50 w-60  h-85' src={item.image} alt="" />
                  <div className='p-2' >
                    <div className='flex items-center gap-2 text-sm text-center text-green-500'>
                      <p className='w-2 h-2 bg-green-500 rounded-full'>

                      </p>
                      <p>
                        Available
                      </p>
                    </div>
                    <p className='text-gray-900 text-lg font-medium  ' >
                      {item.name}
                    </p>
                    <p className='text-gray-500 text-sm' >
                      {item.speciality}
                    </p>
                  </div>
            </div>
              ))
            }          
          </div>
            
        </div>
      </div>
      
    </div>
  )
}

export default Models
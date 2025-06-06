import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useContext } from 'react';
import {AppContext} from '../context/AppContext'

const Photography = () => {
  const {speciality} = useParams()
  const [filterPhog,setFilterPhog] =useState([])
  const [showFilter,setShowFilter] = useState(false)
  const {photographer} = useContext (AppContext)
  const navigate = useNavigate()

  const applyfilter = ()=>{
    if(speciality){
      setFilterPhog(photographer.filter(mod => mod.speciality === speciality))
    }else{
      setFilterPhog(photographer)
    }
  }
  useEffect(()=>{
    applyfilter()
  },[photographer,speciality])

  return (
    <div className='min-h-screen  ml-4 bg-white  '>
      <div className="text-center mt-5" >
        <p className='text-6xl font-serif text-center text-shadow-gray-600  '>PHOTOGRAPHERS</p>
      </div>
      <p className='text-gray-600 text-xl mt-5 ml-2'>Browse through the Photographers <br /> specialist.</p>
      <div className='flex flex-col sm:flex-row items-start gap-5 mt-4 ml-3' >           
        <button className={`py-1 px-3 rounded border text-sm transition-all sm:hidden ${showFilter ? 'bg-indigo-500 text-white': ''}`} onClick={()=>setShowFilter(prev => !prev)}>Filters</button>
        <div className={`flex-col gap-1 text-sm text-gray-600 ${showFilter ? 'flex' : 'hidden sm:flex'}`} >
          <p onClick={()=> speciality === 'cinematic photography' ? navigate('/Photography') : navigate('/Photography/cinematic photography')} className={`w-[94vw] sm:w-auto pl-9 py-2.5 pr-16 border bg-black text-amber-200 border-gray-300 rounded-xl transition-all cursor-pointer ${speciality === "cinematic photography "  ?  "bg-indigo-100 text-gray-950":"" }`}>cinematic photography</p>
          <p onClick={()=> speciality === 'Photographer' ? navigate('/Photography') : navigate('/Photography/Photographer')} className={`w-[94vw] sm:w-auto pl-4 py-2.5 pr-16 border bg-black text-amber-200 border-gray-300 rounded-xl transition-all cursor-pointer ${speciality === "Photographer" ? "bg-indigo-100 text-gray-950":""}`}>Photographer</p>
        </div>
        <div className='space-y-5 ml-15'>
          {
            filterPhog.map((item , index)=>(                  
              <div className=''>
                <div onClick={()=>navigate(`/appointment/${item._id}`)} className='flex flex-col md:flex-row items-center md:items-start gap-6  ' key={index}>
                  <div className='border border-gray-500 w-[220px] p-[5px] rounded-xl overflow-hidden cursor-pointer hover:translate-y-[10px]  transition-all duration-500 '>
                    <img className='bg-blue-50 w-[210px] object-cover  rounded-2xl  h-[250px]' src={item.image} alt="" />
                    <div className='p-2' >
                      <div className='flex items-center gap-2 text-sm text-center text-green-500'>
                        <p className='w-2 h-2 bg-green-500 m-0 rounded-full'>

                        </p>
                        <p className='m-0'>
                          Available
                        </p>
                      </div>
                      <p className='text-gray-900 text-lg font-medium m-1 ' >
                        {item.name}
                      </p>
                      <p className='text-gray-500 text-sm mb-0' >
                        {item.speciality}
                      </p>
                    </div>

                  </div>
                  <div className='grid md:grid-cols-3 gap-4 w-full md:w-3/4 '>
                    {
                      item.images.map((img ,imgIndex)=>(
                        <img onClick={()=>navigate(`/appointment/${item._id}`)} key={imgIndex} className='w-full  object-cover border border-gray-500 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[10px] transition-all duration-500 w-[]  h-[350px]' src={img} alt={`Photo ${imgIndex + 1}`} />
                      ))
                    }
                  </div>                      
                </div>
                <div className='bg-gray-600 opacity-10 mt-2 h-0.5'>
                </div>                    
              </div>              
            ))
          }                   
        </div>          
      </div>      
    </div>
  )
}

export default Photography
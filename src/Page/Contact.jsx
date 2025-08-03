import React, { useState } from 'react'
import { assets } from '../assets/assets'

const Contact = () => {

  const [inputDetail, setInputDetail] = useState ({
    email:"",
    name:""
  });
  const [contUser, setContUser]= useState([]);

  console.log(contUser)

  return (
     <div >
      <div className='text-center text-2xl mt-[125px] pt-10 text-gray-500 font-bold'>
        <p>CONTACT <span className='text-gray-700 font-medium'>US</span></p>
      </div>
      <div className='text-center text-gray-500 font-semibold text-lg mt-4'>        
        <p>Any questions or remarks? just write us a massage! </p>
      </div>
      <div>
        <div className='flex flex-col md:flex-row justify-center items-center gap-10 my-5'>
          <div className='flex flex-col justify-center  gap-0.5'>
            <p className='mb-0'>Email :</p>
            <input className='border w-[px] rounded p-1'  type="text" placeholder='email' value={inputDetail.email} onChange={(e)=>{
              e.preventDefault();
              setInputDetail (preInputData=> ({
                ...preInputData,
                email:e.target.value
              }));
            }}
             />
          </div>
          <div className='flex flex-col justify-center  gap-0.5 '>
            <p className='mb-0'>Name :</p>
            <input className='border w-[px] rounded p-1' type="text" placeholder='name' value={inputDetail.name} onChange={(e)=>{
              e.preventDefault()
              setInputDetail(preInputData => ({
                ...preInputData,
                name:e.target.value
              }));
            }} />
          </div>
        </div>
      </div>
      <div  className='flex flex-col justify-center items-center gap-0.5 my-5'>
        <button className='border py-1 px-50 rounded bg-black text-yellow-300  text-2xl font-medium hover:scale-105 transition-all hover:text-indigo-50' onClick={()=>{
          setContUser((pre)=>{
            return[
              ...pre,{
                name:inputDetail.name,
                email:inputDetail.email
              }
            ];
          });
          setInputDetail((pre) =>(pre.email.length > 0? ({
            ...pre,
            email:""
          }):(pre)));
          setInputDetail((pre)=>(pre.name.length > 0 ? ({
            ...pre,
            name:""
          }) : (pre)));
        }}
        >SUBMIT</button>
      </div>
      <div className='flex flex-col my-10 justify-center md:flex-row gap-10 mb-28 text-sm'>
        <img className='w-full md:max-w-[360px]' src={assets.modern_image} alt="" />

        <div className='flex flex-col justify-center items-start gap-6'>
          <p className='font-semibold text-lg text-gray-600'>Our OFFICE</p>
          <p className='text-gray-500'>249/A Niwandama Ja-ela <br /> suite 350, Washington, USA</p>
          <p className='text-gray-500'>Tel: (076) 8251139 <br /> Email: skavinda04@gmail.com </p>
          <p className='font-semibold text-lg text-gray-600 '>Careers at PRESCRIPTO</p>
          <p className='text-gray-500 text-justify sd:w-[250px] md:w-[400px]'>Learn more about our teams and job openings <br />
          We are here to help you with any questions or concerns you may have. <br />
          Feel free to reach out to us through the contact form below. <br />
          We will get back to you as soon as possible. <br />
          Thank you for choosing our services!</p>
          <button className='border border-black px-8 py-4 text-sm  cursor-pointer hover:bg-black hover:text-white transition-all duration-500'>Explore Jobs</button>
        </div>

      </div>

    </div>
  )
}

export default Contact
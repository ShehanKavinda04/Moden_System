import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'


const ModelAboutPage = () => {

  const navigate = useNavigate();
  const [comment, setComment] = useState("");
  const [commentData,setCommentData] = useState([])


  

  console.log(commentData);
  
  return (
    <div className='p-6 bg-white mt-[100px] flex flex-col gap-10'>
      <div className='flex justify-center  my-5 md:flex-row gap-55'>
        <div className='flex flex-col items-center gap-3'>
          <img src={assets.upload_area} alt="" />
          <p className='mb-0 text-3xl font-sans font-bold '>Name</p>
           <div className='text-3xl mb-3'> {"★".repeat(0) + "☆".repeat(5)}</div>
          <p className='text-xl font-medium'>Age: </p>
          
        </div>
        <div className='gap-20 flex flex-col items-center md:items-start md:w-[500px]'>
          <div >
            <p className='text-2xl font-medium'>About</p>
            <p className='text-justify md:w-[550px]'>Adriana is a Brazilian model, actress, and businesswoman. She was
            born in Salvador, Bahia, Brazil. Lima is primarily known for her
            work as one of the Victoria’s Secret Angels from 1999 to 2018.
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Numquam,
            ipsa.</p>
          </div>
          <div className='flex gap-4'>
            <button onClick={() => navigate(`/appointment`)} className='border w-[150px] h-[35px] bg-amber-300 rounded hover:bg-amber-400 hover:scale-105 font-medium '>Booking</button>
          <button className='border w-[150px] h-[35px] bg-amber-300 rounded hover:bg-amber-400 hover:scale-105 font-medium '>Availability</button>
          </div>
        </div>
        
      </div>
      <div className='flex justify-center'>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-10'>
          <img className='w-[280px] h-[380px]' src={assets.upload_area} alt="" />
          <img className='w-[280px] h-[380px]' src={assets.upload_area} alt="" />
          <img className='w-[280px] h-[380px]' src={assets.upload_area} alt="" />
          <img className='w-[280px] h-[380px]' src={assets.upload_area} alt="" />
        </div>
      </div>
      <div className='mx-15 mt-20'>
        <div className='flex justify-between md:flex-row gap-50'> 
          <div > 
            <div className='flex flex-col items-center'>
              <img className='w-[150px] rounded-full' src={assets.upload_area} alt="" />
              <p className='text-4xl font-bold'>aaaaaaa</p>            
            </div>
            <div className='flex flex-col mt-3'>
              <p className='text-2xl font-sans font-medium mb-2'>Customer Reviews</p>
              <div className='text-3xl mb-3'> {"★".repeat(0) + "☆".repeat(5)}</div>
              <p className='text-2xl font-sans font-medium mb-2'>Comment</p>
              <textarea onChange={(e)=>{
                e.preventDefault();
                setComment(preComment => ({
                  ...preComment,
                  comment: e.target.value
                }));
              }}  className='border-1 border-gray-400 w-[350px] h-[140px] rounded-xl p-2' placeholder='your comment'></textarea>
            </div>
            <div className='flex justify-end mt-4'>
              <button className='border bg-green-600 font-medium hover:bg-green-800 hover:text-gray-100 hover:scale-105 transition-full duration-75 rounded h-[30px] w-[125px]' onClick={()=>{
                setCommentData((pre)=>{
                  return[
                    ...pre,{
                      comment:comment
                    }
                  ];                  
                });
                setComment((pre)=>(pre.length>0? "" : pre));
              }} >Submit</button>
            </div>
            
          </div>
          <div className='flex flex-col gap-2 '>
            <div className='flex gap-4 border px-3 py-1 rounded-lg'>
              <div className='flex flex-col items-center'>
                <img className='w-[80px] rounded-full' src={assets.upload_area} alt="" />
                <p className='m-0'>aaaaaaa</p>
                <div>☆☆☆☆☆</div>
              </div>
              <p className='text-justify mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.</p>
            </div>
            <div className='flex gap-4 border px-3 py-1 rounded-lg'>
              <div className='flex flex-col items-center'>
                <img className='w-[80px] rounded-full' src={assets.upload_area} alt="" />
                <p className='m-0'>aaaaaaa</p>
                <div>☆☆☆☆☆</div>
              </div>
              <p className='text-justify mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.</p>
            </div>
            <div className='flex gap-4 border px-3 py-1 rounded-lg'>
              <div className='flex flex-col items-center'>
                <img className='w-[80px] rounded-full' src={assets.upload_area} alt="" />
                <p className='m-0'>aaaaaaa</p>
                <div>☆☆☆☆☆</div>
              </div>
              <p className='text-justify mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.</p>
            </div>
            <div className='flex gap-4 border px-3 py-1 rounded-lg'>
              <div className='flex flex-col items-center'>
                <img className='w-[80px] rounded-full ' src={assets.upload_area} alt="" />
                <p className='m-0'>aaaaaaa</p>
                <div>☆☆☆☆☆</div>
              </div>
              <p className='text-justify mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.</p>
            </div>
            <div className='flex gap-4 border px-3 py-1 rounded-lg'>
              <div className='flex flex-col items-center'>
                <img className='w-[80px] rounded-full' src={assets.upload_area} alt="" />
                <p className='m-0'>aaaaaaa</p>
                <div>☆☆☆☆☆</div>
              </div>
              <p className='text-justify mt-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum.</p>
            </div>
          </div>
          
        </div>
      </div>
      
    </div>
  )
}

export default ModelAboutPage

import React, { useEffect, useState } from 'react'

const CreatePhotographyPage = () => {
 
  const[inputVal,setInputVal]=useState({
    models: '',
    title: '',
    date: '',
    description: '',
    cameraDetails: ''
  });

  const [myData,setMyData]= useState([]);
  const[submit,setSubmit]=useState(0);

  const [selectedImages,setSelectedImage] = useState ([])

  const onSelectedFile =(e)=>{
    const selectedFile = e.target.files;
    const selectedImageArray = Array.from(selectedFile);

    const imageArray= selectedImageArray.map((file)=>{
      return URL.createObjectURL(file);
    });

    setSelectedImage((pre)=>pre.concat(imageArray));

  }
  
  useEffect(()=>{
    clickHandler();
    alert("created sucsusfull ");
    console.log(myData)
    console.log(selectedImages)

  // eslint-disable-next-line react-hooks/exhaustive-deps
  },[submit])

  const clickHandler = () => {
    setMyData({
      models: inputVal.models,
      title: inputVal.title,
      date: inputVal.date,
      description: inputVal.description,
      cameraDetails: inputVal.cameraDetails
    })
    ,setInputVal((preData) => (preData.models.length > 0? ({
      ...preData,
      models: ''
    }) : preData))  
    ,setInputVal((preData) => (preData.title.length > 0? ({
      ...preData,
      title: ''
    }) : preData))
    ,setInputVal((preData) => (preData.date.length > 0? ({
      ...preData,
      date: ''
    }) : preData))
    ,setInputVal((preData) => (preData.description.length > 0? ({
      ...preData,
      description: ''
    }) : preData))
    ,setInputVal((preData) => (preData.cameraDetails.length > 0? ({
      ...preData,
      cameraDetails: ''
    }) : preData))  
    
  }
  
  return (
    <div className='flex'>
      {/*-------------------- said bar information section ----------------------------  */}
      <div className='w-[215px] bg-black h-[100] '>
        <div className='flex flex-col mb-2 px-2 mt-20 text-center mt'>              
          <p className='text-gray-50 mb-1 mt-4 text-xl'> Models </p>
          <input className='text-gray-800 mb-0 mt-1 p-0.5 w-auto bg-white rounded' type='text' value={inputVal.models} onChange={(e)=>{
            e.preventDefault();
            setInputVal({...inputVal, models: e.target.value});
          }} />

          <p className='text-gray-50 mb-1 mt-4 text-xl'> Title  </p>
          <textarea name="Title" className='text-gray-800 mb-0 mt-1 p-0.5 w-auto bg-white rounded' type='text' value={inputVal.title} 
          onChange={(e)=>{
            e.preventDefault();
            setInputVal({...inputVal, title: e.target.value});
          }} />

          <p className='text-gray-50 mb-1 mt-4 text-xl'> Date </p>
          <input className='text-gray-800 mb-0 mt-1 pt-0.5 pb-0.5 pl-2 pr-2 w-auto bg-white rounded' type='date' value={inputVal.date} onChange={
            (e)=>{
            e.preventDefault();
            setInputVal({...inputVal, date: e.target.value});
          }} />
        </div>        

        <div className='flex justify-center my-4'>
          <div className='h-[0.5px] bg-white w-[160px]'></div>
        </div>
        
        <div className='flex flex-col mb-2 px-2 text-center'>
          <p className='text-gray-50 mb-2.5 mt-2  text-xl'>Description</p>
          <textarea name="Description" className='text-gray-800 mb-0 mt-1 p-0.5 w-auto bg-white rounded' type='text' value={inputVal.description}
          onChange={
            (e)=>{
            e.preventDefault();
            setInputVal({...inputVal, description: e.target.value});
            }
          } />
        
          <p className='text-gray-50 mb-2.5 mt-4 text-xl'>Camera Details</p>
          <textarea name="CameraDetails" className='text-gray-800 mb-0 mt-1 p-0.5 w-auto bg-white rounded' type='text' value={inputVal.cameraDetails} 
          onChange={(e)=>{
            e.preventDefault();
            setInputVal({...inputVal, cameraDetails: e.target.value});
          }}/>
        </div>

        {/* ----------------------------------------- All data submitted to submit button -------------------------------------- */}

        <div className='mt-20 justify-items-center'>
          <button onClick={()=> setSubmit((pre)=>(pre===0? 1 : 0)
            )}  className='text-white flex bg-green-600 mb-0 px-15 py-1 rounded cursor-pointe mt-2 hover:scale-105 hover:bg-green-500 transition-all duration-100'
          >Submit</button>
        </div>
        
      </div>
      {/* ----------------------------------- body image add card section ------------------------------------- */}
      <div className='ml-[20px] mt-[100px]' >
        <label className=' py-2 px-3 cursor-pointer rounded-2xl bg-yellow-500 font-medium'>
          <span className='text-xl' >+</span>ADD Image
          <input className='hidden' type='file' onChange={onSelectedFile} name='image' multiple accept='image/png , image/jpeg , image/web'/>
        </label>
        <div className='grid grid-cols-5 gap-7 mt-3 ml-[45px] '>
          {
            selectedImages && selectedImages.map((image, index)=>{
              return (
                <div key={image}>
                  <div className='w-[255px] flex flex-col items-center gap-3'>
                    <div className='flex flex-col items-end gap-4'>
                      <img className='w-full object-center ' src={image} alt="uploadImage" />
                      <button className='py-1 px-4 rounded font-medium text-amber-50 bg-red-700 cursor-pointer' onClick={()=>setSelectedImage(selectedImages.filter((e)=>e !== image))}>Delete</button>
                    </div>
                    <div>
                      <p className='text-xl'>{index + 1}</p>
                    </div>
                  </div>
                </div>
              )
            })
          }

        </div>
      </div> 
      
    </div>
  )
}

export default CreatePhotographyPage
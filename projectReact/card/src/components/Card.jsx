import React from 'react'

const Card = ({data}) => {
    
  //  console.log(data)

  return (
    
   <div className='bg-black h-screen w-screen p-10 flex items-center justify-between'>
     <div className='bg-white text-black inline-block p-6 text-center rounded'>
      <div className='h-44 w-44 overflow-hidden mb-3 ' >

     <img className='h-full object-cover w-full  ' src={data.ProfilePhoto} alt="" />
      </div>
   <h1 className='text-2xl font-semibold mb-4'>{data.Name}</h1>
   <h2> {data.Age}</h2>
   <h2>{data.City}</h2>
  <button className='bg-emerald-700 text-white px-4 py-2 rounded font-medium mt-4'>Add Friend</button>
</div>
</div>
  )
}

export default Card
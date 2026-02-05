import React from 'react'
import { useForm } from "react-hook-form"

import { nanoid } from 'nanoid'

const SignIn = (props) => {
  const{toggler,setToggler, users , setUsers}=props
  const{register,handleSubmit,reset}=useForm()

 const submitHandler=(data)=>{
     data.id=nanoid();
     console.log(data)
     const copyUsers=[...users]
     copyUsers.push(data)
     setUsers(copyUsers)
     // setUsers([...users,data])
     reset();
    }

    
  
  
  return (
    <div>
        <form onSubmit={handleSubmit(submitHandler)} className='mt-10 w-[60%] mx-auto'>
    <h1 className='text-5xl font-black mb-7'>Get back to them</h1>
    

     <input {...register("email")} type="email" placeholder='Enter your email'
    className='block font-thin mb-2 border-b outline-0 text-xl  p-2 w-full' />
    
     <input {...register("password")} type="password" placeholder='Enter your password' 
    className='block font-thin mb-2 border-b outline-0 text-xl  p-2 w-full' />
    <button  className='text-black bg-white rounded-full font-bold p-1'>SignIn</button>
    <br />
    <small>
      Don't have an account ?{""}   
      <button type='button' onClick={()=>{setToggler(!toggler)}} className='text-black ml-4'>SignIn</button>
    </small>
  </form></div>
  )
}

export default SignIn
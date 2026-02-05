import { nanoid } from 'nanoid'
import React from 'react'
import { useForm } from 'react-hook-form'


const SignUp = (props) => {
  // const toggler=props.toggler
  // const setToggler= props.setToggler
  const{toggler,setToggler , users , setUsers}=props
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
    <h1 className='text-5xl font-black mb-7'>Let's start our journey</h1>
    <input {...register("name")} type="text" placeholder='Enter your name' 
    className='block font-thin mb-2 border-b  outline-0 text-xl p-2  w-full' />

     <input {...register("email")} type="email" placeholder='Enter your email'
    className='block font-thin mb-2 border-b outline-0 text-xl  p-2 w-full' />
    
     <input {...register("password")} type="password" placeholder='Enter your password' 
    className='block font-thin mb-2 border-b outline-0 text-xl  p-2 w-full' />
    <button className='text-black bg-white rounded-full font-bold p-1'>SignUp</button>
    <br />
    <small>
      Already have an account ?{""}   
      <button type='button'  onClick={()=>{setToggler(!toggler)}} className='text-black ml-4'>SignUp</button>
    </small>
  </form></div>
  )
}

export default SignUp
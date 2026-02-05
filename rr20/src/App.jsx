import React from 'react'
import { useForm } from 'react-hook-form'

const App = () => {
  const { register, handleSubmit,formState:{errors} } = useForm()
  const SubmitHandler = (data) => console.log(data)
  return (
    <div>
      <form onSubmit={handleSubmit(SubmitHandler)}>
      <input type='text' {...register("fullName",{
        required:"full name is required",
        minLength:4,
        maxLength:15,
      })} />  
       
       <p className={`${
        errors?.fullName?.type=== "minLength"?"block text-red-500":"hidden"
       }`}>
       there must be at least 4 character name
       </p>
<button>submit</button> 
      </form>
    </div>
  )
}

export default App
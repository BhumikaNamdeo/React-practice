import React, { useState } from 'react'

const App = () => {
const [name, setname] = useState("")
const [user, setuser] = useState([ ])
    const submitHandler=(e)=>{
        e.preventDefault();
       console.log(name);
       const newArr=[...user,name]
       setuser(newArr)
       setname("");
    }
  return (
    <div>
      <form  onSubmit={(e)=>{
        submitHandler(e)
      }} className='p-4'>
        <input value={name} onChange={(e)=>{
          setname(e.target.value)
        }} className='text-5xl border-4 border-blue-400' type="text" placeholder='name'/>
        <br />  
        <button className='border-2 border-blue-300 text-2xl mt-4'>submit</button>
      </form>

      <div>
        {user.map(function(elem){
            return <h1>{elem}</h1>
          })
        }

      </div>
  </div>

    
   )
}

export default App
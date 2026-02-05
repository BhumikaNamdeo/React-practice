import React, { useState } from 'react'
import { useRef } from 'react'

const App = () => {
  const [on, setOn] = useState(false)

  const buttonRef = useRef(null)
  const boxRef = useRef(null)
 const colorChange=()=>{
    if(!on){
     boxRef.current.style.backgroundColor ='yellow'
     setOn(true)
    }else{
      boxRef.current.style.backgroundColor ='white'
      setOn(false)
    }
    
 }

  return (

      <div className='p-6'>
        <div ref={boxRef} className='h-28 w-28 border-2 border-black rounded-full' id='box' >
      </div>
      <button ref={buttonRef} 
       onClick={colorChange} className='p-1 text-2xl font-bold bg-sky-200 rounded-xl  m-4'>click</button>
      </div>
    
  )
}

export default App
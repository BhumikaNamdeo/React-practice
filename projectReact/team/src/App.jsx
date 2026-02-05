import React, { useRef } from 'react'
import { useState } from 'react'

const App = () => {

   const [team, setteam] = useState(["MI","csk","KKR","RCB","DC","SRH","GT","RR"])

  const teamHandler =()=>{
    const winner =  Math.floor(Math.random()*team.length)
    TeamRef.current.innerText = team[winner] 

  }
  const TeamRef = useRef(null)
  
  return (
    <div className='h-screen w-screen bg-gray-300 pt-12'>
      <div className='flex itmes-center justify-center'>
        <button onClick={teamHandler} className='px-4 py-2 bg-blue-300 rounded-lg text-black font-semibold'>who will win the IPL 2025?</button>
        </div>
      <div className='mt-40'>
        <h1 ref={TeamRef} className='text-center text-black capitalize text-2xl font-bold'>2k25 winner is</h1>
      </div>
    </div>
  )
}

export default App
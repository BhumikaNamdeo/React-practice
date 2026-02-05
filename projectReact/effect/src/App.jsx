import React, { useEffect, useRef, useState } from 'react'


const App = () => {

  const mainRef = useRef(null)
  const [theme, setTheme] = useState(localStorage.getItem('theme'))

  const changeMode =()=>{
    if(theme =='light'){
      localStorage.setItem('theme','dark')
      setTheme('dark')
    }else{
      localStorage.setItem('theme','light')
      setTheme('light')
    }
  }
  useEffect(function(){
    mainRef.current.setAttribute('id',theme)
  },[theme])

  return (
    <div ref={mainRef} className='p-6 h-screen w-full flex justify-center items-center'>
      <div className='w-full fixed top-0 left-0 flex justify-between px-10 py-5 items-center'>
        <h1 className='font-medium'>sheryians</h1>
     
      <div className='flex gap-10 font-medium '>
        <h2>about</h2>
        <h2>compony</h2>
        <h2>contact</h2>
        <h2 onClick={changeMode}>mode</h2>
      </div>
      </div>
      <h1 className='text-5xl font-medium text-center mt-10'> sheryians</h1>
    </div>
  )
}

export default App
import React, { useRef } from 'react'

const App = () => {

const boxRef = useRef(null)

function randomColor(){
 const value1 = Math.floor(Math.random()*256)
 const value2 = Math.floor(Math.random()*256)
 const value3 = Math.floor(Math.random()*256)

 boxRef.current.style.backgroundColor =`rgb(${value1},${value2},${value3})`
}


  return (
    <div className='p-12'>
      <div className='h-40 w-40 border-2 border-black bg-gray-500 rounded-full' id='box' ref={boxRef}>

      </div>
      <button onClick={randomColor} className='border-2 border-gray-950 hover:bg-blue-300 m-6 rounded p-1 font-bold' >click</button>
    </div>
  )
}

export default App
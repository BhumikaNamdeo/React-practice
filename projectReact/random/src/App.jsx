import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useRef } from 'react'


const App = () => {
  const oggyRef = useRef(null)
  const [xValue, setXValue] = useState(0)
  const [yValue, setYValue] = useState(0)
  const btnClick=()=>{
    const x=Math.random()*90
    const y=Math.random()*90
    setXValue(x)
    setYValue(y)
  }

  useEffect(function(){
    oggyRef.current.style.left=xValue+'%'
    oggyRef.current.style.top=yValue+'%'
  },[xValue,yValue])

  return (
    <div>
      <img ref={oggyRef} src="https://imgs.search.brave.com/iUYDjr-v8Q_Lnn-A-8V0fDHo8r5j_jRxwFF5lIeluJ8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wbmdm/cmUuY29tL3dwLWNv/bnRlbnQvdXBsb2Fk/cy9vZ2d5LTIzLTc2/OHgxMDI0LnBuZw" alt="" />
    <button onClick={btnClick}>button</button>
    </div>
  )
}

export default App
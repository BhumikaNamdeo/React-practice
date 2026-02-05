import React from 'react'
import { useSelector,useDispatch } from 'react-redux'

const{ cart,product,user}=useSelector((state)=>state)


const App = () => {
  return (
    <div>
      <h1>product</h1>
      <ul>
      
      </ul>
    </div>
  )
}

export default App
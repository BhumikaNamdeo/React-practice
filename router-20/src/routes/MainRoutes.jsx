import React from 'react'
import Home from '../Components/Home'
import Product from '../Components/Product'
import Service from '../Components/Service'
import About from '../Components/About'
  import { Routes ,Route} from 'react-router-dom'

const MainRoutes = () => {
  return (
   <Routes>
       <Route path="/" element={<Home/>}/>
            <Route path="/Product" element={<Product/>}/>
             <Route path="/Service" element={<Service/>}/>
              <Route path="/About" element={<About/>}/>
         
         </Routes>
  )
}

export default MainRoutes
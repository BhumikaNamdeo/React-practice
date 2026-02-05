import React from 'react'
import Navbar from './component/Navbar'
import Footer from './component/Footer'
import MainRoutes from './Routes/MainRoutes'

const App = () => {
  return (
    <div className='font-thin'>
      <Navbar/>
      <MainRoutes/>
      {/* <Footer/> */}
    </div>
  )
}

export default App
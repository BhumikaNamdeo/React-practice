import React from 'react'
import { Outlet, useNavigate } from 'react-router-dom'

const Service = () => {
  const Navigate=useNavigate();
  return (
    <div>
    <h1>services</h1>
  <button onClick={()=>Navigate("/Service/details")} className="bg-white px-4 py-2 rounded text-black">
    Get more Details
  </button>
  <hr className="my-4" />
            <Outlet />
    </div>
  )
}

export default Service
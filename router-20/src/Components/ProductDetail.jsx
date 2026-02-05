import React from 'react'
import { useNavigate } from 'react-router-dom'

const ProductDetail = () => {
  const navigate = useNavigate()
  return (
    <div>
      <h1>productDetails</h1>
              <button onClick={()=>navigate(-1)} className="bg-white px-4 py-2 rounded text-black">
                go back
              </button>
    </div>
  )
}

export default ProductDetail
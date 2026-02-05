import React from 'react'
import { NavLink } from 'react-router-dom'

const Nav = () => {
  return (
    <div className='flex p-5 justify-center gap-10'>
         <NavLink
                style={(e) => (e.isActive ? { fontWeight: 900 } : {})}
                className={(e) => (e.isActive ? "text-red-400" : "")}
                to="/"
            >
                Home
            </NavLink>
            <NavLink
                style={(e) => (e.isActive ? { fontWeight: 900 } : {})}
                className={(e) => (e.isActive ? "text-red-400" : "")}
                to="/Product"
            >
                Products
            </NavLink>
            <NavLink
                style={(e) => (e.isActive ? { fontWeight: 900 } : {})}
                className={(e) => (e.isActive ? "text-red-400" : "")}
                to="/Service"
            >
                Services
            </NavLink>
            <NavLink
                style={(e) => (e.isActive ? { fontWeight: 900 } : {})}
                className={(e) => (e.isActive ? "text-red-400" : "")}
                to="/About"
            >
                About
            </NavLink>
    </div>
  )
}

export default Nav
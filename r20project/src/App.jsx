import React, { useState } from 'react'
import SignIn from './components/SignIn'
import SignUp from './components/SignUp'
import Users from './components/Users'

const App = () => {
  const [toggler, setToggler] = useState(true)
  const [users, setUsers] = useState([])
  return (
    <main className='w-screen flex overflow-y-auto  bg-gray-500 text-white p-8'>
      <div className='w-[70%] bg-gray-700 p-25 rounded mx-auto'>
      {toggler ? <SignUp toggler={toggler} setToggler={setToggler} users={users} setUsers={setUsers}/> 
      : <SignIn toggler={toggler} setToggler={setToggler} users={users} setUsers={setUsers} />}
       </div>
       <div className='w-[30%] ml-4 rounded bg-gray-400 p-10 mx-auto'>
        <Users users={users} setUsers={setUsers}/>
       </div>
    </main>
    
  )
}

export default App
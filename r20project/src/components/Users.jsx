

const Users = (props) => {
  const{users , setUsers}=props
   const deleteHandler=(id)=>{
       const copyUsers=[...users]
     const filterUsers= copyUsers.filter((user)=>user.id !=id);
       setUsers(filterUsers)
   }
  const userList=users.map((user)=>{
  return (
      <ul key={user.id}  className="flex items-center justify-between  bg-gray-700 rounded-2xl p-2  mb-2">
        <li >
            <p className="block text-2xl mb-1">{user.name }</p>
            <small className='md:font-semibold'>{user.email}</small>
        </li>
       <button onClick={()=>deleteHandler(user.id)} className='md:text-red-600'>delete</button>
      </ul>
        

  )
  })
  return(
    <ul className="w-[80%]">
     {users.length !=0 ?(userList):(<h1 className="text-2xl font-bold text-red-600">user not found</h1>)}
    </ul>
  )

  
}

export default Users
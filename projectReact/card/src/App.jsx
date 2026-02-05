import React from 'react'
import Card from './components/Card'
const App = () => {


  const users = [
    {
      Name: "Alice Johnson",
      City: "New York",
      Age: 28,
      Profession: "Software Engineer",
      ProfilePhoto: "https://images.unsplash.com/photo-1729877251622-a9043a2ec183?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      Name: "Bob Smith",
      City: "Los Angeles",
      Age: 35,
      Profession: "Graphic Designer",
      ProfilePhoto: "https://images.unsplash.com/photo-1729877251622-a9043a2ec183?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      Name: "Charlie Davis",
      City: "Chicago",
      Age: 40,
      Profession: "Data Scientist",
      ProfilePhoto: "https://images.unsplash.com/photo-1729877251622-a9043a2ec183?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      Name: "Diana Lee",
      City: "San Francisco",
      Age: 30,
      Profession: "Marketing Manager",
      ProfilePhoto: "https://images.unsplash.com/photo-1729877251622-a9043a2ec183?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    },
    {
      Name: "Evan Martinez",
      City: "Miami",
      Age: 25,
      Profession: "Photographer",
      ProfilePhoto: "https://images.unsplash.com/photo-1729877251622-a9043a2ec183?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
    }
  ];
  
    


  return (
<div>
<div> 
{users.map(function(user,idx){
    // return <Card  user={user.Name} age={user.Age} city={user.City} image={user.ProfilePhoto}/>
    return <Card key={idx} data={user}/>
})}
</div>
</div>

  )
}

export default App
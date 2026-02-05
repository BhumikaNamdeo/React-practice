// import React, { useState } from 'react'

// const App = () => {
//   // const [scores, setScores] = useState([234,345,456,678]);
//   // let scoreRender= scores.map((score,index)=>(
//   //   <li key={index}>{score}</li>
//   // ));

//   const [profile, setProfile] = useState([
//     {name:"bhumi",age:18,city:"Bhopal"},
//     {name:"bhumi",age:18,city:"Bhopal"},
//     {name:"bhumi",age:18,city:"Bhopal"},
//   ]);

//   let profileHandler =profile.map((profile,index)=>{
//     <div key={index}>
//       <h1>name:{profile.name}</h1>
//       <h1>age: {profile.age}</h1>
//       <h1>city: {profile.city}</h1>
//     </div>


//   });
  
   
  
//   // let num =2;
//   // let str ="bhumi";
//   // let bool = true;
//   // let n = null;
//   // let u= undefined;
//   // let arr =["bhumi",1,2,null,true]
//   // let obj={
//   //   name:"trisha",
//   //   age:12,
//   //   city:"bhopal",
//   //   married:false
//   // }

//   return (
//     <div>
//       {/* <h1>number:{num}</h1>
//       <h1>string:{str}</h1>
//       <h1>boolean:{bool}</h1>
//       <h1>null:{n}</h1> 
//       <h1>undefine:{u}</h1>
//        <h1>array:{arr}</h1>
//        <h1>object:{obj.name}</h1> */}
//        <h1>scores</h1>
//       <ol>{scoreRender}</ol>
//       <div>{profileHandler}</div>
//     </div>
//   )
// }

// export default App



import React, { useState } from 'react'

const App = () => {
  const [profile, setProfile] = useState([
    {name:"bhumi",age:12,city:"bhopal"},
    {name:"bhumi",age:12,city:"bhopal"},
    {name:"bhumi",age:12,city:"bhopal"},
  ])

  let profileRender=profile.map((profile,index)=>{
    <div key={index}>
      <h1>name:{profile.name}</h1>
      <h1>name:{profile.age}</h1>
      <h1>name:{profile.city}</h1>      
    </div>
  })
  return (
    <div>{profileRender}</div>
  )
}

export default App
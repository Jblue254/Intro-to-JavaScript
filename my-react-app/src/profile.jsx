import React from 'react';
import { useState } from 'react'

// function Profile({user}) {
//   return (
//     <>
//     <h2>{user.Name}</h2>
//     <p>{user.Age}</p>
//     <h2>{user.Gender} </h2>
//     </>
//   )
// }

function Profile() {
  const [user , setUser] = useState({name:'John' , age : 30 , gender : ''});
  const updateAge = () =>{
    setUser(prevUser => ({...prevUser , age : prevUser.age + 1}))
  }
  return (
    <>
    <h2>Name : {user.name}</h2>
    <p>Age: {user.age}</p>
    <h2>Gender:{user.gender} </h2>
    <button onClick={updateAge}>Increase Age</button>
    </>

  )
}


export default Profile
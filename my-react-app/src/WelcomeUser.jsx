import React from 'react'

function WelcomeUser({isLoggedIn}) {
  return (
    <>
    {isLoggedIn &&  <p>Welcome, Back!</p>}
    </>
  )
}

export default WelcomeUser
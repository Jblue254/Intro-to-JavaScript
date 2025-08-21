import React, { useState } from 'react'

const MyComponent = () => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    if (isLoggedIn) {
          return (
    <p>Welcome back!</p>
  )
    }else{
        return (
            <button onClick={() => setIsLoggedIn(true)}>Log In</button>
        )
    }

}

export default MyComponent
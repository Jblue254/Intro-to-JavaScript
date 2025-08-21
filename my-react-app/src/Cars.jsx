import React from "react"
import { useState } from "react"

function Cars() {
  const [name, setName] = useState('Mazda')
  const [doors, setDoors] = useState(2)
  const [engineType, setEngineType] = useState('v12')
  const [color, setColor] = useState('blue')



  return (
    <>
      <h4>Name: {name}</h4>
      <p>Doors: {doors}</p>
      <p>EngineType: {engineType}</p>
      <p>color: {color}</p>
      
      <label htmlFor="Name">Name:</label>
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
      <br /><br />
      <label htmlFor="Doors">Doors:</label>
      <input type="text" value={doors} onChange={(e) => setDoors(e.target.value)} />
      <br /><br />
      <label htmlFor="EngineType">Engine Type:</label>
      <input type="text" value={engineType} onChange={(e) => setEngineType(e.target.value)} />
       <br /><br />
      <label htmlFor="color">Color:</label>
      <input type="text" value={color} onChange={(e) => setColor(e.target.value)} />
    </>
  )
}

export default Cars
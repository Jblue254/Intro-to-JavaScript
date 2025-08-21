import { useState } from "react"

// function UserInfo({name, age, gender}){
//     return (
//         <div>
//             <h2>Name: {name}</h2>
//             <p>Age: {age}</p>
//             <p>Gender: {gender}</p>
//         </div>
//     )
// }
// export default UserInfo

function UserInfo(){
    const [name, setName] = useState('Joe Doe')
    const [age, setAge] = useState(18)
    const [gender, setGender] = useState('')
    return (
        <div>
            <h2>Name: {name}</h2>
            <p>Age: {age}</p>
            <p>Gender: {gender}</p>
            <button onClick={() => setAge(age +1)}>Increase age</button>
            <br /><br />
            <label htmlFor="Name">Name:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)}/>
            <br /><br />
            <label htmlFor="Age">Email Address:</label>
            <input type="text" value={age} onChange={(e) => setAge(e.target.value)}/>
            <br /><br />
            <label htmlFor="Gender">Gender:</label>
            <input type="text" value={gender} onChange={(e) => setGender(e.target.value)}/>
        </div>
    )
}
export default UserInfo
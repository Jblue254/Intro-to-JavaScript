import { useState } from "react"
function StudentForm() {
    const [name, setName] = useState('Joe Doe')
    const [email, setEmail] = useState('japhethkiprono2020@gmail.com')
    const [course, setCourse] = useState('')
    const [phonenumber, setPhoneNumber] = useState('')
     
    const tab = {
        padding :'30px',
        backgroundColor : '#5E90E0',
        border:'2px',
        textAlign:'center',
        marginLeft : '150px',
        marginRight : '150px',
        borderColor : '#5C5CFF',
        borderRadius : '25px'

    }
    const button2 ={
        backgroundColor:'#B3E05E',
        fontWeight: 'bold',
        
    }
    const tab2 = {
         backgroundColor:'#ACC8E5',
         marginLeft:'200px',
         marginRight:'200px',
    
    }

    return (
   
<div style={tab}>

            <label htmlFor="Full Name">Full Name:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
            <br /><br />
            <label htmlFor="email">Email Address:</label>
            <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} />
            <br /><br />
            <label htmlFor="course">Course:</label>
            <input type="text" value={course} onChange={(e) => setCourse(e.target.value)} />
            <br /><br />
            <label htmlFor="phone number">Phone Number:</label>
            <input type="number" value={phonenumber} onChange={(e) => setPhoneNumber(e.target.value)} />
            <br /><br />
            <div style={tab2} >
            <p>FullName: {name}</p>
            <p>Email: {email}</p>
            <p>Course: {course}</p>
            <p>Phone Number: {phonenumber}</p>
            </div>
            <button style={button2} >SUBMIT</button>

</div>
    )
}
export default StudentForm
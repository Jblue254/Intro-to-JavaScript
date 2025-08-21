import styled from 'styled-components'
function Dashboard({ username, onLogout }) {
  const headingStyle = {
    color: 'blue',
    fontSize : '24px',
    textAlign : 'center',
    backgroundColor : '#f4f4f4',
    padding : '10px',
    borderRadius : '5px'
  };
  const buttonTwo ={
    backgroundColor: '#F74F22',
    borderRadius: '2px',
    Color: 'red'

  };
  const para = {
    color : 'green',
  
  }
  const Button = styled.button`
  background-Color : blue;
  color:white;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  font-size : 16px;
  cursor : pointer;
  &:hover {
  background-color :darkblue};
  `

  
  
  return (

    <div>
      
      <h2 >Welcome, {username} 🎉</h2>
      <p >This is your dashboard. You can add more features here!</p>
      <Button onClick={onLogout}>Logout</Button>
    </div>
  );
}
export default Dashboard
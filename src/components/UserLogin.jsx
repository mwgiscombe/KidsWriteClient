import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../store/actions/users.actions';
import { fetchCurrentUser } from '../store/actions/users.actions';



function UserLogin() {
  
  const [userName, setUserName] = useState('')
  const [password, setPassword]=useState('')
    const navigate=useNavigate()
    const dispatch = useDispatch()

async function handleLogin(){
  const payload={userName, password}
  const currentUser = await dispatch(loginUser(payload))
  navigate(`/profile/${currentUser._id}`)
}

  
  return (
    <div className='d-flex flex-column justify-content-center'>
    <h1 className='text-center'>Welcome Back!</h1><hr />
    <Form style= {{width: 'max-content', margin: 'auto'}}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Username</Form.Label>
        <Form.Control type="text" placeholder="Username" 
        value={userName}
        onChange={(e)=>setUserName(e.target.value)}/>
        
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" value={password}
        onChange={(e)=>setPassword(e.target.value)}/>
      </Form.Group>
      
      <Button variant="primary" onClick={handleLogin}>
        Login
      </Button>
    </Form>
    </div>
  );
}

export default UserLogin;
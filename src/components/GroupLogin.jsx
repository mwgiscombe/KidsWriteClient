import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import axios from 'axios'
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useDispatch } from 'react-redux';
import { loginGroup } from '../store/actions/groups.actions';

const API_PREFIX='http://localhost:4002'


function GroupLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword]=useState('')
    const navigate=useNavigate()
    const dispatch = useDispatch()

async function handleLogin(){
   const payload={email, password}
   await dispatch(loginGroup(payload))
   navigate('/GroupDashboard')
}
  
  return (
    <>
    <div className='d-flex flex-column justify-content-center'>
    <h1 className='text-center'>Welcome Back!</h1><hr /></div>
    <Form style= {{width: 'max-content', margin: 'auto'}}>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Email address</Form.Label>
        <Form.Control type="email" placeholder="Enter email" 
        value={email}
        onChange={(e)=>setEmail(e.target.value)}/>
        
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
    </>
  );
}

export default GroupLogin;
import React from 'react'
import { useState, useEffect } from 'react'

import { useDispatch } from 'react-redux'
import { addUser } from '../store/actions/users.actions'

import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';


function Register() {
    const [name, setName] = useState('')
    const [userName, setUserName] = useState('')
    const [parentEmail, setParentEmail ] = useState('')
    const [age, setAge] = useState(0)
    const [bio, setBio] = useState('')
    const [password, setPassword] = useState('')

    const dispatch = useDispatch()

    async function add(){
        const newUser = {
            name,
            userName,
            parentEmail,
            age,
            password
        }
        dispatch(addUser(newUser))
        reset()
    }

    function reset(){
        setName('')
        setParentEmail('')
        setUserName('')
        setAge(0)
        
    }
  return (
    <Form>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>First Name</Form.Label>
        <Form.Control type="text" placeholder="User's first name"
        value={name}
        onChange={(e)=>setName(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Parent's Email</Form.Label>
        <Form.Control type="email" placeholder="Enter parent's email"
        value={parentEmail}
        onChange={(e)=>setParentEmail(e.target.value)} />
      </Form.Group>
     
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Pick a username</Form.Label>
        <Form.Control type="text" placeholder="username"
        value={userName}
        onChange={(e)=>setUserName(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>User's Age</Form.Label>
        <Form.Control type="number" placeholder="7"
        value={age}
        onChange={(e)=>setAge(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>User's Password</Form.Label>
        <Form.Control type="password"
        value={password}
        onChange={(e)=>setPassword(e.target.value)} />
      </Form.Group>

      <Button onClick={()=> add()}variant="primary" type="button">
        Create User
      </Button>
    </Form>
  )
}

export default Register

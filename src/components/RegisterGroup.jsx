import React from 'react'
import { useState, useEffect } from 'react'

import { Navigate, useNavigate } from 'react-router'

import { useDispatch } from 'react-redux'
import { addGroup } from '../store/actions/groups.actions'

import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHome } from '@fortawesome/free-solid-svg-icons';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons'



function Register() {

  
    const navigate = useNavigate()
    const [name, setName] = useState('')
    const [email, setEmail ] = useState('')
    const [spots, setSpots] = useState(0)
    const [groupImg, setGroupImg] = useState(null)
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const dispatch = useDispatch()


    function togglePassword(){
      setShowPassword(prev=> !prev)
    }


    async function add(){
        const formData = new FormData();
        formData.append('name', name);
        formData.append('email', email);
        formData.append('spots', spots);
        formData.append('password', password);
        formData.append('GroupImg', groupImg);
        await dispatch(addGroup(formData))
        reset()
        navigate('/')
    }

    function reset(){
        setName('')
        setEmail('')
        setGroupImg(null)
        setSpots(0)
        
    }
  return (
    <Form>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Group Name</Form.Label>
        <Form.Control type="text" placeholder="Afterschool Program"
        value={name}
        onChange={(e)=>setName(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Contact Email</Form.Label>
        <Form.Control type="email" placeholder="Enter Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)} />
      </Form.Group>
     
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Number of Spots</Form.Label>
        <Form.Control type="number" placeholder="username"
        value={spots}
        onChange={(e)=>setSpots(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Group Image or Logo</Form.Label>
        <input type="file"
        name='GroupImg'
        onChange={(e)=>setGroupImg(e.target.files[0])} />
      </Form.Group>

  

      <Form.Group className="mb-3">
        <Form.Label >Password</Form.Label><br />
        <div className='d-flex flex-row '>
        <Form.Control md={10} type={showPassword ? "text" : "password"}
        id="passwordInput"
        value={password}
        onChange={(e)=>setPassword(e.target.value)} />
        <span className="input-group-text bg-white shadow-sm eye" md={1}id="togglePassword" onClick={togglePassword}>
        <FontAwesomeIcon id="eyeIcon" icon={showPassword ? faEyeSlash : faEye} />
                                    </span>
                                    </div>
      </Form.Group>

      <Button onClick={add}variant="primary" type="button">
        Create Group
      </Button>
    </Form>
  )
}

export default Register

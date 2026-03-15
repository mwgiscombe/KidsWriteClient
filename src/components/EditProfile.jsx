import axios from 'axios';
import React from 'react'
import Form from 'react-bootstrap/Form';
const API_URL= 'http://localhost:4002'
import { useSelector } from 'react-redux';
import { useState, useEffect } from 'react';
import { Button } from 'react-bootstrap';
import AvatarSelector from './AvatarSelector';
import { fetchUsers } from '../store/actions/users.actions';
import { useDispatch } from 'react-redux';
import { fetchCurrentUser, fetchUser } from '../store/actions/users.actions';

function EditProfile({handleClose}) {
   
    const currentUser = useSelector((state) => state.user.currentUser)
    const [userName, setUserName] = useState(currentUser.userName)
    const [bio, setBio] = useState(currentUser.bio)
    const [profileImg, setProfileImg] = useState(currentUser.profileImg)
    const dispatch = useDispatch()

    const id = currentUser._id
    async function editUser() {
        
        await axios.patch(`${API_URL}/users/${id}`, updates)
        dispatch(fetchCurrentUser())
        dispatch(fetchUser(id))
        handleClose()
        
    }

    const updates={
        userName,
        bio,
        profileImg
    }

  return (
    <div>
        <Form>
            <div className='d-flex flex-column w-75 my-3'><h4>Update Your Avatar</h4><AvatarSelector profileImg={profileImg} setProfileImg={setProfileImg} /></div>
      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Update Your Username</Form.Label>
        <Form.Control type="text" placeholder={userName} value={userName} onChange={(e)=>setUserName(e.target.value)} />
      </Form.Group>

      <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
        <Form.Label>Update Your Bio</Form.Label>
        <Form.Control type="text" placeholder={bio} value={bio} onChange={(e)=>setBio(e.target.value)} />
      </Form.Group>
      
    </Form>
    <Button onClick={editUser}>Save</Button>
      
    </div>
  )
}

export default EditProfile

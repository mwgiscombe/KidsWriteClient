import React from 'react'
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { Provider } from 'react-redux'
import store from '../store';
import ListGroup from 'react-bootstrap/ListGroup';
import Button from 'react-bootstrap/Button';
import axios from 'axios'
import { fetchCurrentGroup, fetchGroups } from '../store/actions/groups.actions';
import { current } from '@reduxjs/toolkit';
import RegisterGroupUsers from '../components/RegisterGroupUsers';
import { Link } from 'react-router';
import GroupSetup from '../components/GroupSetup';
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { Container } from 'react-bootstrap';
import { deleteUser, updateGroupUser } from '../store/actions/users.actions';
import { useState } from 'react';
import Form from 'react-bootstrap/Form';

import Modal from 'react-bootstrap/Modal';

function GroupDashboard() {
    const currentGroup = useSelector((state) => state.group.currentGroup)
    const dispatch = useDispatch()
    const [show, setShow] = useState(false)
    const [editingUser, setEditingUser] = useState(null)
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
  
    useEffect(()=>{
      dispatch(fetchCurrentGroup())
  }, [])
  if (!currentGroup) return <h1>Loading group...</h1>;

    const groupName = currentGroup.name

   

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

   
    function editUser(id) {
      const user = currentGroup.members.find(m => m._id === id);
      setEditingUser(user);
      setShow(true);
    }

    async function saveUser(id, updates){
      updates={}

      if (userName.trim() !== "") {
        updates.userName = userName;
      }
    
      if (password.trim() !== "") {
        updates.password = password;
      }

      await dispatch(updateGroupUser(id, updates));

      // Refresh the group so UI updates immediately
      await dispatch(fetchCurrentGroup());
     
      setUserName('')
      setPassword('')
      setShow(false)
    }
  


    
    

  return (
    
    <div>
      <div className='profileHeader d-flex bg-light shadow-sm p-5 flex-column'>
        <div className='d-flex align-items-center justify-content-center'>
        <h1>Group Dashboard for {currentGroup.name}</h1></div>
        <div className='d-flex flex-row'>
        <img className="profilePicture" width={200} height={200} src={`http://localhost:4002/${currentGroup.GroupImg}`} />
        <div className='d-flex flex-column justify-content-center ms-4'>
        <h4>Allotted seats: {currentGroup.spots}</h4>
        <h4>Currently enrolled: {currentGroup.enrolled}</h4>
        <h5>Remaining seats: {currentGroup.spots - currentGroup.enrolled}</h5></div></div>
        </div>
        {currentGroup.firstTime ? 
        <>
          <GroupSetup />
          </>
      : ''}
        
      <div>
        <Container>
      <Tabs
      defaultActiveKey="members"
      id="uncontrolled-tab-example"
      className="mb-3"
    >
    

      <Tab eventKey="members" title="Group Members">
      <h4>Group Members</h4>
      {currentGroup.members?.map((member) => 
  (
        
        <div key={member._id} className='d-flex flex-row'>
            <Link to={`/profile/${member._id}`} ><h5 ><img className='avatars me-4' width={30} height={30} src={member.profileImg}/>{member.name}: {member.userName}</h5></Link><div className='d-flex flex-row gap-2 px-2 GroupUserActions'><Button onClick={()=>dispatch(deleteUser(member._id))}variant='danger'>❌</Button><Button onClick={()=>editUser(member._id)}>✏️</Button></div>
            
            </div>
          ))}
          {currentGroup.spots - currentGroup.enrolled > 0 ? <RegisterGroupUsers /> : 'No more seats available'}
          
      </Tab>

      <Tab eventKey="resources" title="Resources">
        Printable things for parents
      </Tab>
    </Tabs>
    </Container>
      
 
    </div>
    <hr />
   




      <Modal show={show} onHide={handleClose} >
        <Modal.Header closeButton>
          <Modal.Title>Editing user: {editingUser?.name}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
        <Form>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>username</Form.Label>
        <Form.Control type="text" placeholder="username" Value={editingUser?.userName} onChange={(e) => setUserName(e.target.value)}/>
        
      </Form.Group>

      <Form.Group className="mb-3" controlId="formBasicPassword">
        <Form.Label>Password</Form.Label>
        <Form.Control type="password" placeholder="Password" Value={editingUser?.password} onChange={(e)=>setPassword(e.target.value)} />
      </Form.Group>
      
      <Button variant="primary" type="button" onClick={()=>saveUser(editingUser?.id)}>
        Save
      </Button>
    </Form>
    </Modal.Body>
      </Modal>
      </div>
  )
}

export default GroupDashboard

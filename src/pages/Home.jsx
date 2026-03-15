import React, { useEffect, useState } from 'react'
import {Form, Button, Col, Container, Row } from 'react-bootstrap'
import UserLogin from '../components/UserLogin'
import { useSelector } from 'react-redux'
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import { logoutUser, fetchCurrentUser } from '../store/actions/users.actions';
import GroupLogin from '../components/GroupLogin';
import { fetchCurrentGroup } from '../store/actions/groups.actions';
import { useDispatch } from 'react-redux';
import { NavLink } from 'react-router';
import AvatarSelector from '../components/AvatarSelector';

function Home({setCurrentUser}) {
  const [wordIndex, setWordIndex] = useState(0)
  const actionWords = ['writing', 'creating', 'sharing', 'inspiring', 'imagining']

  const currentUser = useSelector((state) => state.user.currentUser)

  const currentGroup = useSelector((state) => state.group.currentGroup)
  const dispatch = useDispatch()

  useEffect(()=>{
    dispatch(fetchCurrentGroup())
    dispatch(fetchCurrentUser)
}, [])

 useEffect(()=>{
  const intervalId = setInterval(() =>{
    setWordIndex((prev)=> (prev + 1) % actionWords.length)
  }, 2000)
  return () => clearInterval(intervalId)
 }, [])

  return (
    <>
    <div className="hw-root">
      <div className="hw-blob hw-blob-1" />
      <div className="hw-blob hw-blob-2" />
      <div className="hw-blob hw-blob-3" />
      <div className="hw-dots" />

      <Container fluid className='heroHome'>
        <Row className='heroHeader d-flex align-items-center justify-content-center' >
        <Col md={7} className='text-center text-white'><div className="hw-logo">Kids<span>Write</span></div>

  <div className="hw-action-line">
    <span className="hw-earn">Earn money by</span>
    <span className="hw-word" key={wordIndex}>{actionWords[wordIndex]}</span></div>
        </Col>
          <Col md={3} className='loginWrapper bg-white rounded shadow p-3 my-4 d-flex flex-column justify-content-center align-items-middle'>
          {!currentUser && !currentGroup ? <Tabs
            defaultActiveKey="userLogin"
            id="uncontrolled-tab-example"
            className="mb-3 bg-white"
          >
            <Tab eventKey="userLogin" title="User Login">
                <UserLogin setCurrentUser={setCurrentUser} currentUser={currentUser} /> 
            </Tab>

            <Tab eventKey="groupLogin" title="Group Login">
             
              <GroupLogin />
            
            </Tab>

          </Tabs> : (<div className='d-flex align-items-center justify-content-center flex-column'><h3>Welcome Back, {currentUser ? currentUser.userName : currentGroup.name}</h3> <img width ={100} src={currentUser ? currentUser.profileImg : `http://localhost:4002/${currentGroup.GroupImg}`
           } className={currentGroup ? 'rounded shadow-sm' : ''}/>
          <div className='d-flex flex-row gap-2 mt-3'><Button as={NavLink} to={currentUser ? `/profile/${currentUser._id}` : '/GroupDashboard'}>{currentUser ? 'My Profile' : 'Group Dashboard'}</Button></div>
          
          </div>
          
          )}
        
          </Col>
          
          </Row>
      </Container>
    </div>
    </>
  )
}

export default Home
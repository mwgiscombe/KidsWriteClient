import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { Col, Row, Spinner, Button, Modal, Form } from 'react-bootstrap';
import { setUsersLoading } from '../store/actions/users.actions';
import UserEntry from '../components/UserEntry';
import axios from 'axios';
import { fetchUser } from '../store/actions/users.actions';

import UserEntryBook from '../components/UserEntryBook';
import { useDispatch } from 'react-redux';
import { addEntry, fetchEntries, updateEntry } from '../store/actions/entries.actions';
import EditProfile from '../components/EditProfile';
import CreateEntry from '../components/CreateEntry';
import { useParams } from 'react-router-dom';
import EditEntry from '../components/EditEntry';
import { Link } from 'react-router-dom';
import tower from '../assets/tower.jpg'

const API_URL= 'http://localhost:4002'

function UserProfile() {
    const currentUser = useSelector((state) => state.user.currentUser)
   const currentGroup = useSelector((state) => state.group.currentGroup)
    const entries = useSelector(state => state.entries.entries)
    const {id} = useParams()
    console.log(`profile of:  ${id}`)
    const profileOwner = useSelector(state=>state.user.profileUser)
     const [same, setSame] = useState(false)
    const [mode, setMode] = useState('create')
    const [selectedEntry, setSelectedEntry] = useState(null)
    const [like, setLike] = useState(false)
    const [author, setAuthor] = useState(false)
    const dispatch =  useDispatch()



   useEffect(()=>{
    dispatch(fetchUser(id))
    dispatch(fetchEntries())
    
}, [id])

useEffect(() => {
  if (!selectedEntry) return

  const updated = entries.find(e => e._id === selectedEntry._id)
  if (updated) setSelectedEntry(updated)
}, [entries])

useEffect(() => {
  if (!profileOwner || !currentUser) return

  const isSame = String(profileOwner._id) === String(currentUser._id)
  setSame(isSame)

  console.log(isSame ? "same" : "not same");
}, [profileOwner, currentUser]);



    async function createEntry(title, content){
        try{
          dispatch(addEntry({title, content}))
          dispatch(fetchEntries())
          handleClose()
      }catch(error){
            
        }

    }   
    async function handleUpdateEntry(title, content) {
      try {
        const updates = { title, content }
        setSelectedEntry(prev => ({ ...prev, title, content })) // ← instant UI update
        dispatch(updateEntry(selectedEntry._id, updates))
        dispatch(fetchEntries())
        dispatch(fetchUser(id))
        handleClose()
      } catch(error) {
        console.log(error)
      }
    }

        function editEntry(){
          setMode('editEntry')
          setShow(true)
        }
    
        async function likeEntry(entry){
          try { 
            await axios.post(`${API_URL}/entries/${entry._id}`)
            if(like == true){setLike(false)}else{setLike(true)}
            dispatch(fetchUser(id))  
        }catch(error){
                console.log(error.message)
            }
        
        }
    
       async function createComment(entry){
        try { 
          await axios.post(`${API_URL}/comments/${entry._id}`, {
            content: commentText[entry._id] 
            
          })
          
          dispatch(fetchUser(id))
          
      }catch(error){
              console.log(error.message)
          }
    
       }
        

    function randomColor(entryId) {
      const colors = [
        "#FFB3BA", "#FFDFBA", "#FFFFBA",
        "#BAFFC9", "#BAE1FF", "#E3BAFF",
        "#FFC4E1", "#C4FFF9"
      ];
      const index = entryId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % colors.length;
  return colors[index];
    }

    function RandomHeight(entryId) {
      const heights = [
        '200px',
        '150px',
        '250px',
        '300px'
      ];
      const index = entryId.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0) % heights.length;
  return heights[index];
    }

    
  const [fullscreen, setFullscreen] = useState(true);
  const [show, setShow] = useState(false);

  function handleShow(breakpoint) {
    setFullscreen(breakpoint);
    setShow(true);
  }

  function openEdit(){
    setMode('edit')
    setShow(true)
  }

  function openCreate(){
    setMode('create')
    setShow(true)
  }

  function handleClose(){
    setShow(false)
    setMode('create')
  }
   
    if (!profileOwner) return <Spinner animation="border" /> 
  return (
    <>
    
          
          <div className='profileHeader d-flex bg-light shadow-sm p-5 justify-content-between flex-row' >
            <div className='d-flex'>
          <img className='avatars me-4' width={200} height={200} src={!profileOwner.profileImg ? '/src/assets/avatars/avatar%20(10).png' : profileOwner.profileImg}/>
          <div className='userInfo d-flex flex-column'>
          <h1>{profileOwner.userName}</h1>
          <h5>({profileOwner.name})</h5>
          <h5>Member of: {profileOwner.group?.name}</h5>
          <h5>About me:</h5>
          <p>{profileOwner.bio}</p>
          </div></div>
         {same ?  
         <Button variant='light' className='formButton' onClick={openEdit}>Edit Profile</Button> : ''}
         
          
      </div>

      <Container>
        <Row>
            
            
            
            
        </Row>
        <Row className='d-flex my-5'>
        
         {same ?  <div>
          <h2 className='text-center'>
          My Group Members:
          </h2>
          <div className='groupMembers d-flex flex-row gap-2 p-3'>
          {currentUser?.group?.members?.map((member)=>(
            <>
            
              <div className='userCardWrapper'>
            <Link className = 'd-flex flex-column align-items-center rounded shadow userCard p-3' to={`/profile/${member._id}`}><img src={member.profileImg} width={50} className='shadow avatars me-2' />{member.userName}</Link>
            </div>
            
            <hr />
            </>
           
          ))}</div>
          </div> : ''}
          <div className='d-flex justify-content-end my-2'>
         {same ? <Button variant='light' onClick={openCreate}>➕ Add Entry</Button> : ''}
          </div>
          <div className='bookshelf pt-4 justify-content-between d-flex'>
            
            <div className='shelf d-flex flex-row align-items-end'>
              {profileOwner.entries.map(entry=>(
                <div className='book p-1 rounded' onClick={()=>{setSelectedEntry(entry)}} style={{ backgroundColor: randomColor(entry._id), height:RandomHeight(entry._id) }} key={entry._id}>
                  {entry.title}
                  </div>
              ))}

            </div>
            
            </div>

            <div className='readingWrapper mt-5'>
              <div className='entry p-4'>
                {selectedEntry ? 
               <UserEntry entry={selectedEntry}  onLike={() => dispatch(fetchEntries())} handleUpdateEntry={handleUpdateEntry} same={same} editEntry={editEntry}/>
                : 
                <div className='justify-content-center align-items-center d-flex flex-column'>
                <h1>
  {currentUser
    ? `Hi, ${currentUser.userName}!`
    : `Hi, ${currentGroup?.name || "Guest"}!`}
</h1>
                <h4>What would you like to read today?</h4>
                </div>}

              </div>
            </div>

          


          {/* <Col md={12}>{profileOwner?.entries?.length > 0 ? 
          <div className = 'entryBookWrapper'>
            <UserEntryBook show={show} setShow= {setShow} setMode={setMode} same={same}/>
            </div> : "no entries yet!"}
            </Col> */}
            {/* <h2>Your Entries:</h2>
            {currentUser.entries.map(entry=>(
                <UserEntry
                key={entry._id}
                entry={entry}
               
                />

            ))} */}
            
        </Row>
      </Container>


      <Modal show={show} fullscreen={fullscreen} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Modal</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {mode === 'create' ? 
          <CreateEntry createEntry={createEntry} handleClose={handleClose} />
          : mode=== 'edit'? <EditProfile setShow={setShow} handleClose={handleClose} /> : mode==='editEntry' ? <EditEntry entry={selectedEntry} setShow={setShow} handleClose={handleClose} handleUpdateEntry={handleUpdateEntry}/> :''}
         
    </Modal.Body>
      </Modal>
    </>
  )
}

export default UserProfile

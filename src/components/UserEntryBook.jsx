import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useDispatch, useSelector } from 'react-redux';
import { useEffect, useState, useRef } from 'react';
import { Col, Row, Spinner } from 'react-bootstrap';
import { fetchUsers, setUsersLoading } from '../store/actions/users.actions';
import UserEntry from '../components/UserEntry';
import axios from 'axios';
import { Form, Button } from 'react-bootstrap';
import HTMLFlipBook from 'react-pageflip';
import Badge from 'react-bootstrap/Badge';
import Stack from 'react-bootstrap/Stack';
import { fetchEntries } from '../store/actions/entries.actions';
import { fetchCurrentUser, fetchUser } from '../store/actions/users.actions';
import { useParams } from 'react-router-dom';



const API_URL= 'http://localhost:4002'

function UserEntryBook({show, setShow, setMode, same}) {
    const profileOwner = useSelector(state=>state.user.profileUser)
   const currentUser = useSelector((state) => state.user.currentUser)
    const {id} = useParams()
    const[editState, setEditState] = useState(false)
    const [like, setLike] = useState(false)
    const dispatch = useDispatch()
    const bookRef = useRef(null);
    const containerRef = useRef(null);
const [bookSize, setBookSize] = useState({ width: 500, height: 700 });
const [commentText, setCommentText] = useState({});



useEffect(() => {
  if (!containerRef.current) return;
  
  const observer = new ResizeObserver(entries => {
    const { width, height } = entries[0].contentRect;
    const pageWidth = Math.floor(width / 2);
    const pageHeight = Math.floor(height);
  
    setBookSize({ width: pageWidth, height: pageHeight });
  
    if (bookRef.current) {
      bookRef.current.pageFlip().update();
    }
  });
  
  observer.observe(containerRef.current);
  return () => observer.disconnect();
}, []);

useEffect(()=>{
       
  dispatch(fetchEntries())
  
}, [])

if (!currentUser || !profileOwner || !profileOwner.entries) {
  return <Spinner animation="border" />;
}
    const nextPage = () => {
      bookRef.current.pageFlip().flipNext();
    };
  
    const prevPage = () => {
      bookRef.current.pageFlip().flipPrev();
    };

   
    
    
    // async function refreshCurrentUser(){
    //   dispatch(fetchCurrentUser())
    // }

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
    
    

   const togg= ()=> {
        return (
          
          <Form>
            <Form.Check // prettier-ignore
              type="switch"
              id="custom-switch"
              label="Check this switch"
            />
            <Form.Check // prettier-ignore
              disabled
              type="switch"
              label="disabled switch"
              id="disabled-custom-switch"
            />
          </Form>
        );
      }
    
    return (
      <>
      
      
      <div ref={containerRef} className='flipbook-container'>
  <HTMLFlipBook
    ref={bookRef}
    width={bookSize.width}
    height={bookSize.height}
    minWidth={150}
    maxWidth={2000}
    minHeight={300}
    maxHeight={2000}
    showCover={true}
    clickEventForward={false}
    useMouseEvents={false}
    useTouchEvents={false}
  >
      <div className="entryPage cover d-flex flex-column justify-content-center align-items-center">

        <h1>{same ? 'My Book' : `${profileOwner.userName}'s Book`} </h1>
        <img src={profileOwner.profileImg} width={100}/>
                </div>

                {profileOwner.entries.flatMap(entry => [
                  <div key={`left-${entry._id}`} className="entryPage p-3">
                    <h2>{entry.title}</h2>
                    <p className='entryContent'>{entry.content}</p>
                    <Button variant={like ? 'light' : 'warning'} onClick={()=>likeEntry(entry)}>👍</Button>
                    <div className='d-flex flex-row'>
                      <p>Likes:</p>
                    <div className='entryLikes d-flex gap-0 m-0'> {entry.likes.length > 0 ? entry.likes.map(like=>(
                <>
                <img className='LikesImg' src={like.profileImg} width={25} height={25} /><p className='d-flex likeNamesHover p-1 shadow-sm rounded'>{like.userName}</p></>
                )): 'no likes yet!'}</div>
                    </div>
                    <div className='createCommentWrapper d-flex flex-row gap-2 align-items-center'>
                      <img src={currentUser.profileImg} width={25} height={25}/>
                      <Form>
                          
                            <Form.Control
                              type="text"
                              placeholder="Your Comment"
                              value={commentText[entry._id] || ""}
                              onChange={(e) =>
                                setCommentText({ ...commentText, [entry._id]: e.target.value })
                              }
                            />
                        <Button onClick={() => {
  console.log("Creating comment for entry:", entry);
  createComment(entry);
}}>
  Create
</Button>
                       </Form>
                    </div>
                    <div className='d-flex flex-column gap-2'>
                    {entry.comments.length > 0 ? entry.comments.map((c)=>(
                             <div className='rounded bg-white shadow-sm d-flex flex-row p-2 align-items-center'>
                              
                            <img src= {c.author.profileImg} /><p>{c.content}</p>
                             
                            </div>
                            )): 'No comments yet!'}
                    </div>
                                       {/* <UserEntry entry={entry} onLike={() => dispatch(fetchUser(id))} editEntry={editEntry} same={same} /> */}
                  </div>,
                  <div key={`right-${entry._id}`} className="entryPage p-3">
                    <p>{entry.content}</p>
                    <Button variant={like ? 'light' : 'warning'} onClick={()=>likeEntry(entry)}>👍</Button>
                  </div>
                ])}
            
            
           
        </HTMLFlipBook>
        </div>
        <button onClick={prevPage}>Prev</button>
      <button onClick={nextPage}>Next</button>
 
        </>
    )

}

export default UserEntryBook
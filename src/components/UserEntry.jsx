import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Form from 'react-bootstrap/Form'
import { useEffect, useState } from 'react';
const API_PREFIX = import.meta.env.VITE_API_PREFIX
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { Spinner } from 'react-bootstrap';
import { useSelector } from 'react-redux';
const API_URL= 'http://localhost:4002'
import { fetchEntries } from '../store/actions/entries.actions';
import { fetchUser } from '../store/actions/users.actions';
import { useParams } from 'react-router';
import { likeEntry } from '../store/actions/entries.actions';
import { addComment, fetchComments } from '../store/actions/comments.actions';
import Badge from 'react-bootstrap/Badge';
import Stack from 'react-bootstrap/Stack';


function UserEntry({entry, onLike, updateEntry, editEntry, same}){
    const profileOwner = useSelector(state=>state.user.profileUser)
    const currentUser = useSelector(state => state.user.currentUser)
    const currentGroup = useSelector(state => state.group.currentGroup)
   const [comment, setComment] = useState('')
   const [localComments, setLocalComments] = useState(entry.comments)
    const {id} = useParams()
   
    const [author, setAuthor] = useState(false)
    const dispatch = useDispatch()

    const [likes, setLikes] = useState(entry.likes)

   
    
  
    
   async function likeMe(){
    if(hasLiked){
        setLikes(prev => prev.filter(l=>l._id !==currentUser._id))
    }else {
        setLikes(prev => [...prev, currentUser]);
    }
    
    await dispatch(likeEntry(comment, currentUser, entry._id))
   
    await dispatch(fetchEntries())
   }

   async function createComment() {
    if (!comment.trim()) return;
  
    const optimistic = {
      _id: 'temp',
      content: comment,
      author: { userName: currentUser.userName, profileImg: currentUser.profileImg }
    };
  
    setLocalComments(prev => [...prev, optimistic]);
    setComment("");
  
    const realComment = await dispatch(addComment(entry._id, comment, currentUser._id));
  
    setLocalComments(prev => prev.map(c => c._id === 'temp' ? realComment : c));
    
    dispatch(fetchEntries())
    dispatch(fetchUser(id))
  }


    async function deleteEntry(){
        try{
            confirm('Are you sure? This cannot be undone!')
           if(comfirm){ await axios.delete(`${API_URL}/entries/${entry._id}`)
            dispatch(fetchEntries())
            dispatch(fetchUser(currentUser._id))
        }
        }catch(error){
            console.log(error.message)
        }
    }

    async function deleteComment(id){
        try{
            setLocalComments(prev => prev.filter(c => c._id !== id))
            await axios.delete(`${API_URL}/comments/${id}`)
           
            await dispatch(fetchEntries())
            dispatch(fetchUser(profileOwner._id))
        }catch(error){
            console.log(error.message)
        }
    }
    useEffect(()=>{
        setLikes(entry.likes)
       },[entry.likes])

       useEffect(() => {
        setLocalComments(entry.comments);
      }, [entry.comments]);


      if (!currentUser && !currentGroup) return <Spinner animation="border" />


    const hasLiked = likes.some(l=> l._id === currentUser._id)

    return (
        <> 
        <h2>{entry.title}</h2>
        
        <hr />
        <div className='entryContent'>
        {entry.content}
        </div>
        <Button 
        variant = {hasLiked ? 'warning' : 'light' }
        onClick={likeMe}>
            👍
        </Button>

           
            <div className='entryLikes d-flex gap-0 my-2'> {likes.length > 0 ? likes.map(like=>(
                <>
                <p className='me-2'>Liked By:</p> <img className='LikesImg' src={like.profileImg} width={25} height={25} /><p className='likeNamesHover p-1 rounded shadow-sm'>{like.userName}</p></>
                )): 'no likes yet!'}</div>

                <div className='commentWrapper d-flex flex-column gap-1'>
            {localComments.length > 0 ? localComments.map((c)=>(
        <>
           <Badge pill bg="info" className='d-flex flex-row w-75 align-items-center gap-2 justify-content-between'>
                 <div>
                 <img width={25} src={c.author.profileImg} />
                <span> {c.author.userName} says: </span> {c.content}
                </div>
                 {c.author.id == currentUser._id ? 
                 <span onClick={()=>deleteComment(c._id)} className='deleteMe'>❌</span> 
                 : ''}
            </Badge>
        
       </>
       )): 'No comments yet!'}
       </div>
<div className='commentForm d-flex flex-row gap-1 my-5'>
<Form.Control

  type="text"
  placeholder="Your Comment"
  value={comment}
  onChange={(e)=>setComment(e.target.value)}
/>
       <Button className='formButton'onClick={createComment}>Save</Button>
       </div>
      
       {same ?
        <div className = "d-flex entryEditBar w-100 p-2 gap-2">
        <Button onClick={editEntry}>Edit Entry</Button>
        <Button 
        variant='danger' 
        onClick={deleteEntry}>
            Delete
        </Button>
        
            

        </div>
        : ''
       }
        


        </>
    )

}

export default UserEntry
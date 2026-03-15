import React from 'react'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addUser } from '../store/actions/users.actions'
import Button from 'react-bootstrap/Button'
import Form from 'react-bootstrap/Form'
import { fetchCurrentGroup } from '../store/actions/groups.actions'

const emptyUser = () => ({
    name: '', 
    userName: '',
    parentEmail: '',
    age: 0,
    password: ''
})

function RegisterGroupUsers(){
  const currentGroup = useSelector((state) => state.group.currentGroup)
  const dispatch = useDispatch()
  const [users, setUsers] = useState([emptyUser()])
  const [remainingSpots, setRemainingSpots] = useState(0)


 


  
  
    useEffect(()=>{
      dispatch(fetchCurrentGroup())
      
  }, [])

  useEffect(()=>{
    if(currentGroup){
      setRemainingSpots(currentGroup.spots - currentGroup.enrolled)
    }
  },[currentGroup])

  

  if (!currentGroup) return <h1>Loading group...</h1>;
    const groupName = currentGroup.name
  
   

    function handleChange(index, field, value){
        setUsers(prev=>
            prev.map((user, i) => i === index ?{...user,[field]:value} : user)
        )
    }
    async function handleSubmit(){
        for(const user of users){
          const userWithGroup = {
            ...user,
            group: currentGroup._id,
           
          }
            await dispatch(addUser(userWithGroup))
        }
        setUsers([emptyUser()])
    }

    const groupSpots = currentGroup.spots
    const groupEnrolled = currentGroup.enrolled

    return (
        <>
    
        {users.map((user, index)=>(
            <>
            <div className='d-flex gap-3'>
            <Form.Group className="mb-3">
            <Form.Label>First Name</Form.Label>
            <Form.Control
              type="text"
              placeholder="User's first name"
              value={user.name}
              onChange={e => handleChange(index, 'name', e.target.value)}
            />
          </Form.Group>
          

          <Form.Group className="mb-3">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              placeholder="username"
              value={user.userName}
              onChange={e => handleChange(index, 'userName', e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Age</Form.Label>
            <Form.Control
              type="number"
              placeholder="7"
              value={user.age}
              onChange={e => handleChange(index, 'age', e.target.value)}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="text"
              value={user.name ? `${user.name}123` : ''}
              onChange={e => handleChange(index, 'password', e.target.value)}
            />
          </Form.Group>
          <Button
                className='mx-2'
                variant="secondary"
                onClick={() => setUsers(prev => prev.filter((_, i) => i !== index))}
              >
                Delete
              </Button>
          </div>
            </>
        ))}
        <Button disabled={remainingSpots <=0}
  variant="secondary" 
  className='mx-2'
  onClick={() => setUsers(prev => [...prev, emptyUser()])}
>
  Add Another User
</Button>
{remainingSpots <=0 ? <p>You don't have any more seats available. Need more? contact us! </p> : '' }

        <Button variant="primary" className='mx-2' onClick={handleSubmit}>
        Create All Users
      </Button>

      

        </>
    )

}

export default RegisterGroupUsers
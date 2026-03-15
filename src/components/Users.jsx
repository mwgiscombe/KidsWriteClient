import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux'
import { Provider } from 'react-redux'
import store from '../store';
import ListGroup from 'react-bootstrap/ListGroup';
import Button from 'react-bootstrap/Button';
import axios from 'axios'
import { fetchUsers } from '../store/actions/users.actions';

function Users() {
    const users = useSelector((store) => store.user.data)
    const dispatch = useDispatch()

    useEffect(() =>{
        dispatch(fetchUsers())
    }, [])

console.log(users)
  return (
    <div>
      {users.map((user, index)=>(
       <ul><li>{user.name} | {user.userName} | ${user.balance} | {user.parentEmail} | {user.age} | {user.group.name} </li></ul> 
      ))}
    </div>
  )
}

export default Users

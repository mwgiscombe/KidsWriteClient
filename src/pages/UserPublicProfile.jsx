import React, { useEffect, useState } from 'react'
import { fetchCurrentUser, fetchUsers } from '../store/actions/users.actions'
import { fetchGroups, fetchCurrentGroup } from '../store/actions/groups.actions'
import { useParams } from 'react-router'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'
import UserEntry from '../components/UserEntry'

const API_URL= 'http://localhost:4002'
function UserPublicProfile() {
    const {id} = useParams()
    const [user, setUser] = useState(null)
    const currentUser = ((state) => state.user.currentUser)
    const currentGroup = useSelector((state) => state.group.currentGroup)
    const dispatch = useDispatch()
  
    useEffect(()=>{
      dispatch(fetchCurrentGroup())
      dispatch(fetchCurrentUser())
  }, [])
  const fetchUser = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/users/userProfile/${id}`, {
          withCredentials: true})
      setUser(data.user)
    } catch (error) {
      console.error(error)
    }
  }
    useEffect(() => {
      
    
        fetchUser()
      }, [id])
      if (!user) return <div>Loading...</div>
  return (
    <div>
        <div className='profileHeader d-flex bg-light shadow-sm p-5'>
            <div className='userInfo d-flex flex-column'>
            <h1>{user.userName}</h1>
            <h5>({user.name})</h5>
            <h5>Member of: {user.group.name}</h5>
            </div>
        </div>
        <div className='profileAbout d-flex bg-white shadow-sm p-3'>{user.bio ? user.bio: 'No bio yet!' }</div>
        <div className='profileEntries d-flex'>
            <h1>{user.userName}'s Entries</h1>
            {user.entries.length > 0 ? user.entries.map(entry=>(
                <UserEntry entry={entry} onLike={fetchUser} />
            )): `${user.userName} hasn't created any public entries yet!`}
        </div>
        
      
    </div>
  )
}

export default UserPublicProfile

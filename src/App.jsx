import { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'
import Users from './components/Users';
import store from './store';
import Home from './pages/Home';
import { ReactSketchCanvas } from "react-sketch-canvas";


import { Provider, useDispatch } from 'react-redux'

import Register from './components/Register';
import GroupLogin from './components/GroupLogin';
import RegisterGroup from './components/RegisterGroup'
import GroupDashboard from './pages/GroupDashboard';
import { BrowserRouter, Route, Routes } from 'react-router';
import axios from 'axios'
import {
  Container,
  Button,
  Spinner
} from 'react-bootstrap'
import AppNavbar from './components/AppNavbar';
import UserProfile from './pages/UserProfile';
import { fetchCurrentUser } from './store/actions/users.actions';
import RegisterGroupUsers from './components/RegisterGroupUsers';
import MyGroup from './pages/MyGroup';
import GroupRegistration from './pages/GroupRegistration.Page';
import UserPublicProfile from './pages/UserPublicProfile';
import { fetchCurrentGroup } from './store/actions/groups.actions';



axios.defaults.withCredentials = true;
axios.defaults.baseURL = 'http://localhost:4002';

function AppContent(){
  const dispatch = useDispatch()
  const [currentGroup, setCurrentGroup]=useState(null)
  const [loading, setLoading]=useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword]=useState('')

  useEffect(()=>{
    dispatch(fetchCurrentUser())
    dispatch(fetchCurrentGroup());
  },[])

  return (
    <>
  
    
    {/* <RegisterGroupUsers /> */}
        <BrowserRouter>
        
        <AppNavbar />
         <Routes>
          <Route path = '/GroupDashboard' element={<GroupDashboard />} />
          <Route path = '/userProfile/:id' element = {<UserPublicProfile />} />
      <Route path = '/RegisterGroup' element={<GroupRegistration />} />
      <Route path='/' element = {<Home />} />
      <Route path = '/myGroup' element={<MyGroup />} />
      <Route path ='/profile/:id' element={<UserProfile />} />
      {/* <Route path='/register' element={<RegisterGroup />} /> */}
      {/* <Route path = '/groupDashboard' element = {<GroupDashboard currentGroup={currentGroup} />} /> */}
      <Route path = '/groupLogin' element={<GroupLogin setCurrentGroup={setCurrentGroup} />} />
    </Routes>

    


    <div>
  
    </div>

    </BrowserRouter>
    
      {/* <Users /> */}
      {/* <Register /> */}
      </>
  )

}

function App() {





//  const [currentUser, setCurrentUser]=useState(null)
//  const [currentGroup, setCurrentGroup]=useState(null)
//   const [loading, setLoading]=useState(false)
//   const [email, setEmail] = useState('')
//   const [password, setPassword]=useState('')

    // useEffect(()=>{
    //  fetchCurrentGroup()
    // },[])

    // async function  fetchCurrentGroup(){
    //   try{
    //     const {data}= await axios.get('http://localhost:4002/groups/current-group')
    //     setCurrentGroup(data.user)
    //   }catch(error){
    //     console.log(error)
    //   }finally{
    //     setLoading(false)
        
    //   }

      
    // }

    // if(loading) {
    //   return (
    //     <Spinner animation="border" role="status">
    //       <span className="visually-hidden">Loading...</span>
    //     </Spinner>
    //   )
    // }

  return (
    <>
   
    <Provider store = {store}>
      <AppContent />
      
      </Provider>
    </>
  )
}

export default App

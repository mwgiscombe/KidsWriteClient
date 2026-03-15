import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useSelector } from 'react-redux';
import { useEffect, useState } from 'react';
import { Col, Row, Spinner } from 'react-bootstrap';
import { setUsersLoading } from '../store/actions/users.actions';
import UserEntry from '../components/UserEntry';
import axios from 'axios';
import { Form, Button } from 'react-bootstrap';
import UserEntryBook from '../components/UserEntryBook';
import { useDispatch } from 'react-redux';
import { addEntry, fetchEntries } from '../store/actions/entries.actions';

const API_URL= 'http://localhost:4002'

function MyGroup() {
    const currentUser = useSelector((state) => state.user.currentUser)
    if (!currentUser) return <Spinner animation="border" /> 

    return(
        <>
         <h2>{currentUser.group.name}</h2>

{currentUser.group.members?.map((member) => (
  <div key={member._id || member.userName}>
    {member.userName}
  </div>
))}
   
        </>
  )
}

export default MyGroup
